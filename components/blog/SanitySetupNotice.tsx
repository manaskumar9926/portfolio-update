import React from 'react'
import Link from 'next/link'
import { Settings2, ArrowRight } from 'lucide-react'

interface SanitySetupNoticeProps {
  context: 'admin' | 'blog'
}

export default function SanitySetupNotice({ context }: SanitySetupNoticeProps) {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#12141e] p-8 sm:p-10 text-center">
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
        <Settings2 className="w-6 h-6" />
      </div>

      <h1 className="text-2xl font-bold text-white tracking-tight">
        {context === 'admin' ? 'Connect Sanity Studio' : 'Blog CMS Not Connected Yet'}
      </h1>

      <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
        Add your Sanity project environment variables to <code className="rounded bg-white/10 px-1.5 py-0.5 text-indigo-200">.env.local</code> (and Vercel Project Settings) to enable the{' '}
        {context === 'admin' ? 'embedded writing studio at /admin' : 'live blog powered by Sanity'}.
      </p>

      <div className="mt-6 rounded-2xl border border-white/10 bg-[#0b0d14] p-4 text-left font-mono text-xs text-slate-300 space-y-1.5 overflow-x-auto">
        <p>NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id</p>
        <p>NEXT_PUBLIC_SANITY_DATASET=production</p>
        <p>NEXT_PUBLIC_SANITY_API_VERSION=2025-10-01</p>
        <p>SANITY_API_READ_TOKEN=your_viewer_token</p>
        <p>NEXT_PUBLIC_SITE_URL=https://www.ermanas.in</p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href="https://www.sanity.io/manage"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-200 transition-colors"
        >
          <span>Open Sanity Manage</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
        >
          Back to Portfolio
        </Link>
      </div>
    </div>
  )
}
