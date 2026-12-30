'use client'

import React, { useCallback, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  TrendingUp,
  FileText,
  Sparkles,
  LogOut,
  ExternalLink,
  RefreshCw,
  Users,
  Eye,
  Mail,
  FileDown,
  MousePointerClick,
  Database,
  AlertTriangle,
  Menu,
  X,
} from 'lucide-react'
import type { AnalyticsRange, AnalyticsStatsPayload } from '@/lib/analytics-schema'
import { TrafficAreaChart, TrafficSourcesList } from './AnalyticsCharts'
import { cn } from '@/lib/utils'

const RANGE_OPTIONS: { value: AnalyticsRange; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: 'all', label: 'All Time' },
]

const ENGAGEMENT_LABELS: {
  key: keyof AnalyticsStatsPayload['engagement']
  label: string
}[] = [
  { key: 'resume_download', label: 'Resume Downloads' },
  { key: 'contact_submit', label: 'Contact Submissions' },
  { key: 'email_click', label: 'Email Clicks' },
  { key: 'linkedin_click', label: 'LinkedIn Clicks' },
  { key: 'github_click', label: 'GitHub Clicks' },
  { key: 'project_view', label: 'Project Case Study Views' },
  { key: 'live_demo_click', label: 'Live Demo Clicks' },
  { key: 'blog_view', label: 'Blog Article Views' },
]

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
  { id: 'traffic', label: 'Traffic', Icon: TrendingUp },
  { id: 'pages', label: 'Top Pages', Icon: FileText },
  { id: 'engagement', label: 'Engagement', Icon: Sparkles },
] as const

function formatDelta(pct: number | null): { text: string; tone: string } | null {
  if (pct === null) return null
  if (pct > 0) return { text: `+${pct}% vs prior`, tone: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30' }
  if (pct < 0) return { text: `${pct}% vs prior`, tone: 'text-rose-300 bg-rose-500/15 border-rose-400/30' }
  return { text: '0% vs prior', tone: 'text-slate-300 bg-white/[0.06] border-white/15' }
}

export default function AnalyticsDashboard({
  initialData,
}: {
  initialData: AnalyticsStatsPayload
}) {
  const router = useRouter()
  const [range, setRange] = useState<AnalyticsRange>(initialData.range)
  const [data, setData] = useState<AnalyticsStatsPayload>(initialData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeNav, setActiveNav] = useState<string>('overview')

  const loadRange = useCallback(
    async (nextRange: AnalyticsRange) => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`/api/analytics/stats?range=${nextRange}`, {
          cache: 'no-store',
        })
        if (res.status === 401) {
          router.refresh()
          return
        }
        if (!res.ok) {
          throw new Error('Failed to load analytics data.')
        }
        const json = (await res.json()) as AnalyticsStatsPayload
        setData(json)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to refresh analytics.')
      } finally {
        setLoading(false)
      }
    },
    [router]
  )

  const handleRangeChange = (nextRange: AnalyticsRange) => {
    setRange(nextRange)
    void loadRange(nextRange)
  }

  const handleLogout = async () => {
    await fetch('/api/analytics/auth/logout', { method: 'POST' })
    router.refresh()
  }

  const jumpTo = (id: string) => {
    setActiveNav(id)
    setSidebarOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const overviewCards = [
    {
      label: 'Total Visitors',
      hint: 'Anonymous sessions',
      metric: data.overview.totalVisitors,
      Icon: Users,
    },
    {
      label: 'Total Page Views',
      hint: 'All tracked routes',
      metric: data.overview.totalPageViews,
      Icon: Eye,
    },
    {
      label: 'Unique Visitors',
      hint: 'Distinct tab sessions',
      metric: data.overview.uniqueVisitors,
      Icon: Users,
    },
    {
      label: 'Contact Submissions',
      hint: 'Verified form sends',
      metric: data.overview.contactSubmissions,
      Icon: Mail,
    },
    {
      label: 'Resume Downloads',
      hint: 'PDF click events',
      metric: data.overview.resumeDownloads,
      Icon: FileDown,
    },
    {
      label: 'Project Link Clicks',
      hint: 'Live demo outbound',
      metric: data.overview.projectLinkClicks,
      Icon: MousePointerClick,
    },
  ]

  const updatedLabel = new Date(data.updatedAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <div className="min-h-screen bg-[#06060a] text-slate-100 flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 border-r border-white/[0.08] bg-[#0c0d13] flex flex-col justify-between p-5 transition-transform duration-200',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-400">
                ermanas.in
              </p>
              <p className="text-lg font-extrabold tracking-tight text-white">
                Analytics
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="lg:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav aria-label="Analytics sections" className="space-y-1">
            {NAV_ITEMS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => jumpTo(id)}
                className={cn(
                  'w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  activeNav === id
                    ? 'bg-indigo-500/20 text-white border border-indigo-400/35'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                )}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-1.5 pt-5 border-t border-white/[0.08]">
          <Link
            href="/admin"
            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-sm text-slate-300 hover:bg-white/[0.05] hover:text-white transition-colors"
          >
            <span>Sanity Studio</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-sm text-slate-300 hover:bg-white/[0.05] hover:text-white transition-colors"
          >
            <span>Live Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-rose-300 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#06060a]/85 backdrop-blur-xl px-5 sm:px-8 py-4">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
                className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Portfolio Analytics
                </h1>
                <p className="text-xs text-slate-400">
                  Last updated: {updatedLabel} · UTC daily buckets
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Select date range"
                className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.03] p-1"
              >
                {RANGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleRangeChange(opt.value)}
                    aria-pressed={range === opt.value}
                    className={cn(
                      'px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap',
                      range === opt.value
                        ? 'bg-[#6366f1] text-white'
                        : 'text-slate-400 hover:text-white'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => void loadRange(range)}
                disabled={loading}
                aria-label="Refresh analytics"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3.5 py-1.5 text-xs font-medium text-slate-200 disabled:opacity-50 transition-colors"
              >
                <RefreshCw
                  className={cn('w-3.5 h-3.5', loading && 'animate-spin')}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-5 sm:px-8 py-8 space-y-8">
          {/* Unconfigured MongoDB Honest Banner */}
          {!data.configured && (
            <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-5 flex items-start gap-3.5">
              <Database className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm leading-relaxed text-amber-100">
                <p className="font-semibold text-amber-200">
                  MongoDB is not connected yet
                </p>
                <p className="mt-1 text-amber-100/85">
                  Add <code className="font-mono text-xs">MONGODB_URI</code> to{' '}
                  <code className="font-mono text-xs">.env.local</code> and Vercel to start
                  storing real privacy-first events. No placeholder numbers are shown.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 flex items-center gap-3 text-sm text-rose-200"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {/* Overview Cards */}
          <section id="overview" aria-label="Overview metrics">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {overviewCards.map(({ label, hint, metric, Icon }) => {
                const delta = formatDelta(metric.changePct)
                return (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/[0.09] bg-[#0c0d13] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-slate-300">{label}</p>
                        <p className="text-[11.5px] text-slate-500 mt-0.5">{hint}</p>
                      </div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-2">
                      <span className="text-3xl font-extrabold tracking-tight text-white">
                        {metric.value.toLocaleString()}
                      </span>
                      {delta && (
                        <span
                          className={cn(
                            'rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap',
                            delta.tone
                          )}
                        >
                          {delta.text}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Traffic Analytics */}
          <section
            id="traffic"
            aria-labelledby="traffic-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-8 rounded-2xl border border-white/[0.09] bg-[#0c0d13] p-6">
              <h2
                id="traffic-heading"
                className="text-lg font-bold tracking-tight text-white mb-1"
              >
                Daily Visitors &amp; Page Views
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                Actual recorded `page_view` events and distinct anonymous sessions.
              </p>
              <TrafficAreaChart data={data.daily} />
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-white/[0.09] bg-[#0c0d13] p-6">
              <h2 className="text-lg font-bold tracking-tight text-white mb-1">
                Traffic Sources
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                Grouped by referrer or `utm_source`.
              </p>
              <TrafficSourcesList sources={data.sources} />
            </div>
          </section>

          {/* Most Visited Pages + Top Projects */}
          <section
            id="pages"
            aria-labelledby="pages-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#0c0d13] p-6">
              <h2
                id="pages-heading"
                className="text-lg font-bold tracking-tight text-white mb-4"
              >
                Most Visited Pages
              </h2>
              {data.topPages.length === 0 ? (
                <p className="text-sm text-slate-400 py-8 text-center rounded-xl border border-dashed border-white/10">
                  No page views recorded in this range yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/[0.08] text-left text-xs uppercase tracking-wider text-slate-400">
                        <th className="py-2.5 pr-4 font-semibold">Path</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Views</th>
                        <th className="py-2.5 pl-3 font-semibold text-right">Sessions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {data.topPages.map((page) => (
                        <tr key={page.path}>
                          <td className="py-3 pr-4 font-mono text-xs text-indigo-200 truncate max-w-[260px]">
                            {page.path}
                          </td>
                          <td className="py-3 px-3 text-right font-semibold text-white">
                            {page.pageViews.toLocaleString()}
                          </td>
                          <td className="py-3 pl-3 text-right text-slate-400">
                            {page.uniqueSessions.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/[0.09] bg-[#0c0d13] p-6">
              <h2 className="text-lg font-bold tracking-tight text-white mb-4">
                Top Projects
              </h2>
              {data.topProjects.length === 0 ? (
                <p className="text-sm text-slate-400 py-8 text-center rounded-xl border border-dashed border-white/10">
                  No project modal views or live demo clicks yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {data.topProjects.map((proj) => (
                    <div
                      key={proj.label}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <span className="text-sm font-semibold text-white truncate">
                        {proj.label}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-slate-400 shrink-0">
                        <span>{proj.views} views</span>
                        <span className="text-indigo-300 font-medium">
                          {proj.liveClicks} live clicks
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Recruiter Engagement Breakdown */}
          <section
            id="engagement"
            aria-labelledby="engagement-heading"
            className="rounded-2xl border border-white/[0.09] bg-[#0c0d13] p-6"
          >
            <h2
              id="engagement-heading"
              className="text-lg font-bold tracking-tight text-white mb-1"
            >
              Recruiter Engagement Events
            </h2>
            <p className="text-xs text-slate-400 mb-5">
              Custom interactions tracked without personal data or form contents.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {ENGAGEMENT_LABELS.map(({ key, label }) => (
                <div
                  key={key}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                >
                  <p className="text-xs font-medium text-slate-400 leading-snug">
                    {label}
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-white">
                    {data.engagement[key].toLocaleString()}
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] text-indigo-300/80">
                    {key}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <footer className="pb-6 text-xs text-slate-500 leading-relaxed">
            {data.trackingNote}
          </footer>
        </main>
      </div>
    </div>
  )
}
