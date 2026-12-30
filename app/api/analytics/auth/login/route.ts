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

    let body: unknown
    try {
      body = await req.json()
    } catch {
      return NextResponse.json(
        { success: false, message: 'Invalid request body.' },
        { status: 400 }
      )
    }

    const password =
      body && typeof body === 'object' && 'password' in body && typeof (body as { password?: unknown }).password === 'string'
        ? (body as { password: string }).password
        : ''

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
