export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { isAuthenticatedAdmin } from '@/lib/analytics-auth'
import { getAnalyticsStats } from '@/lib/analytics-query'
import { DATE_RANGES, type AnalyticsRange } from '@/lib/analytics-schema'

export async function GET(req: Request) {
  const authorized = await isAuthenticatedAdmin()
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const url = new URL(req.url)
  const rawRange = url.searchParams.get('range') ?? '30d'
  const range: AnalyticsRange = DATE_RANGES.includes(rawRange as AnalyticsRange)
    ? (rawRange as AnalyticsRange)
    : '30d'

  try {
    const payload = await getAnalyticsStats(range)
    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    })
  } catch (error) {
    console.error(
      'Analytics stats error:',
      error instanceof Error ? error.message : 'Unknown error'
    )
    return NextResponse.json(
      { error: 'Unable to load analytics data right now.' },
      { status: 500 }
    )
  }
}
