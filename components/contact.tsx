'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Check,
  Copy,
} from 'lucide-react'
import { FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import Modal from './ui/Modal'
import ToastBanner, { type ToastState } from './ui/Toast'

const TOAST_DURATION_MS = 3500

const ContactFormModal = dynamic(() => import('./ContactFormModal'), {
  ssr: false,
  loading: () => (
    <div
      role="status"
      aria-live="polite"
      className="space-y-4 py-2 motion-safe:animate-pulse"
    >
      <span className="sr-only">Loading contact form…</span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-[68px] rounded-xl bg-slate-200/70" />
        <div className="h-[68px] rounded-xl bg-slate-200/70" />
      </div>
      <div className="h-[68px] rounded-xl bg-slate-200/70" />
      <div className="h-[118px] rounded-xl bg-slate-200/70" />
      <div className="flex justify-end pt-2">
        <div className="h-11 w-36 rounded-full bg-slate-200/80" />
      </div>
    </div>
  ),
})

const socials = [
  { href: 'https://github.com/manaskumar9926', label: 'GitHub', Icon: Github },
  { href: 'https://www.linkedin.com/in/manas-kumar-6a831b1a0/', label: 'LinkedIn', Icon: Linkedin },
  { href: 'https://x.com/kumarmanas2001', label: 'X (Twitter)', Icon: FaXTwitter },
  { href: 'https://wa.me/919217197294', label: 'WhatsApp', Icon: FaWhatsapp },
  { href: 'mailto:manas@techsunset.com', label: 'Email', Icon: Mail },
]

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [toast, setToast] = useState<ToastState | null>(null)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const toastIdRef = useRef(0)

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
      toastTimerRef.current = null
    }
    setToast(null)
  }, [])

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    toastIdRef.current += 1
    setToast({ id: toastIdRef.current, type, text })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
      toastTimerRef.current = null
    }, TOAST_DURATION_MS)
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('manas@techsunset.com')
      setCopied(true)
      showToast('success', 'Email address copied to clipboard.')
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      showToast('error', 'Could not copy email. Please copy manas@techsunset.com manually.')
    }
  }

  return (
    <footer id="contact" className="relative bg-[#f5f6fc] text-slate-900 overflow-hidden">
      <ToastBanner toast={toast} onDismiss={dismissToast} />

      {/* Main CTA Footer Band */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-8 sm:pt-12 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT: Heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-4 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-800 tracking-wide mb-2.5">
              <span className="inline-block w-1.5 h-3.5 rounded-full bg-indigo-600" />
              <span>Get in Touch</span>
            </div>

            <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-950">
              Let&apos;s Build
              <br />
              Something Great{' '}
              <span className="text-indigo-gradient-light">Together.</span>
            </h2>

            <p className="text-[15px] text-slate-700 mt-3 leading-relaxed">
              Open to full-stack roles, product builds, and technical collaborations.
            </p>
          </motion.div>

          {/* CENTER-LEFT: Dark Contact Button */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-2 flex justify-center"
          >
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#10121a] hover:bg-[#1e2130] text-white text-sm font-semibold shadow-[0_12px_28px_-10px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* CENTER-RIGHT: Contact Details & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="md:col-span-3 flex flex-col items-center md:items-start gap-3"
          >
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <a
                href="mailto:manas@techsunset.com"
                className="inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-900 hover:text-indigo-700 transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-800 shadow-sm shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-900 font-medium break-all sm:break-normal">
                  manas@techsunset.com
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-indigo-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <a
              href="tel:+919217197294"
              className="inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-900 hover:text-indigo-700 transition-colors"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-800 shadow-sm shrink-0">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>+91 92171 97294</span>
            </a>

            <div className="inline-flex items-center gap-2.5 text-[14px] font-medium text-slate-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-800 shadow-sm">
                <MapPin className="w-3.5 h-3.5" />
              </span>
              <span>Noida, India</span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {socials.map((s) => {
                const Icon = s.Icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-slate-800 hover:text-indigo-600 hover:bg-white hover:shadow-sm transition-all"
                  >
                    <Icon className="w-[17px] h-[17px]" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* FAR RIGHT: Translucent 3D Glass Envelope */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="md:col-span-3 flex justify-center md:justify-end"
          >
            <div className="relative w-[220px] sm:w-[250px] aspect-[4/3]">
              <Image
                src="/images/glass-envelope.webp"
                alt="Translucent 3D glass envelope"
                fill
                sizes="250px"
                className="object-contain mix-blend-multiply select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-200/90 bg-[#f5f6fc]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-4 flex items-center justify-center text-[13px] font-medium text-slate-600">
          <p>© {new Date().getFullYear()} Manas Kumar. All rights reserved.</p>
        </div>
      </div>

      {/* Interactive Contact Form Modal (form & validation lazy-loaded on open) */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Let's Talk"
        subtitle="Reach out about a role, project, or collaboration — I'll reply within 24 hours."
        maxWidthClass="max-w-xl"
        theme="light"
      >
        {modalOpen && (
          <ContactFormModal
            onNotify={showToast}
            onSuccess={() => setModalOpen(false)}
          />
        )}
      </Modal>
    </footer>
  )
}
