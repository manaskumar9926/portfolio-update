import React from 'react'

/**
 * 1. Hero (#050508) → About (#f6f7fc)
 * Signature dramatic organic wave with subtle violet-indigo ambient rim glow.
 */
export function HeroToLightWave() {
  return (
    <div className="relative w-full overflow-hidden leading-none pointer-events-none select-none -mt-16 sm:-mt-24 lg:-mt-28 z-20">
      <div
        className="absolute right-[4%] bottom-4 sm:bottom-8 w-[34vw] min-w-[240px] max-w-[520px] h-28 sm:h-40 rounded-full blur-[65px] opacity-60 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(129, 140, 248, 0.55) 0%, rgba(167, 139, 250, 0.25) 55%, transparent 80%)',
        }}
      />
      <svg
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        className="relative block w-full h-[70px] sm:h-[110px] lg:h-[145px]"
        aria-hidden="true"
      >
        <path
          d="M0,40 C190,115 390,118 650,95 C920,72 1170,12 1440,58 L1440,150 L0,150 Z"
          fill="#f6f7fc"
        />
      </svg>
    </div>
  )
}

/**
 * 2. About (#f6f7fc) → Projects (#0c0d13)
 * Clean architectural straight boundary with a subtle hairline accent.
 */
export function LightToProjectsWave() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-px bg-[#0c0d13] pointer-events-none select-none z-10"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/35 to-transparent" />
    </div>
  )
}

/**
 * 3. Projects (#0c0d13) → Experience (#f6f7fc)
 * Smooth, restrained single arc curve for a softer contrast.
 */
export function ProjectsToLightWave() {
  return (
    <div className="relative w-full overflow-hidden leading-none pointer-events-none select-none bg-[#0c0d13] -mb-px z-10">
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className="block w-full h-[36px] sm:h-[56px] lg:h-[72px]"
        aria-hidden="true"
      >
        <path d="M0,74 Q720,4 1440,74 L1440,84 L0,84 Z" fill="#f6f7fc" />
      </svg>
    </div>
  )
}

/**
 * 4. Experience (#f6f7fc) → Blog (#0c0d13)
 * Minimal diagonal slope offering a crisp editorial cut.
 */
export function LightToBlogWave() {
  return (
    <div className="relative w-full overflow-hidden leading-none pointer-events-none select-none bg-[#f6f7fc] -mb-px z-10">
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="block w-full h-[28px] sm:h-[42px] lg:h-[54px]"
        aria-hidden="true"
      >
        <polygon points="0,58 1440,6 1440,64 0,64" fill="#0c0d13" />
      </svg>
    </div>
  )
}

/**
 * 5. Blog (#0c0d13) → Contact Footer (#f5f6fc)
 * Clean straight transition anchoring the footer with calm precision.
 */
export function BlogToFooterWave() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-px bg-[#f5f6fc] pointer-events-none select-none z-10"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300/80 to-transparent" />
    </div>
  )
}
