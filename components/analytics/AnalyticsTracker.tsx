'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { trackEvent } from '@/lib/analytics-client'

/**
 * Lightweight global tracker for page views, blog article views, and
 * recruiter engagement clicks (resume download, email, LinkedIn, GitHub).
 * Completely skips `/admin` routes and never collects personal info.
 */
function isAdminPath(path: string): boolean {
  return path === '/admin' || path.startsWith('/admin/')
}

export default function AnalyticsTracker() {
  const pathname = usePathname()
  const lastTrackedPathRef = useRef<string | null>(null)

  useEffect(() => {
    if (!pathname || isAdminPath(pathname)) return
    if (lastTrackedPathRef.current === pathname) return
    lastTrackedPathRef.current = pathname

    trackEvent('page_view', { path: pathname })

    if (
      pathname.startsWith('/blog/') &&
      !pathname.startsWith('/blog/category/') &&
      pathname !== '/blog'
    ) {
      const slug = pathname.slice('/blog/'.length).split('/')[0]
      if (slug) {
        trackEvent('blog_view', { path: pathname, label: slug })
      }
    }
  }, [pathname])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const currentPath = window.location.pathname
      if (isAdminPath(currentPath)) return

      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute('href') || ''
      const lower = href.toLowerCase()

      if (lower.includes('manas_resume.pdf') || (anchor.hasAttribute('download') && lower.endsWith('.pdf'))) {
        trackEvent('resume_download', { path: currentPath })
      } else if (lower.startsWith('mailto:')) {
        // Never send the email address itself
        trackEvent('email_click', { path: currentPath })
      } else if (lower.includes('linkedin.com')) {
        trackEvent('linkedin_click', { path: currentPath })
      } else if (lower.includes('github.com')) {
        trackEvent('github_click', { path: currentPath })
      }
    }

    document.addEventListener('click', handleClick, { passive: true })
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
