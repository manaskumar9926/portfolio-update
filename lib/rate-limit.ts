import { createHash } from 'node:crypto'
import { isIP } from 'node:net'

const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_REQUESTS = 5
const MAX_MEMORY_KEYS = 500

const memoryStore = new Map<string, number[]>()
let warnedMissingRedis = false

export interface RateLimitResult {
  limited: boolean
  remaining: number
  resetSeconds: number
  backend: 'upstash' | 'memory-fallback' | 'fail-closed'
}

/**
 * Extracts and validates the client IP from trusted proxy headers.
 * Prefers Vercel's non-spoofable edge header, then `x-real-ip`, then `x-forwarded-for`.
 */
export function getValidatedClientIp(req: Request): string {
  const candidates: string[] = []

  const vercelForwarded = req.headers.get('x-vercel-forwarded-for')
  if (vercelForwarded) {
    candidates.push(vercelForwarded.split(',')[0].trim())
  }

  const realIp = req.headers.get('x-real-ip')
  if (realIp) {
    candidates.push(realIp.trim())
  }

  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) {
    candidates.push(forwarded.split(',')[0].trim())
  }

  for (const candidate of candidates) {
    if (candidate && candidate.length <= 64 && isIP(candidate) !== 0) {
      return candidate
    }
  }

  return 'unknown'
}

function hashIpKey(ip: string, prefix = 'contact:rl'): string {
  const digest = createHash('sha256').update(ip).digest('hex').slice(0, 24)
  return `${prefix}:${digest}`
}

function pruneMemoryStore(now: number, windowMs: number) {
  for (const [entryKey, timestamps] of memoryStore.entries()) {
    const valid = timestamps.filter((ts) => now - ts < windowMs)
    if (valid.length === 0) memoryStore.delete(entryKey)
    else memoryStore.set(entryKey, valid)
  }
}

function checkMemoryRateLimit(
  key: string,
  maxRequests = MAX_REQUESTS,
  windowMs = WINDOW_MS
): RateLimitResult {
  const now = Date.now()
  const existing = memoryStore.get(key)
  const recent = (existing || []).filter((ts) => now - ts < windowMs)

  // Enforce strict upper bound before inserting a brand-new key
  if (!existing && memoryStore.size >= MAX_MEMORY_KEYS) {
    pruneMemoryStore(now, windowMs)
    while (memoryStore.size >= MAX_MEMORY_KEYS) {
      const oldestKey = memoryStore.keys().next().value
      if (oldestKey === undefined) break
      memoryStore.delete(oldestKey)
    }
  }

  // Refresh insertion order so eviction behaves as LRU/FIFO
  if (existing) memoryStore.delete(key)

  if (recent.length >= maxRequests) {
    const oldest = recent[0]
    const resetSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
    memoryStore.set(key, recent)
    return {
      limited: true,
      remaining: 0,
      resetSeconds,
      backend: 'memory-fallback',
    }
  }

  recent.push(now)
  memoryStore.set(key, recent)

  return {
    limited: false,
    remaining: Math.max(0, maxRequests - recent.length),
    resetSeconds: Math.ceil(windowMs / 1000),
    backend: 'memory-fallback',
  }
}

async function runUpstashPipeline(
  pipelineUrl: string,
  restToken: string,
  commands: (string | number)[][],
  timeoutMs: number
): Promise<Array<{ result?: unknown; error?: string }>> {
  const response = await fetch(pipelineUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${restToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(timeoutMs),
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Upstash REST returned HTTP ${response.status}`)
  }

  const data: unknown = await response.json()
  if (!Array.isArray(data) || data.length !== commands.length) {
    throw new Error('Unexpected Upstash pipeline response shape')
  }

  return data as Array<{ result?: unknown; error?: string }>
}

async function checkUpstashRateLimit(
  key: string,
  restUrl: string,
  restToken: string,
  maxRequests = MAX_REQUESTS,
  windowMs = WINDOW_MS
): Promise<RateLimitResult> {
  const pipelineUrl = `${restUrl.replace(/\/$/, '')}/pipeline`
  const data = await runUpstashPipeline(
    pipelineUrl,
    restToken,
    [
      ['INCR', key],
      ['PTTL', key],
    ],
    2500
  )

  if (data[0]?.error) {
    throw new Error(`Upstash INCR error: ${data[0].error}`)
  }
  if (data[1]?.error) {
    throw new Error(`Upstash PTTL error: ${data[1].error}`)
  }

  const count = Number(data[0]?.result)
  let pttl = Number(data[1]?.result)

  if (!Number.isFinite(count) || count < 1) {
    throw new Error('Unexpected Upstash INCR response')
  }

  // Ensure TTL is always set and verified on first hit or if the key has no expiration
  if (count === 1 || !Number.isFinite(pttl) || pttl < 0) {
    let ttlVerified = false
    try {
      const expireData = await runUpstashPipeline(
        pipelineUrl,
        restToken,
        [['PEXPIRE', key, windowMs]],
        2000
      )
      const expireItem = expireData[0]
      if (!expireItem?.error && Number(expireItem?.result) === 1) {
        ttlVerified = true
        pttl = windowMs
      } else {
        throw new Error(
          expireItem?.error
            ? `Upstash PEXPIRE error: ${expireItem.error}`
            : `Upstash PEXPIRE returned ${String(expireItem?.result)}`
        )
      }
    } catch (expireErr) {
      // Avoid leaving a brand-new key permanently in Redis without an expiration
      if (count === 1) {
        await runUpstashPipeline(pipelineUrl, restToken, [['DEL', key]], 1500).catch(
          () => undefined
        )
      }
      throw expireErr
    }

    if (!ttlVerified) {
      throw new Error('Upstash PEXPIRE TTL verification failed')
    }
  }

  const resetSeconds = Math.max(1, Math.ceil((pttl > 0 ? pttl : windowMs) / 1000))
  const limited = count > maxRequests

  return {
    limited,
    remaining: Math.max(0, maxRequests - count),
    resetSeconds,
    backend: 'upstash',
  }
}

/**
 * Reusable serverless rate limiter backed by Upstash Redis REST API (primary production backend).
 * Note: the bounded in-memory fallback (max 500 keys, FIFO/LRU eviction) is a single-instance
 * safety net only — evicting old keys resets their window, so keep Upstash configured in production.
 * - `onError: 'memory-fallback'` (default) keeps public endpoints available with bounded local limiting.
 * - `onError: 'fail-closed'` rejects requests when Upstash is configured but unreachable (ideal for auth/login).
 */
export async function checkRateLimit(
  ip: string,
  options?: {
    prefix?: string
    maxRequests?: number
    windowMs?: number
    onError?: 'memory-fallback' | 'fail-closed'
  }
): Promise<RateLimitResult> {
  const prefix = options?.prefix ?? 'contact:rl'
  const maxRequests = options?.maxRequests ?? MAX_REQUESTS
  const windowMs = options?.windowMs ?? WINDOW_MS
  const onError = options?.onError ?? 'memory-fallback'
  const key = hashIpKey(ip, prefix)
  const restUrl = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const restToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()

  if (!restUrl || !restToken) {
    if (!warnedMissingRedis && process.env.NODE_ENV === 'production') {
      warnedMissingRedis = true
      console.warn(
        '[rate-limit] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN not configured; using bounded per-instance memory fallback.'
      )
    }
    return checkMemoryRateLimit(key, maxRequests, windowMs)
  }

  try {
    return await checkUpstashRateLimit(key, restUrl, restToken, maxRequests, windowMs)
  } catch (error) {
    console.error(
      `[rate-limit] Upstash check failed (policy=${onError}):`,
      error instanceof Error ? error.message : 'Unknown error'
    )
    if (onError === 'fail-closed') {
      return {
        limited: true,
        remaining: 0,
        resetSeconds: 60,
        backend: 'fail-closed',
      }
    }
    return checkMemoryRateLimit(key, maxRequests, windowMs)
  }
}

/**
 * Shared contact endpoint limiter wrapper.
 */
export async function checkContactRateLimit(ip: string): Promise<RateLimitResult> {
  return checkRateLimit(ip, {
    prefix: 'contact:rl',
    maxRequests: MAX_REQUESTS,
    windowMs: WINDOW_MS,
  })
}
