export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import {
  ANALYTICS_COOKIE_NAME,
  createAdminSessionToken,
  getSessionCookieOptions,
  isAnalyticsAuthConfigured,
  verifyAdminPassword,
} from '@/lib/analytics-auth'
import { checkRateLimit, getValidatedClientIp } from '@/lib/rate-limit'

const MAX_BODY_BYTES = 1_024
const MAX_PASSWORD_LENGTH = 256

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
        await reader.cancel().catch(() => {})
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
    if (!isAnalyticsAuthConfigured()) {
      return NextResponse.json(
        {
          success: false,
          message:
            'Analytics admin authentication is not configured yet. Add ANALYTICS_ADMIN_PASSWORD and ANALYTICS_SESSION_SECRET.',
        },
        { status: 503 }
      )
    }

    const mediaType = (req.headers.get('content-type') || '')
      .split(';')[0]
      .trim()
      .toLowerCase()
    if (mediaType !== 'application/json') {
      return NextResponse.json(
        { success: false, message: 'Content-Type must be application/json.' },
        { status: 415 }
      )
    }

    const ip = getValidatedClientIp(req)
    const rate = await checkRateLimit(ip, {
      prefix: 'analytics:login',
      maxRequests: 5,
      windowMs: 10 * 60 * 1000,
      onError: 'fail-closed',
    })
    if (rate.limited) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many login attempts. Please wait a few minutes and try again.',
        },
        { status: 429, headers: { 'Retry-After': String(rate.resetSeconds) } }
      )
    }

    const rawBody = await readBoundedText(req, MAX_BODY_BYTES)
    if (rawBody === null) {
      return NextResponse.json(
        { success: false, message: 'Request payload is too large.' },
        { status: 413 }
      )
    }

    let body: unknown
    try {
      body = JSON.parse(rawBody)
    } catch {
      return NextResponse.json(
        { success: false, message: 'Invalid request body.' },
        { status: 400 }
      )
    }

    const password =
      body &&
      typeof body === 'object' &&
      'password' in body &&
      typeof (body as { password?: unknown }).password === 'string'
        ? (body as { password: string }).password
        : ''

    if (password.length === 0 || password.length > MAX_PASSWORD_LENGTH) {
      return NextResponse.json(
        { success: false, message: 'Invalid password.' },
        { status: 400 }
      )
    }

    if (!verifyAdminPassword(password)) {
      return NextResponse.json(
        { success: false, message: 'Invalid password.' },
        { status: 401 }
      )
    }

    const token = createAdminSessionToken()
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unable to create session.' },
        { status: 500 }
      )
    }

    const response = NextResponse.json({ success: true })
    response.cookies.set(ANALYTICS_COOKIE_NAME, token, getSessionCookieOptions())
    return response
  } catch (error) {
    console.error(
      'Analytics login error:',
      error instanceof Error ? error.message : 'Unknown error'
    )
    return NextResponse.json(
      { success: false, message: 'Login failed.' },
      { status: 500 }
    )
  }
}
