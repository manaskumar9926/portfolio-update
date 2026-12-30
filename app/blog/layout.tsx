import React from 'react'
import { SanityLive } from '@/sanity/lib/live'

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0c0d13] text-slate-50">
      {children}
      {SanityLive ? <SanityLive /> : null}
    </div>
  )
}
