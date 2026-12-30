'use client'

import React, { useState } from 'react'
import type { DailyPoint, SourceBreakdown } from '@/lib/analytics-schema'

function formatShortDate(isoDay: string): string {
  const parsed = new Date(`${isoDay}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return isoDay
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function TrafficAreaChart({ data }: { data: DailyPoint[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const hasAnyTraffic = data.some((d) => d.pageViews > 0 || d.visitors > 0)

  if (!hasAnyTraffic) {
    return (
      <div className="flex h-[240px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 text-center">
        <p className="text-sm text-slate-400">
          No traffic recorded for this date range yet. Real visits will appear here automatically.
        </p>
      </div>
    )
  }

  const width = 680
  const height = 220
  const padLeft = 36
  const padRight = 14
  const padTop = 18
  const padBottom = 30
  const innerW = width - padLeft - padRight
  const innerH = height - padTop - padBottom

  const maxVal = Math.max(
    4,
    ...data.map((d) => Math.max(d.pageViews, d.visitors))
  )

  const getX = (index: number) =>
    data.length <= 1 ? padLeft + innerW / 2 : padLeft + (index / (data.length - 1)) * innerW
  const getY = (value: number) => padTop + innerH - (value / maxVal) * innerH

  const viewsPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.pageViews).toFixed(1)}`)
    .join(' ')
  const visitorsPath = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d.visitors).toFixed(1)}`)
    .join(' ')

  const viewsArea =
    data.length > 1
      ? `${viewsPath} L ${getX(data.length - 1).toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${getX(0).toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : ''

  const yTicks = [0, Math.round(maxVal / 2), maxVal]
  const activePoint = hoveredIdx !== null ? data[hoveredIdx] : null

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4 text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#6366f1]" />
            Page Views
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#818cf8]" />
            Unique Sessions
          </span>
        </div>

        <div className="font-mono text-[11.5px] text-slate-400 min-h-[18px]">
          {activePoint ? (
            <>
              <span className="text-slate-200">{formatShortDate(activePoint.date)}:</span>{' '}
              {activePoint.pageViews} views · {activePoint.visitors} sessions
            </>
          ) : (
            'Hover chart for daily details (UTC)'
          )}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Daily visitors and page views chart"
          className="w-full min-w-[320px] h-auto"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="mkViewsFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal gridlines */}
          {yTicks.map((tick) => {
            const y = getY(tick)
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  x2={width - padRight}
                  y1={y}
                  y2={y}
                  stroke="rgba(148,163,184,0.14)"
                  strokeDasharray="3 4"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="rgba(148,163,184,0.8)"
                >
                  {tick}
                </text>
              </g>
            )
          })}

          {viewsArea && <path d={viewsArea} fill="url(#mkViewsFill)" />}

          {data.length > 1 && (
            <>
              <path
                d={viewsPath}
                fill="none"
                stroke="#6366f1"
                strokeWidth="2.4"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d={visitorsPath}
                fill="none"
                stroke="#a5b4fc"
                strokeWidth="2"
                strokeDasharray="4 3"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Data points & hover hit targets */}
          {data.map((d, i) => {
            const x = getX(i)
            const yViews = getY(d.pageViews)
            const yVisitors = getY(d.visitors)
            const showLabel =
              data.length <= 7 || i === 0 || i === data.length - 1 || i % Math.ceil(data.length / 6) === 0
            return (
              <g key={d.date}>
                {hoveredIdx === i && (
                  <line
                    x1={x}
                    x2={x}
                    y1={padTop}
                    y2={padTop + innerH}
                    stroke="rgba(129,140,248,0.45)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={x}
                  cy={yViews}
                  r={hoveredIdx === i ? 4.5 : 2.6}
                  fill="#6366f1"
                />
                <circle
                  cx={x}
                  cy={yVisitors}
                  r={hoveredIdx === i ? 4 : 2.2}
                  fill="#a5b4fc"
                />
                {showLabel && (
                  <text
                    x={x}
                    y={height - 8}
                    textAnchor="middle"
                    fontSize="10"
                    fill="rgba(148,163,184,0.8)"
                  >
                    {formatShortDate(d.date)}
                  </text>
                )}
                <rect
                  x={x - Math.max(10, innerW / Math.max(data.length * 2, 2))}
                  y={padTop}
                  width={Math.max(20, innerW / Math.max(data.length, 1))}
                  height={innerH}
                  fill="transparent"
                  onMouseEnter={() => setHoveredIdx(i)}
                />
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

export function TrafficSourcesList({ sources }: { sources: SourceBreakdown[] }) {
  const hasData = sources.some((s) => s.count > 0)

  if (!hasData) {
    return (
      <div className="flex h-[200px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-4 text-center">
        <p className="text-sm text-slate-400">No referrer data recorded yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {sources.map((item) => (
        <div key={item.source} className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-200">{item.source}</span>
            <span className="font-mono text-xs text-slate-400">
              {item.count.toLocaleString()} ({item.sharePct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6366f1] to-[#818cf8] transition-all duration-500"
              style={{ width: `${Math.max(item.count > 0 ? 4 : 0, item.sharePct)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
