'use client'

import React from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ToastState {
  id: number
  type: 'success' | 'error'
  text: string
}

interface ToastBannerProps {
  toast: ToastState | null
  onDismiss: () => void
}

/**
 * Lightweight, zero-dependency accessible toast replacing `antd` `message`.
 * Sits above Modal (`z-[100]`) and respects `prefers-reduced-motion`.
 */
export default function ToastBanner({ toast, onDismiss }: ToastBannerProps) {
  if (!toast) return null

  const isSuccess = toast.type === 'success'

  return (
    <div
      key={toast.id}
      role={isSuccess ? 'status' : 'alert'}
      aria-live={isSuccess ? 'polite' : 'assertive'}
      aria-atomic="true"
      className={cn(
        'fixed top-5 left-1/2 -translate-x-1/2 z-[120] w-[calc(100%-2rem)] max-w-md',
        'flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium shadow-[0_18px_40px_-14px_rgba(15,23,42,0.5)] backdrop-blur-xl',
        'transition-opacity duration-200 motion-reduce:transition-none',
        isSuccess
          ? 'bg-[#0e1018]/95 border-emerald-400/35 text-emerald-100'
          : 'bg-[#0e1018]/95 border-rose-400/35 text-rose-100'
      )}
    >
      {isSuccess ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
      ) : (
        <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
      )}
      <span className="flex-1 leading-snug">{toast.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
