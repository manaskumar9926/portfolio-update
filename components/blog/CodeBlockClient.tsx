'use client'

import React, { useState } from 'react'
import { Check, Copy, FileCode2 } from 'lucide-react'

interface CodeBlockClientProps {
  code: string
  language: string
  filename?: string
  highlightedHtml: string
}

export default function CodeBlockClient({
  code,
  language,
  filename,
  highlightedHtml,
}: CodeBlockClientProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="my-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-lg">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <FileCode2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="text-xs font-mono text-slate-300 truncate">
            {filename || language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-white/[0.1] hover:text-white transition-colors shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div
        className="overflow-x-auto text-[13.5px] leading-relaxed [&_pre]:m-0 [&_pre]:bg-transparent [&_pre]:p-4 sm:[&_pre]:p-5 [&_code]:font-mono"
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />
    </div>
  )
}
