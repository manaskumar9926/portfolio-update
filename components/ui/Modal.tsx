'use client'

import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  subtitle?: string
  children: React.ReactNode
  maxWidthClass?: string
  theme?: 'dark' | 'light'
}

export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-3xl',
  theme = 'dark',
}: ModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerElementRef = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    triggerElementRef.current = document.activeElement as HTMLElement | null

    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow
    const prevBodyPaddingRight = body.style.paddingRight
    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth)

    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    const getFocusableElements = (): HTMLElement[] => {
      const container = panelRef.current
      if (!container) return []
      const selector = [
        'a[href]',
        'button:not([disabled])',
        'textarea:not([disabled])',
        'input:not([disabled]):not([type="hidden"])',
        'select:not([disabled])',
        '[tabindex]:not([tabindex="-1"])',
      ].join(',')
      return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden'
      )
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }

      if (e.key === 'Tab') {
        const focusable = getFocusableElements()
        if (focusable.length === 0) {
          e.preventDefault()
          return
        }
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement as HTMLElement | null

        if (e.shiftKey) {
          if (!active || active === first || !panelRef.current?.contains(active)) {
            e.preventDefault()
            last.focus({ preventScroll: true })
          }
        } else if (!active || active === last || !panelRef.current?.contains(active)) {
          e.preventDefault()
          first.focus({ preventScroll: true })
        }
      }
    }

    window.addEventListener('keydown', handleKey)
    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true })
    })

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('keydown', handleKey)
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      body.style.paddingRight = prevBodyPaddingRight
      triggerElementRef.current?.focus({ preventScroll: true })
      triggerElementRef.current = null
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Modal dialog'}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07080d]/70 backdrop-blur-md"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
            }
            className={cn(
              'relative z-10 w-full max-h-[88dvh] overflow-y-auto overscroll-contain rounded-[24px] sm:rounded-[28px] border shadow-[0_32px_80px_-24px_rgba(15,23,42,0.38)]',
              maxWidthClass,
              theme === 'dark'
                ? 'bg-[#0e1018] border-white/10 text-slate-100'
                : 'bg-[#fafbfe] border-slate-900/[0.08] text-slate-900'
            )}
          >
            {/* Header */}
            {(title || subtitle) && (
              <div
                className={cn(
                  'sticky top-0 z-20 flex items-start justify-between gap-4 px-5 sm:px-8 py-5 border-b backdrop-blur-xl',
                  theme === 'dark'
                    ? 'bg-[#0e1018]/90 border-white/10'
                    : 'bg-[#fafbfe]/90 border-slate-900/[0.07]'
                )}
              >
                <div className="min-w-0">
                  {title && (
                    <h3
                      className={cn(
                        'text-lg sm:text-[22px] font-semibold tracking-[-0.025em] leading-tight',
                        theme === 'dark' ? 'text-white' : 'text-slate-950'
                      )}
                    >
                      {title}
                    </h3>
                  )}
                  {subtitle && (
                    <p
                      className={cn(
                        'text-[13px] sm:text-sm mt-1',
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      )}
                    >
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
                    theme === 'dark'
                      ? 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white focus-visible:ring-offset-[#0e1018]'
                      : 'border-slate-900/10 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-950 focus-visible:ring-offset-[#fafbfe]'
                  )}
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            )}

            {!title && !subtitle && (
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className={cn(
                  'absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
                  theme === 'dark'
                    ? 'border-white/15 bg-black/50 text-slate-200 hover:bg-white/15 focus-visible:ring-offset-[#0e1018]'
                    : 'border-slate-900/10 bg-white/90 text-slate-700 hover:bg-slate-100 focus-visible:ring-offset-[#fafbfe]'
                )}
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            )}

            <div className="p-5 sm:p-8">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
