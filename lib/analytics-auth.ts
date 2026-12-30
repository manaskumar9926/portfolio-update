import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const ANALYTICS_COOKIE_NAME = 'mk_analytics_session'
const SESSION_TTL_SECONDS = 60 * 60 * 24 // 24 hours

function getAdminPassword(): string | null {
  const value = process.env.ANALYTICS_ADMIN_PASSWORD?.trim()
  return value && value.length >= 8 ? value : null
}

function getSessionSecret(): string | null {
  const value = process.env.ANALYTICS_SESSION_SECRET?.trim()
  return value && value.length >= 16 ? value : null
}

export function isAnalyticsAuthConfigured(): boolean {
  return Boolean(getAdminPassword() && getSessionSecret())
}

function sha256(input: string): Buffer {
  return createHash('sha256').update(input, 'utf8').digest()
}

export function verifyAdminPassword(candidate: string): boolean {
  const configured = getAdminPassword()
  if (!configured || typeof candidate !== 'string' || candidate.length === 0) {
    return false
  }
  return timingSafeEqual(sha256(candidate), sha256(configured))
}

function signPayload(encodedPayload: string, secret: string): string {
  return createHmac('sha256', secret).update(encodedPayload).digest('base64url')
}

export function createAdminSessionToken(): string | null {
  const secret = getSessionSecret()
  if (!secret) return null
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp }), 'utf8').toString(
    'base64url'
  )
  const signature = signPayload(payload, secret)
  return `${payload}.${signature}`
}

export function verifyAdminSessionToken(token?: string | null): boolean {
  const secret = getSessionSecret()
  if (!secret || !token) return false

  const parts = token.split('.')
  if (parts.length !== 2) return false
  const [payloadB64, sigB64] = parts
  if (!payloadB64 || !sigB64) return false

  const expectedSig = signPayload(payloadB64, secret)
  const sigBuf = Buffer.from(sigB64, 'utf8')
  const expectedBuf = Buffer.from(expectedSig, 'utf8')
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return false
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as { role?: unknown; exp?: unknown }
    if (parsed.role !== 'admin') return false
    if (typeof parsed.exp !== 'number') return false
    return parsed.exp > Math.floor(Date.now() / 1000)
  } catch {
    return false
  }
}

export async function isAuthenticatedAdmin(): Promise<boolean> {
  if (!isAnalyticsAuthConfigured()) return false
  const jar = await cookies()
  const token = jar.get(ANALYTICS_COOKIE_NAME)?.value
  return verifyAdminSessionToken(token)
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  }
}
