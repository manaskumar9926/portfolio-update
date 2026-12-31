'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { MKLogo } from './BrandIcons'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#blog', id: 'blog', label: 'Blog' },
  { href: '#contact', id: 'contact', label: 'Contact' },
] as const

type SectionId = (typeof NAV_LINKS)[number]['id']

const SCROLL_OFFSET_THRESHOLD = 32
const HEADER_SCROLL_OFFSET = 72
const SCROLL_IDLE_MS = 180
const ARRIVAL_TOLERANCE_PX = 4
const SPRING_PILL = { type: 'spring' as const, stiffness: 420, damping: 36, mass: 0.8 }
const SCROLL_INTERRUPTING_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
])

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return []
  const selector = [
    'a[href]',
    'button:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',')
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null && !el.hasAttribute('disabled')
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const isAdminRoute = Boolean(pathname?.startsWith('/admin'))
  const isBlogRoute = Boolean(pathname?.startsWith('/blog'))

  const [activeSection, setActiveSection] = useState<SectionId>(isBlogRoute ? 'blog' : 'home')
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const prefersReducedMotion = Boolean(useReducedMotion())
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLElement>(null)
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null)

  // Focus restoration tracking (Strict Mode safe)
  const prevMenuOpenRef = useRef(false)
  const shouldRestoreFocusRef = useRef(true)
  const focusRafRef = useRef<number | null>(null)
  const pendingScrollTargetRef = useRef<SectionId | null>(null)
  const pendingScrollRafRef = useRef<number | null>(null)

  // Smooth-scroll tracking refs (no fixed timeout cutoff)
  const manualTargetRef = useRef<SectionId | null>(null)
  const manualTargetTopRef = useRef<number | null>(null)
  const scrollIdleTimerRef = useRef<number | null>(null)
  const scrollRafRef = useRef<number | null>(null)

  const clearScrollIdleTimer = useCallback(() => {
    if (scrollIdleTimerRef.current !== null) {
      window.clearTimeout(scrollIdleTimerRef.current)
      scrollIdleTimerRef.current = null
    }
  }, [])

  const clearManualScrollLock = useCallback(() => {
    manualTargetRef.current = null
    manualTargetTopRef.current = null
    clearScrollIdleTimer()
  }, [clearScrollIdleTimer])

  const scheduleIdleRelease = useCallback(
    (resolveNow: () => void) => {
      clearScrollIdleTimer()
      scrollIdleTimerRef.current = window.setTimeout(() => {
        scrollIdleTimerRef.current = null
        if (manualTargetRef.current !== null) {
          clearManualScrollLock()
          resolveNow()
        }
      }, SCROLL_IDLE_MS)
    },
    [clearScrollIdleTimer, clearManualScrollLock]
  )

  // Consistent viewport activation zone (works reliably across tall and short sections)
  const resolveActiveSection = useCallback(() => {
    if (isAdminRoute || isBlogRoute || manualTargetRef.current !== null) {
      return
    }

    const scrollY = window.scrollY
    const viewportHeight = window.innerHeight
    const maxScroll = document.documentElement.scrollHeight

    let nextSection: SectionId = 'home'

    if (scrollY < 48) {
      nextSection = 'home'
    } else if (viewportHeight + scrollY >= maxScroll - 24) {
      nextSection = 'contact'
    } else {
      const activationY = Math.max(HEADER_SCROLL_OFFSET + 48, viewportHeight * 0.3)
      let fallbackSection: SectionId = 'home'
      let matched = false

      for (let i = 0; i < NAV_LINKS.length; i++) {
        const { id } = NAV_LINKS[i]
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()

        if (rect.top <= activationY) {
          fallbackSection = id
          if (rect.bottom > activationY) {
            nextSection = id
            matched = true
            break
          }
        }
      }

      if (!matched) {
        nextSection = fallbackSection
      }
    }

    setActiveSection((prev) => (prev === nextSection ? prev : nextSection))
  }, [isAdminRoute, isBlogRoute])

  const closeMenu = useCallback((restoreFocus = true) => {
    shouldRestoreFocusRef.current = restoreFocus
    setIsMenuOpen(false)
  }, [])

  // Coordinated scroll state, manual scroll tracking & IntersectionObserver
  useEffect(() => {
    const updateScrolledState = () => {
      const nextScrolled = window.scrollY > SCROLL_OFFSET_THRESHOLD
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled))
    }

    const onScroll = () => {
      if (scrollRafRef.current !== null) return
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null
        updateScrolledState()

        if (manualTargetRef.current !== null) {
          const targetTop = manualTargetTopRef.current
          if (
            targetTop !== null &&
            Math.abs(window.scrollY - targetTop) <= ARRIVAL_TOLERANCE_PX
          ) {
            clearManualScrollLock()
            resolveActiveSection()
          } else {
            // Keep extending while scroll is still actively moving
            scheduleIdleRelease(resolveActiveSection)
          }
          return
        }

        resolveActiveSection()
      })
    }

    const onResize = () => {
      updateScrolledState()
      resolveActiveSection()
    }

    const onUserInterrupt = () => {
      if (manualTargetRef.current !== null) {
        clearManualScrollLock()
      }
    }

    const onKeyInterrupt = (e: KeyboardEvent) => {
      if (manualTargetRef.current !== null && SCROLL_INTERRUPTING_KEYS.has(e.key)) {
        clearManualScrollLock()
      }
    }

    const onScrollEnd = () => {
      if (manualTargetRef.current !== null) {
        clearManualScrollLock()
        resolveActiveSection()
      }
    }

    const observer = new IntersectionObserver(
      () => {
        if (manualTargetRef.current === null) {
          resolveActiveSection()
        }
      },
      {
        rootMargin: '-24% 0px -60% 0px',
        threshold: 0,
      }
    )

    const observedElements: Element[] = []
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observedElements.push(el)
      }
    })

    updateScrolledState()
    resolveActiveSection()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('wheel', onUserInterrupt, { passive: true })
    window.addEventListener('touchstart', onUserInterrupt, { passive: true })
    window.addEventListener('keydown', onKeyInterrupt, { passive: true })
    const supportsScrollEnd = 'onscrollend' in window
    if (supportsScrollEnd) {
      window.addEventListener('scrollend', onScrollEnd, { passive: true })
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('wheel', onUserInterrupt)
      window.removeEventListener('touchstart', onUserInterrupt)
      window.removeEventListener('keydown', onKeyInterrupt)
      if (supportsScrollEnd) {
        window.removeEventListener('scrollend', onScrollEnd)
      }
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current)
        scrollRafRef.current = null
      }
      if (pendingScrollRafRef.current !== null) {
        window.cancelAnimationFrame(pendingScrollRafRef.current)
        pendingScrollRafRef.current = null
      }
      clearManualScrollLock()
      observedElements.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [resolveActiveSection, clearManualScrollLock, scheduleIdleRelease])

  // Body scroll locking while mobile menu is open with full restoration on close/unmount
  useEffect(() => {
    if (!isMenuOpen) return

    const html = document.documentElement
    const body = document.body
    const previousHtmlOverflow = html.style.overflow
    const previousHtmlOverscroll = html.style.overscrollBehavior
    const previousBodyOverflow = body.style.overflow
    const previousBodyPaddingRight = body.style.paddingRight

    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth)
    html.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      html.style.overflow = previousHtmlOverflow
      html.style.overscrollBehavior = previousHtmlOverscroll
      body.style.overflow = previousBodyOverflow
      body.style.paddingRight = previousBodyPaddingRight
    }
  }, [isMenuOpen])

  // Focus handoff on open/close (Strict Mode safe, never causes unwanted scrolling)
  useEffect(() => {
    const wasOpen = prevMenuOpenRef.current
    prevMenuOpenRef.current = isMenuOpen

    if (focusRafRef.current !== null) {
      window.cancelAnimationFrame(focusRafRef.current)
      focusRafRef.current = null
    }

    if (isMenuOpen && !wasOpen) {
      focusRafRef.current = window.requestAnimationFrame(() => {
        focusRafRef.current = null
        firstMobileLinkRef.current?.focus({ preventScroll: true })
      })
    } else if (!isMenuOpen && wasOpen) {
      const pendingTarget = pendingScrollTargetRef.current
      pendingScrollTargetRef.current = null

      if (shouldRestoreFocusRef.current) {
        focusRafRef.current = window.requestAnimationFrame(() => {
          focusRafRef.current = null
          menuButtonRef.current?.focus({ preventScroll: true })
        })
      }

      if (pendingTarget) {
        if (pendingScrollRafRef.current !== null) {
          window.cancelAnimationFrame(pendingScrollRafRef.current)
        }
        // Run after scroll-lock styles have been completely restored
        pendingScrollRafRef.current = window.requestAnimationFrame(() => {
          pendingScrollRafRef.current = null
          const el = document.getElementById(pendingTarget)
          if (!el) return

          const offset = pendingTarget === 'home' ? 0 : HEADER_SCROLL_OFFSET
          const maxScrollTop = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          )
          const rawTop = el.getBoundingClientRect().top + window.scrollY - offset
          const clampedTop = Math.min(Math.max(0, rawTop), maxScrollTop)

          manualTargetRef.current = pendingTarget
          manualTargetTopRef.current = clampedTop

          window.scrollTo({
            top: clampedTop,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          })

          // Schedule idle fallback in case target is already reached or scrollend is unsupported
          scheduleIdleRelease(resolveActiveSection)
        })
      }

      shouldRestoreFocusRef.current = true
    }

    return () => {
      if (focusRafRef.current !== null) {
        window.cancelAnimationFrame(focusRafRef.current)
        focusRafRef.current = null
      }
    }
  }, [isMenuOpen, prefersReducedMotion, scheduleIdleRelease, resolveActiveSection])

  // Keyboard focus trap (Tab / Shift+Tab), Escape close, and desktop resize cleanup
  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeMenu(true)
        return
      }

      if (e.key === 'Tab') {
        const toggleButton = menuButtonRef.current
        const menuItems = getFocusableElements(mobileMenuRef.current)
        const trapElements = toggleButton ? [toggleButton, ...menuItems] : menuItems

        if (trapElements.length === 0) return

        const first = trapElements[0]
        const last = trapElements[trapElements.length - 1]
        const active = document.activeElement as HTMLElement | null

        if (e.shiftKey) {
          if (!active || active === first || !trapElements.includes(active)) {
            e.preventDefault()
            last.focus({ preventScroll: true })
          }
        } else {
          if (!active || active === last || !trapElements.includes(active)) {
            e.preventDefault()
            first.focus({ preventScroll: true })
          }
        }
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen, closeMenu])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    sectionId: SectionId,
    fromMobileMenu = false
  ) => {
    e.preventDefault()

    // Navigate cleanly between /blog subpages and homepage sections
    if (isBlogRoute) {
      if (fromMobileMenu) closeMenu(true)
      if (sectionId === 'blog') {
        router.push('/blog')
      } else {
        router.push(sectionId === 'home' ? '/' : `/${href}`)
      }
      return
    }

    const target = document.getElementById(sectionId)
    if (!target) {
      if (fromMobileMenu) closeMenu(true)
      return
    }

    clearManualScrollLock()
    setActiveSection((prev) => (prev === sectionId ? prev : sectionId))

    if (window.history.replaceState) {
      window.history.replaceState(null, '', href)
    }

    if (fromMobileMenu) {
      // Defer scroll until after body scroll lock cleanup commits
      manualTargetRef.current = sectionId
      pendingScrollTargetRef.current = sectionId
      closeMenu(true)
      return
    }

    const offset = sectionId === 'home' ? 0 : HEADER_SCROLL_OFFSET
    const maxScrollTop = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    )
    const rawTop = target.getBoundingClientRect().top + window.scrollY - offset
    const clampedTop = Math.min(Math.max(0, rawTop), maxScrollTop)

    manualTargetRef.current = sectionId
    manualTargetTopRef.current = clampedTop

    window.scrollTo({
      top: clampedTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })

    scheduleIdleRelease(resolveActiveSection)
  }

  const effectiveActiveSection: SectionId = isBlogRoute ? 'blog' : activeSection

  if (isAdminRoute) {
    return null
  }

  const pillTransition = prefersReducedMotion ? { duration: 0 } : SPRING_PILL

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 pointer-events-none',
          'transition-[padding] duration-500 ease-apple motion-reduce:transition-none',
          scrolled ? 'pt-3 px-3 sm:px-6' : 'pt-4 sm:pt-5 px-4 sm:px-8 lg:px-10'
        )}
      >
        <div
          className={cn(
            'pointer-events-auto relative z-10 mx-auto flex items-center justify-between gap-4 rounded-full',
            'transition-[max-width,height,padding,background-color,border-color,box-shadow] duration-500 ease-apple motion-reduce:transition-none',
            scrolled
              ? 'nav-glass-bar max-w-[1040px] h-[54px] pl-4 pr-2 sm:pl-5 sm:pr-2'
              : 'max-w-[1320px] h-[56px] px-0 bg-transparent border border-transparent shadow-none'
          )}
        >
          {/* Left: MK Monogram & Wordmark */}
          <Link
            href="#home"
            onClick={(e) => handleNavClick(e, '#home', 'home')}
            aria-label="Manas Kumar — Back to top"
            className={cn(
              'group inline-flex items-center gap-2.5 shrink-0 rounded-full py-1 px-1.5',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0d14]'
            )}
          >
            <MKLogo
              variant="dark"
              decorative
              className="w-[32px] h-[32px] shrink-0 transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span className="text-[14px] font-semibold tracking-[-0.015em] text-white/90 group-hover:text-white transition-colors duration-200 motion-reduce:transition-none whitespace-nowrap">
              Manas Kumar
            </span>
          </Link>

          {/* Center: Floating Translucent Glass Pill */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              'hidden md:flex items-center rounded-full p-1',
              'transition-[background-color,border-color,box-shadow] duration-500 ease-apple motion-reduce:transition-none',
              scrolled
                ? 'bg-white/[0.04] border border-white/[0.07]'
                : 'nav-glass-pill'
            )}
          >
            {NAV_LINKS.map((link) => {
              const isActive = effectiveActiveSection === link.id
              return (
                <Link
                  key={link.href}
                  href={isBlogRoute ? (link.id === 'blog' ? '/blog' : link.id === 'home' ? '/' : `/${link.href}`) : link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative isolate px-3.5 lg:px-4 py-[6px] rounded-full text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap',
                    'transition-colors duration-200 motion-reduce:transition-none',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80',
                    isActive
                      ? 'text-white'
                      : 'text-slate-300/75 hover:text-white/95'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="apple-nav-active-pill"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="nav-active-pill absolute inset-0 z-0 rounded-full pointer-events-none"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right: Minimal "Let's Talk" CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact', 'contact')}
              className={cn(
                'group inline-flex items-center gap-1.5 rounded-full px-4 h-[38px] text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap',
                'transition-all duration-300 ease-apple motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0d14]',
                scrolled
                  ? 'bg-white text-[#0b0c12] hover:bg-slate-100'
                  : 'border border-white/[0.16] bg-white/[0.06] text-white backdrop-blur-md hover:bg-white/[0.12] hover:border-white/[0.28]'
              )}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] motion-reduce:transition-none" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => (isMenuOpen ? closeMenu(true) : setIsMenuOpen(true))}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            className={cn(
              'md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0',
              'border border-white/[0.14] bg-[#0e0f16]/70 backdrop-blur-xl text-white',
              'hover:bg-white/[0.12] active:scale-[0.96] motion-reduce:active:scale-100',
              'transition-all duration-200 motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0d14]'
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMenuOpen ? (
                <motion.span
                  key="close"
                  initial={prefersReducedMotion ? false : { opacity: 0, rotate: -45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.85 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className="inline-flex"
                >
                  <X className="w-[18px] h-[18px]" strokeWidth={1.8} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={prefersReducedMotion ? false : { opacity: 0, rotate: 45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.85 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className="inline-flex"
                >
                  <Menu className="w-[18px] h-[18px]" strokeWidth={1.8} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Floating Glass Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              ref={mobileMenuRef}
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
              className={cn(
                'pointer-events-auto relative z-10 md:hidden mx-auto mt-2.5 max-w-[440px] max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain rounded-[24px] p-2.5',
                'nav-glass-bar bg-[#0b0c13]/92 border-white/[0.12]'
              )}
            >
              <ul className="flex flex-col gap-0.5">
                {NAV_LINKS.map((link, index) => {
                  const isActive = effectiveActiveSection === link.id
                  return (
                    <motion.li
                      key={link.href}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.2, delay: 0.03 * index, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      <Link
                        ref={index === 0 ? firstMobileLinkRef : undefined}
                        href={isBlogRoute ? (link.id === 'blog' ? '/blog' : link.id === 'home' ? '/' : `/${link.href}`) : link.href}
                        onClick={(e) => handleNavClick(e, link.href, link.id, true)}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn(
                          'flex items-center justify-between min-h-[48px] px-4 rounded-2xl text-[15px] font-medium tracking-[-0.01em]',
                          'transition-colors duration-150 motion-reduce:transition-none',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80',
                          isActive
                            ? 'bg-white/[0.12] text-white'
                            : 'text-slate-300/85 hover:bg-white/[0.06] hover:text-white'
                        )}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-white/90"
                          />
                        )}
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-2 pt-2 border-t border-white/[0.08]">
                <Link
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact', 'contact', true)}
                  className={cn(
                    'flex items-center justify-center gap-2 min-h-[48px] w-full rounded-2xl bg-white text-[#0b0c12] hover:bg-slate-100',
                    'active:scale-[0.99] motion-reduce:active:scale-100',
                    'text-[15px] font-semibold tracking-[-0.01em] transition-all duration-150 motion-reduce:transition-none',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0b0c12]/70'
                  )}
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Dimmed Backdrop (sits below z-50 header & drawer; closes menu on outside click) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => closeMenu(true)}
            aria-hidden="true"
            className="fixed inset-0 z-40 md:hidden bg-black/40 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>
    </>
  )
}
