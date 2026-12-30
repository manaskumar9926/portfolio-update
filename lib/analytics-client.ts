'use client'

import type { AnalyticsEventName } from './analytics-schema'

const SESSION_KEY = 'mk_anon_session_v1'

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

function getAnonymousSessionId(): string | null {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY)
    if (existing && /^[a-zA-Z0-9-]{8,64}$/.test(existing)) {
      return existing
    }
    const created = generateSessionId()
    window.sessionStorage.setItem(SESSION_KEY, created)
    return created
  } catch {
    return null
  }
}

/**
 * Lightweight, privacy-first event sender.
 * Never transmits personal details, emails, IP addresses, or form contents.
 */
export function trackEvent(
  event: AnalyticsEventName,
  options?: { path?: string; label?: string }
): void {
  if (typeof window === 'undefined') return
  const pathname = options?.path ?? window.location.pathname
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return

  const sessionId = getAnonymousSessionId()
  if (!sessionId) return

  let utmSource = ''
  try {
    utmSource = new URLSearchParams(window.location.search).get('utm_source') || ''
  } catch {
    utmSource = ''
  }

  const payload = JSON.stringify({
    event,
    path: pathname,
    sessionId,
    referrer: document.referrer || undefined,
    utmSource: utmSource || undefined,
    label: options?.label?.slice(0, 120) || undefined,
  })

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' })
      if (navigator.sendBeacon('/api/analytics/track', blob)) return
    }
    void fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    })
  } catch {
    // Analytics must never interrupt user interactions
  }
}
