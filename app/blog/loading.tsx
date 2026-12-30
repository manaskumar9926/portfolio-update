import React from 'react'

export default function BlogLoading() {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-24">
      <div className="h-4 w-28 rounded-full bg-white/10 animate-pulse mb-4" />
      <div className="h-12 w-72 sm:w-96 rounded-2xl bg-white/10 animate-pulse mb-4" />
      <div className="h-5 w-full max-w-xl rounded-xl bg-white/[0.06] animate-pulse mb-12" />

      <div className="h-80 w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] animate-pulse mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-96 rounded-2xl border border-white/[0.08] bg-white/[0.04] animate-pulse"
          />
        ))}
      </div>
    </div>
  )
}
