export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { ANALYTICS_COOKIE_NAME } from '@/lib/analytics-auth'

export async function POST() {
  const response = NextResponse.json({ success: true })
  response.cookies.set(ANALYTICS_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  })
  return response
}
