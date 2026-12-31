import {
  TRAFFIC_SOURCES,
  type AnalyticsRange,
  type AnalyticsStatsPayload,
  type DailyPoint,
  type MetricCardData,
  type TrafficSource,
} from '@/lib/analytics-schema'
import { connectMongo, isMongoConfigured } from '@/lib/mongodb'
import { AnalyticsEvent } from '@/models/AnalyticsEvent'

const TRACKING_NOTE =
  'Privacy-first anonymous session tracking stored in MongoDB (no IPs, no cookies, no fingerprinting). Enable Vercel Analytics in your project dashboard for edge-level visitor metrics.'

function getUtcDayStart(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
}

function getRangeBounds(range: AnalyticsRange): {
  currentStart: Date | null
  prevStart: Date | null
  prevEnd: Date | null
  chartDays: number
} {
  const now = new Date()
  const todayStart = getUtcDayStart(now)

  if (range === 'today') {
    const prevStart = new Date(todayStart.getTime() - 86_400_000)
    return {
      currentStart: todayStart,
      prevStart,
      prevEnd: todayStart,
      chartDays: 1,
    }
  }
  if (range === '7d') {
    const currentStart = new Date(todayStart.getTime() - 6 * 86_400_000)
    const prevStart = new Date(currentStart.getTime() - 7 * 86_400_000)
    return {
      currentStart,
      prevStart,
      prevEnd: currentStart,
      chartDays: 7,
    }
  }
  if (range === '30d') {
    const currentStart = new Date(todayStart.getTime() - 29 * 86_400_000)
    const prevStart = new Date(currentStart.getTime() - 30 * 86_400_000)
    return {
      currentStart,
      prevStart,
      prevEnd: currentStart,
      chartDays: 30,
    }
  }
  return {
    currentStart: null,
    prevStart: null,
    prevEnd: null,
    chartDays: 30,
  }
}

function computeDelta(current: number, previous: number | null): MetricCardData {
  if (previous === null || previous <= 0) {
    return { value: current, changePct: null }
  }
  const pct = Math.round(((current - previous) / previous) * 100)
  return { value: current, changePct: pct }
}

interface PeriodCounts {
  visitors: number
  pageViews: number
  contactSubmissions: number
  resumeDownloads: number
  projectLinkClicks: number
}

async function fetchPeriodCounts(
  start: Date | null,
  end: Date | null
): Promise<PeriodCounts> {
  const match: Record<string, unknown> = {}
  if (start || end) {
    const createdAt: Record<string, Date> = {}
    if (start) createdAt.$gte = start
    if (end) createdAt.$lt = end
    match.createdAt = createdAt
  }

  const [facet] = await AnalyticsEvent.aggregate<{
    sessions: { count: number }[]
    events: { _id: string; count: number }[]
  }>([
    { $match: match },
    {
      $facet: {
        sessions: [{ $group: { _id: '$sessionId' } }, { $count: 'count' }],
        events: [{ $group: { _id: '$event', count: { $sum: 1 } } }],
      },
    },
  ])

  const countsMap = new Map<string, number>()
  for (const row of facet?.events ?? []) {
    countsMap.set(row._id, row.count)
  }

  return {
    visitors: facet?.sessions?.[0]?.count ?? 0,
    pageViews: countsMap.get('page_view') ?? 0,
    contactSubmissions: countsMap.get('contact_submit') ?? 0,
    resumeDownloads: countsMap.get('resume_download') ?? 0,
    projectLinkClicks: countsMap.get('live_demo_click') ?? 0,
  }
}

export function createEmptyAnalyticsPayload(
  range: AnalyticsRange,
  configured: boolean
): AnalyticsStatsPayload {
  const zero = { value: 0, changePct: null }
  return {
    configured,
    range,
    updatedAt: new Date().toISOString(),
    trackingNote: TRACKING_NOTE,
    overview: {
      totalVisitors: zero,
      totalPageViews: zero,
      uniqueVisitors: zero,
      contactSubmissions: zero,
      resumeDownloads: zero,
      projectLinkClicks: zero,
    },
    daily: [],
    sources: TRAFFIC_SOURCES.map((source) => ({ source, count: 0, sharePct: 0 })),
    topPages: [],
    topProjects: [],
    engagement: {
      resume_download: 0,
      email_click: 0,
      linkedin_click: 0,
      github_click: 0,
      project_view: 0,
      live_demo_click: 0,
      contact_submit: 0,
      blog_view: 0,
    },
  }
}

export async function getAnalyticsStats(
  range: AnalyticsRange
): Promise<AnalyticsStatsPayload> {
  if (!isMongoConfigured()) {
    return createEmptyAnalyticsPayload(range, false)
  }

  const conn = await connectMongo()
  if (!conn) {
    return createEmptyAnalyticsPayload(range, false)
  }

  const { currentStart, prevStart, prevEnd, chartDays } = getRangeBounds(range)
  const currentMatch: Record<string, unknown> = currentStart
    ? { createdAt: { $gte: currentStart } }
    : {}

  const chartStart =
    currentStart ?? new Date(getUtcDayStart(new Date()).getTime() - (chartDays - 1) * 86_400_000)

  const [currentCounts, prevCounts, aggregateFacet] = await Promise.all([
    fetchPeriodCounts(currentStart, null),
    prevStart && prevEnd ? fetchPeriodCounts(prevStart, prevEnd) : Promise.resolve(null),
    AnalyticsEvent.aggregate<{
      daily: { _id: string; pageViews: number; sessions: string[] }[]
      sources: { _id: string; count: number }[]
      topPages: { _id: string; pageViews: number; sessions: string[] }[]
      topProjects: { _id: string; views: number; liveClicks: number }[]
      engagement: { _id: string; count: number }[]
    }>([
      { $match: currentMatch },
      {
        $facet: {
          daily: [
            { $match: { createdAt: { $gte: chartStart }, event: 'page_view' } },
            {
              $group: {
                _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'UTC' } },
                pageViews: { $sum: 1 },
                sessions: { $addToSet: '$sessionId' },
              },
            },
            { $sort: { _id: 1 } },
          ],
          sources: [
            { $match: { event: 'page_view' } },
            { $group: { _id: '$source', count: { $sum: 1 } } },
          ],
          topPages: [
            { $match: { event: 'page_view' } },
            {
              $group: {
                _id: '$path',
                pageViews: { $sum: 1 },
                sessions: { $addToSet: '$sessionId' },
              },
            },
            { $sort: { pageViews: -1 } },
            { $limit: 10 },
          ],
          topProjects: [
            {
              $match: {
                event: { $in: ['project_view', 'live_demo_click'] },
                label: { $ne: '' },
              },
            },
            {
              $group: {
                _id: '$label',
                views: { $sum: { $cond: [{ $eq: ['$event', 'project_view'] }, 1, 0] } },
                liveClicks: { $sum: { $cond: [{ $eq: ['$event', 'live_demo_click'] }, 1, 0] } },
              },
            },
            { $sort: { views: -1, liveClicks: -1 } },
            { $limit: 8 },
          ],
          engagement: [
            { $match: { event: { $ne: 'page_view' } } },
            { $group: { _id: '$event', count: { $sum: 1 } } },
          ],
        },
      },
    ]),
  ])

  const facet = aggregateFacet[0]

  // Build continuous UTC day axis so the chart never skips empty days
  const dailyMap = new Map<string, DailyPoint>()
  for (const row of facet?.daily ?? []) {
    dailyMap.set(row._id, {
      date: row._id,
      pageViews: row.pageViews,
      visitors: row.sessions.length,
    })
  }
  const daily: DailyPoint[] = []
  const todayStart = getUtcDayStart(new Date())
  const totalAxisDays = range === 'today' ? 1 : chartDays
  for (let i = totalAxisDays - 1; i >= 0; i--) {
    const day = new Date(todayStart.getTime() - i * 86_400_000)
    const key = day.toISOString().slice(0, 10)
    daily.push(dailyMap.get(key) ?? { date: key, visitors: 0, pageViews: 0 })
  }

  const sourceCountMap = new Map<TrafficSource, number>()
  let totalSourceCount = 0
  for (const row of facet?.sources ?? []) {
    const src = (TRAFFIC_SOURCES.includes(row._id as TrafficSource)
      ? row._id
      : 'Other') as TrafficSource
    sourceCountMap.set(src, (sourceCountMap.get(src) ?? 0) + row.count)
    totalSourceCount += row.count
  }
  const sources = TRAFFIC_SOURCES.map((source) => {
    const count = sourceCountMap.get(source) ?? 0
    return {
      source,
      count,
      sharePct: totalSourceCount > 0 ? Math.round((count / totalSourceCount) * 100) : 0,
    }
  })

  const engagementMap = new Map<string, number>()
  for (const row of facet?.engagement ?? []) {
    engagementMap.set(row._id, row.count)
  }

  return {
    configured: true,
    range,
    updatedAt: new Date().toISOString(),
    trackingNote: TRACKING_NOTE,
    overview: {
      totalVisitors: computeDelta(currentCounts.visitors, prevCounts?.visitors ?? null),
      totalPageViews: computeDelta(currentCounts.pageViews, prevCounts?.pageViews ?? null),
      uniqueVisitors: computeDelta(currentCounts.visitors, prevCounts?.visitors ?? null),
      contactSubmissions: computeDelta(
        currentCounts.contactSubmissions,
        prevCounts?.contactSubmissions ?? null
      ),
      resumeDownloads: computeDelta(
        currentCounts.resumeDownloads,
        prevCounts?.resumeDownloads ?? null
      ),
      projectLinkClicks: computeDelta(
        currentCounts.projectLinkClicks,
        prevCounts?.projectLinkClicks ?? null
      ),
    },
    daily,
    sources,
    topPages: (facet?.topPages ?? []).map((row) => ({
      path: row._id,
      pageViews: row.pageViews,
      uniqueSessions: row.sessions.length,
    })),
    topProjects: (facet?.topProjects ?? []).map((row) => ({
      label: row._id,
      views: row.views,
      liveClicks: row.liveClicks,
    })),
    engagement: {
      resume_download: engagementMap.get('resume_download') ?? 0,
      email_click: engagementMap.get('email_click') ?? 0,
      linkedin_click: engagementMap.get('linkedin_click') ?? 0,
      github_click: engagementMap.get('github_click') ?? 0,
      project_view: engagementMap.get('project_view') ?? 0,
      live_demo_click: engagementMap.get('live_demo_click') ?? 0,
      contact_submit: engagementMap.get('contact_submit') ?? 0,
      blog_view: engagementMap.get('blog_view') ?? 0,
    },
  }
}
