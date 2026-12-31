'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lock, ArrowLeft, ShieldAlert, Loader2 } from 'lucide-react'

interface AnalyticsLoginProps {
  authConfigured: boolean
}

export default function AnalyticsLogin({ authConfigured }: AnalyticsLoginProps) {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting || !password.trim()) return
    setSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/analytics/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      let data: { success?: boolean; message?: string } | null = null
      try {
        data = (await response.json()) as { success?: boolean; message?: string }
      } catch {
        data = null
      }

      if (response.ok && data?.success) {
        router.refresh()
        return
      }

      setError(data?.message || 'Unable to sign in. Please try again.')
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#06060a] text-slate-50 flex items-center justify-center p-5 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full blur-[150px] opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.75), transparent 70%)' }}
      />

      <div className="relative z-10 w-full max-w-md rounded-[24px] border border-white/[0.1] bg-[#0c0d13]/95 backdrop-blur-xl p-7 sm:p-8 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 mb-5">
          {authConfigured ? (
            <Lock className="w-5 h-5" aria-hidden="true" />
          ) : (
            <ShieldAlert className="w-5 h-5" aria-hidden="true" />
          )}
        </div>

        <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-white">
          Portfolio Analytics
        </h1>
        <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
          Private administrator dashboard for <span className="text-slate-200">ermanas.in</span>.
        </p>

        {!authConfigured ? (
          <div className="mt-6 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-[13px] text-amber-100 leading-relaxed space-y-2">
            <p className="font-semibold text-amber-200">
              Admin authentication setup required
            </p>
            <p className="text-amber-100/85">
              For security, no default password is built in. Add these server-only environment
              variables in <code className="font-mono text-xs">.env.local</code> and Vercel:
            </p>
            <ul className="list-disc pl-4 space-y-1 font-mono text-[12px] text-amber-100">
              <li>ANALYTICS_ADMIN_PASSWORD (min 8 chars)</li>
              <li>ANALYTICS_SESSION_SECRET (min 16 chars)</li>
              <li>MONGODB_URI (optional until tracking)</li>
            </ul>
            <p className="text-[12px] text-amber-100/75">
              Restart your dev server (or redeploy) after saving them.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="analytics-password"
                className="block text-[12.5px] font-semibold text-slate-300 mb-1.5"
              >
                Admin Password
              </label>
              <input
                id="analytics-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                className="w-full h-11 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-[13px] text-rose-200"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || password.trim().length === 0}
              className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-full bg-[#6366f1] hover:bg-[#5558e6] disabled:opacity-55 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{submitting ? 'Signing in…' : 'Sign In'}</span>
            </button>
          </form>
        )}

        <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <Link href="/admin" className="hover:text-indigo-300 transition-colors">
            Sanity Studio
          </Link>
        </div>
      </div>
    </div>
  )
}
