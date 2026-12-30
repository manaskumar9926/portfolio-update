'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { isSanityConfigured } from '@/sanity/env'
import SanitySetupNotice from '@/components/blog/SanitySetupNotice'

const SanityStudioInner = dynamic(() => import('./SanityStudioInner'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-[#06060a] flex items-center justify-center text-sm text-slate-400">
      Loading Sanity Studio…
    </div>
  ),
})

export default function StudioClient() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#06060a] flex items-center justify-center p-6">
        <SanitySetupNotice context="admin" />
      </div>
    )
  }

  return <SanityStudioInner />
}
