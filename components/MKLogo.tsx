import React, { useId } from 'react'

export interface MKLogoProps {
  className?: string
  /** Color theme matching the surface behind the emblem. */
  variant?: 'dark' | 'light'
  /** Optional explicit square pixel size. */
  size?: number
  /** Accessible label read by screen readers. */
  title?: string
  /** Set true when the parent link/button already provides an accessible label. */
  decorative?: boolean
}

/**
 * Custom geometric MK Luxury Emblem.
 * Integrates M and K through a shared central vertical pillar inside a
 * chamfered octagonal crest with a brushed-chrome finish and subtle indigo accent.
 */
export function MKLogo({
  className = 'w-8 h-8',
  variant = 'dark',
  size,
  title = 'MK — Manas Kumar',
  decorative = false,
}: MKLogoProps) {
  const uid = useId().replace(/:/g, '')
  const metalId = `mk-metal-${uid}`
  const frameId = `mk-frame-${uid}`
  const accentId = `mk-accent-${uid}`

  const isDark = variant === 'dark'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
    >
      {!decorative && <title>{title}</title>}

      <defs>
        {/* Brushed silver/chrome metallic finish (dark) or gunmetal (light) */}
        <linearGradient id={metalId} x1="8" y1="10" x2="40" y2="38" gradientUnits="userSpaceOnUse">
          {isDark ? (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="32%" stopColor="#CBD5E1" />
              <stop offset="56%" stopColor="#F8FAFC" />
              <stop offset="82%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="35%" stopColor="#334155" />
              <stop offset="58%" stopColor="#0F172A" />
              <stop offset="85%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1E293B" />
            </>
          )}
        </linearGradient>

        {/* Subtle frame gradient for chamfered octagonal crest */}
        <linearGradient id={frameId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          {isDark ? (
            <>
              <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0.65" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#0F172A" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#475569" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.62" />
            </>
          )}
        </linearGradient>

        {/* Restrained indigo brand accent (#6366f1 -> #818cf8) */}
        <linearGradient id={accentId} x1="25" y1="14" x2="39" y2="26" gradientUnits="userSpaceOnUse">
          {isDark ? (
            <>
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#6366F1" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#4F46E5" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Subtle architectural backing inside crest */}
      <path
        d="M14 4 H34 L44 14 V34 L34 44 H14 L4 34 V14 Z"
        fill={isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.03)'}
        stroke={`url(#${frameId})`}
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />

      {/* Precision top-center diamond pip (signature emblem detail) */}
      <polygon
        points="24,1.8 26.2,4 24,6.2 21.8,4"
        fill={isDark ? '#818CF8' : '#6366F1'}
      />

      {/* Integrated M + shared central spine + lower K leg in brushed metal */}
      {/* M left vertical stem (10..13.4) */}
      <path
        d="M10 14 H13.4 V34 H10 Z"
        fill={`url(#${metalId})`}
      />

      {/* M chevron V connecting left stem into shared central spine (23.6..27) */}
      <path
        d="M10 14 H14.1 L18.5 22.8 L22.9 14 H27 L18.5 29.2 Z"
        fill={`url(#${metalId})`}
      />

      {/* Shared central vertical spine (right stem of M & vertical stem of K) */}
      <path
        d="M23.6 14 H27 V34 H23.6 Z"
        fill={`url(#${metalId})`}
      />

      {/* K lower leg (crisp chamfered miter matching M baseline y=34) */}
      <path
        d="M26.6 22.6 L30.2 22.6 L38.4 34 H33.9 L26.6 23.6 Z"
        fill={`url(#${metalId})`}
      />

      {/* K upper diagonal arm — restrained signature indigo metallic accent */}
      <path
        d="M27 23.6 L34.1 14 H38.4 L30.2 24.4 Z"
        fill={`url(#${accentId})`}
      />
    </svg>
  )
}

export default MKLogo
