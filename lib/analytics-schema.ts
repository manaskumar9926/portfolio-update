import { z } from 'zod'

export const ANALYTICS_EVENTS = [
  'page_view',
  'resume_download',
  'email_click',
  'linkedin_click',
  'github_click',
  'project_view',
  'live_demo_click',
  'contact_submit',
  'blog_view',
] as const

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number]

export const TRAFFIC_SOURCES = [
  'Google',
  'LinkedIn',
  'GitHub',
  'Direct',
  'Other',
] as const

export type TrafficSource = (typeof TRAFFIC_SOURCES)[number]

export const DATE_RANGES = ['today', '7d', '30d', 'all'] as const
export type AnalyticsRange = (typeof DATE_RANGES)[number]

export const trackEventSchema = z.object({
  event: z.enum(ANALYTICS_EVENTS),
  path: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .refine((value) => value.startsWith('/'), 'Path must start with /'),
  sessionId: z
    .string()
    .trim()
    .min(8)
    .max(64)
    .regex(/^[a-zA-Z0-9-]+$/, 'Invalid session ID format'),
  referrer: z.string().max(400).optional(),
  utmSource: z.string().max(64).optional(),
  label: z
    .string()
    .trim()
    .max(120)
    .optional(),
})

export type TrackEventPayload = z.infer<typeof trackEventSchema>

export const BOT_USER_AGENT_REGEX =
  /(bot|crawler|spider|slurp|mediapartners|facebookexternalhit|lighthouse|headlesschrome|puppeteer|playwright|curl|wget|python-requests|go-http-client|uptime|pingdom)/i

export function isBotUserAgent(ua: string | null): boolean {
  if (!ua || ua.trim().length === 0) return false
  return BOT_USER_AGENT_REGEX.test(ua)
}

/**
 * Classifies traffic source strictly into coarse buckets without storing raw URLs or query params.
 */
export function classifyTrafficSource(
  referrer?: string,
  utmSource?: string
): TrafficSource {
  const utm = (utmSource || '').trim().toLowerCase()
  if (utm.includes('google')) return 'Google'
  if (utm.includes('linkedin')) return 'LinkedIn'
  if (utm.includes('github')) return 'GitHub'
  if (utm.length > 0 && utm !== 'direct') return 'Other'

  const ref = (referrer || '').trim()
  if (!ref) return 'Direct'

  try {
    const hostname = new URL(ref).hostname.toLowerCase()
    if (
      hostname === 'ermanas.in' ||
      hostname.endsWith('.ermanas.in') ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1'
    ) {
      return 'Direct'
    }
    if (hostname.includes('google.')) return 'Google'
    if (hostname.includes('linkedin.') || hostname === 'lnkd.in') return 'LinkedIn'
    if (hostname.includes('github.')) return 'GitHub'
    return 'Other'
  } catch {
    return 'Direct'
  }
}

export function sanitizeAnalyticsPath(raw: string): string {
  const clean = raw.split('?')[0]?.split('#')[0]?.trim() || '/'
  if (!clean.startsWith('/')) return '/'
  if (clean.length > 1 && clean.endsWith('/')) return clean.slice(0, -1)
  return clean.slice(0, 200)
}

export interface MetricCardData {
  value: number
  /** Percentage delta vs previous period; null when no reliable baseline exists */
  changePct: number | null
}

export interface DailyPoint {
  date: string
  visitors: number
  pageViews: number
}

export interface SourceBreakdown {
  source: TrafficSource
  count: number
  sharePct: number
}

export interface PageBreakdown {
  path: string
  pageViews: number
  uniqueSessions: number
}

export interface ProjectBreakdown {
  label: string
  views: number
  liveClicks: number
}

export interface AnalyticsStatsPayload {
  configured: boolean
  range: AnalyticsRange
  updatedAt: string
  trackingNote: string
  overview: {
    totalVisitors: MetricCardData
    totalPageViews: MetricCardData
    uniqueVisitors: MetricCardData
    contactSubmissions: MetricCardData
    resumeDownloads: MetricCardData
    projectLinkClicks: MetricCardData
  }
  daily: DailyPoint[]
  sources: SourceBreakdown[]
  topPages: PageBreakdown[]
  topProjects: ProjectBreakdown[]
  engagement: Record<Exclude<AnalyticsEventName, 'page_view'>, number>
}
