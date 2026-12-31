'use client'

import React, { useState } from 'react'
import { Check, Link2, Linkedin } from 'lucide-react'
import { FaXTwitter } from 'react-icons/fa6'

interface ShareButtonsProps {
  title: string
  url: string
}

export default function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Share article">
      <span className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400 mr-1">
        Share
      </span>

      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white transition-colors"
      >
        <FaXTwitter className="w-3.5 h-3.5" />
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white transition-colors"
      >
        <Linkedin className="w-3.5 h-3.5" />
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy article link"
        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-white/10 bg-white/[0.04] text-xs font-medium text-slate-300 hover:bg-white/[0.1] hover:text-white transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" />
            <span>Copy link</span>
          </>
        )}
      </button>
    </div>
  )
}
