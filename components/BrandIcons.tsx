import React from 'react'

export { MKLogo, type MKLogoProps } from './MKLogo'

export function ReactIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none" aria-hidden="true">
      <circle cx="0" cy="0" r="2.05" fill="#00D8FF" />
      <g stroke="#00D8FF" strokeWidth="1.05">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  )
}

export function NextJsIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" className={className} fill="none" aria-hidden="true">
      <circle cx="90" cy="90" r="88" fill="#0B0D14" />
      <path
        d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
        fill="url(#nextGrad1)"
      />
      <rect x="115" y="54" width="12" height="72" fill="url(#nextGrad2)" />
      <defs>
        <linearGradient id="nextGrad1" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nextGrad2" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function NodeJsIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <path
        fill="#539E43"
        d="M64 8L15 36.2v55.6L64 120l49-28.2V36.2L64 8zm0 11.4l39.1 22.5v44.2L64 108.6 24.9 86.1V41.9L64 19.4z"
      />
      <path
        fill="#539E43"
        d="M64 19.4L24.9 41.9v44.2L64 108.6l39.1-22.5V41.9L64 19.4z"
        opacity="0.16"
      />
      <text
        x="64"
        y="76"
        textAnchor="middle"
        fill="#3F873F"
        fontSize="38"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        JS
      </text>
    </svg>
  )
}

export function TypeScriptIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <rect width="112" height="112" x="8" y="8" rx="14" fill="#3178C6" />
      <text
        x="98"
        y="98"
        textAnchor="end"
        fill="#FFFFFF"
        fontSize="54"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-2"
      >
        TS
      </text>
    </svg>
  )
}

export function MongoDbIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <path
        fill="#47A248"
        d="M64.2 12c-1 2.4-2.3 4.6-4.1 6.7C51.4 29.2 38 46.8 38 71.2c0 22.8 14.3 36.6 22.4 41.8l1.6 9.8h4.5l1.3-9.9c8.2-5.3 22.2-19 22.2-41.7 0-26.2-15.6-44.3-23.4-53.4-.9-1.1-1.7-3.3-2.4-5.8z"
      />
      <path
        fill="#3F8D40"
        d="M64.2 12c.7 2.5 1.5 4.7 2.4 5.8C74.4 26.9 90 45 90 71.2c0 22.7-14 36.4-22.2 41.7l-1.3 9.9h-2.3V12z"
      />
      <path fill="#C2BFBF" d="M63.4 98.5V48.2h1.6v50.3z" opacity="0.65" />
    </svg>
  )
}

export function TailwindIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <path
        fill="#38BDF8"
        d="M64 28c-17.1 0-27.7 8.5-32 25.6 6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.4 4.7 12.2 8.6C72.9 59 80.2 66.4 96 66.4c17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.4-4.7-12.2-8.6C87.1 35.4 79.8 28 64 28zM32 66.4C14.9 66.4 4.3 74.9 0 92c6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.4 4.7 12.2 8.6C40.9 97.4 48.2 104.8 64 104.8c17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.4-4.7-12.2-8.6C55.1 73.8 47.8 66.4 32 66.4z"
      />
    </svg>
  )
}

export function DockerIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <g fill="#2496ED">
        <rect x="24" y="49" width="13" height="12" rx="1.5" />
        <rect x="40" y="49" width="13" height="12" rx="1.5" />
        <rect x="56" y="49" width="13" height="12" rx="1.5" />
        <rect x="40" y="34" width="13" height="12" rx="1.5" />
        <rect x="56" y="34" width="13" height="12" rx="1.5" />
        <rect x="72" y="49" width="13" height="12" rx="1.5" />
        <rect x="56" y="19" width="13" height="12" rx="1.5" />
        <path d="M119.5 57.6c-3.1-2.1-10.3-2.9-15.9-1.8-.7-5.1-3.5-9.5-8.4-13.3l-2.9-2.2-1.9 3.1c-2.5 4.1-3.1 10.8-.5 15.3-1.2.7-3.4 1.5-6.5 1.5H9.2c-.9 6.6-.1 14.9 3.1 22.2 3.8 8.7 10.9 15.6 20.6 19.8 7.5 3.2 18.2 4.6 28.4 4.6 10.4 0 21-1.9 29.8-6.4 9.5-4.8 16.9-12.5 21.7-22.4 2.8.1 9.6 0 12.9-6.6.2-.5 1-2.2 1.3-2.9l.5-1.1-8-9.8z" />
      </g>
    </svg>
  )
}

export function AwsIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <text
        x="64"
        y="68"
        textAnchor="middle"
        fill="#232F3E"
        fontSize="44"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-1.5"
      >
        aws
      </text>
      <path
        d="M24 84c20 17 58 19 80 4"
        stroke="#FF9900"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M94 82l13 2-4 13"
        stroke="#FF9900"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}
