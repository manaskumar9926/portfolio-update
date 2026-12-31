export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import {
  classifyTrafficSource,
  isBotUserAgent,
  sanitizeAnalyticsPath,
  trackEventSchema,
} from '@/lib/analytics-schema'
import { connectMongo, isMongoConfigured } from '@/lib/mongodb'
import { checkRateLimit, getValidatedClientIp } from '@/lib/rate-limit'
import { AnalyticsEvent } from '@/models/AnalyticsEvent'

const MAX_BODY_BYTES = 4_096

async function readBoundedText(req: Request, maxBytes: number): Promise<string | null> {
  if (!req.body) {
    const text = await req.text()
    return Buffer.byteLength(text, 'utf8') > maxBytes ? null : text
  }
  const reader = req.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      total += value.byteLength
      if (total > maxBytes) {
        await reader.cancel().catch(() => { })
        return null
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  return Buffer.concat(chunks).toString('utf8')
}

export async function POST(req: Request) {
  try {
    if (isBotUserAgent(req.headers.get('user-agent'))) {
      return new NextResponse(null, { status: 204 })
    }

    const mediaType = (req.headers.get('content-type') || '')
      .split(';')[0]
      .trim()
      .toLowerCase()
    if (mediaType !== 'application/json') {
      return NextResponse.json(
        { ok: false, message: 'Content-Type must be application/json.' },
        { status: 415 }
      )
    }

    const ip = getValidatedClientIp(req)
    const rate = await checkRateLimit(ip, {
      prefix: 'analytics:track',
      maxRequests: 120,
      windowMs: 10 * 60 * 1000,
    })
    if (rate.limited) {
      return NextResponse.json(
        { ok: false, message: 'Rate limit exceeded' },
        { status: 429, headers: { 'Retry-After': String(rate.resetSeconds) } }
      )
    }

    const rawBody = await readBoundedText(req, MAX_BODY_BYTES)
    if (rawBody === null) {
      return NextResponse.json({ ok: false, message: 'Payload too large' }, { status: 413 })
    }

    let json: unknown
    try {
      json = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ ok: false, message: 'Invalid JSON' }, { status: 400 })
    }

    const parsed = trackEventSchema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Invalid event payload' }, { status: 400 })
    }

    const { event, path, sessionId, referrer, utmSource, label } = parsed.data
    const safePath = sanitizeAnalyticsPath(path)
    if (safePath === '/admin' || safePath.startsWith('/admin/')) {
      return new NextResponse(null, { status: 204 })
    }

    if (!isMongoConfigured()) {
      // Silently accept valid payloads before DB setup so public visitors see no console errors
      return NextResponse.json({ ok: true, stored: false }, { status: 202 })
    }

    const source = classifyTrafficSource(referrer, utmSource)
    const conn = await connectMongo()
    if (!conn) {
      return NextResponse.json({ ok: true, stored: false }, { status: 202 })
    }

    await AnalyticsEvent.create({
      event,
      path: safePath,
      sessionId,
      source,
      label: label || '',
      createdAt: new Date(),
    })

    return NextResponse.json({ ok: true, stored: true }, { status: 201 })
  } catch (error) {
    console.error(
      'Analytics track error:',
      error instanceof Error ? error.message : 'Unknown error'
    )
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
