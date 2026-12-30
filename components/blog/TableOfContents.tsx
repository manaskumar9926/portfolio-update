'use client'

import React, { useEffect, useState } from 'react'
import type { TocHeading } from '@/sanity/lib/types'
import { cn } from '@/lib/utils'

interface TableOfContentsProps {
  headings: TocHeading[]
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '')

  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
    )

    const elements: Element[] = []
    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        elements.push(el)
      }
    })

    return () => {
      elements.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav aria-label="Table of contents" className="text-sm">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3">
        On this page
      </p>
      <ul className="space-y-1 border-l border-white/10">
        {headings.map((heading) => {
          const isActive = activeId === heading.id
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById(heading.id)
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 96
                    window.scrollTo({ top, behavior: 'smooth' })
                    setActiveId(heading.id)
                  }
                }}
                className={cn(
                  'block py-1.5 pr-2 -ml-px border-l-2 transition-colors leading-snug',
                  heading.level === 3 ? 'pl-6 text-[12.5px]' : heading.level === 2 ? 'pl-4 text-[13px]' : 'pl-3 text-[13px] font-medium',
                  isActive
                    ? 'border-indigo-400 text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-white/25'
                )}
              >
                {heading.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
