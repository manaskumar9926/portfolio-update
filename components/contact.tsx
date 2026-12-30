'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { message } from 'antd'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  Heart,
  Check,
  Copy,
} from 'lucide-react'
import { FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { contactFormSchema, type ContactFormData } from '@/lib/contact-schema'
import { trackEvent } from '@/lib/analytics-client'
import Modal from './ui/Modal'
import '@ant-design/v5-patch-for-react-19'

const socials = [
  { href: 'https://github.com/manaskumar9926', label: 'GitHub', Icon: Github },
  { href: 'https://www.linkedin.com/in/manas-kumar-6a831b1a0/', label: 'LinkedIn', Icon: Linkedin },
  { href: 'https://x.com/kumarmanas2001', label: 'X (Twitter)', Icon: FaXTwitter },
  { href: 'https://wa.me/919217197294', label: 'WhatsApp', Icon: FaWhatsapp },
  { href: 'mailto:manas@techsunset.com', label: 'Email', Icon: Mail },
]

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const submittingRef = useRef(false)
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullname: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('manas@techsunset.com')
      setCopied(true)
      message.success('Email address copied to clipboard.')
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      message.error('Could not copy email. Please copy manas@techsunset.com manually.')
    }
  }

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.fullname,
          email: data.email,
          subject: data.subject,
          message: data.message,
          website: data.website || '',
        }),
      })

      let result: { success?: boolean; message?: string } | null = null
      try {
        result = (await response.json()) as { success?: boolean; message?: string }
      } catch {
        result = null
      }

      if (response.ok && result?.success) {
        trackEvent('contact_submit')
        message.success("Message sent! I'll get back to you within 24 hours.")
        reset()
        setModalOpen(false)
      } else {
        message.error(
          result?.message ||
            (response.status >= 500
              ? 'Server error while sending your message. Please try again shortly.'
              : 'Something went wrong. Please check your details and try again.')
        )
      }
    } catch {
      message.error('Submission failed. Please check your connection and try again.')
    } finally {
      submittingRef.current = false
      setLoading(false)
    }
  }

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    if (submittingRef.current || isSubmitting || loading) {
      event.preventDefault()
      return
    }
    submittingRef.current = true
    let validSubmit = false
    try {
      await handleSubmit(async (data) => {
        validSubmit = true
        await onSubmit(data)
      })(event)
    } finally {
      if (!validSubmit) {
        submittingRef.current = false
      }
    }
  }

  return (
    <footer id="contact" className="relative bg-[#f5f6fc] text-slate-900 overflow-hidden">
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
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] font-medium text-slate-600">
          <p>© {new Date().getFullYear()} Manas Kumar. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" /> using Next.js &amp; Framer Motion
          </p>
        </div>
      </div>

      {/* Interactive Contact Form Modal (wired to /api/contact) */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Let's Talk"
        subtitle="Reach out about a role, project, or collaboration — I'll reply within 24 hours."
        maxWidthClass="max-w-xl"
        theme="light"
      >
        <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
          {/* Honeypot field to deter automated spam submissions */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('website')}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-fullname" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                Your Name
              </label>
              <Input
                id="contact-fullname"
                type="text"
                autoComplete="name"
                placeholder="John Doe"
                aria-invalid={Boolean(errors.fullname)}
                aria-describedby={errors.fullname ? 'contact-fullname-error' : undefined}
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-11 rounded-xl focus-visible:ring-indigo-500"
                {...register('fullname')}
              />
              {errors.fullname && (
                <p id="contact-fullname-error" role="alert" className="text-[12px] text-rose-600 mt-1">
                  {errors.fullname.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <Input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-11 rounded-xl focus-visible:ring-indigo-500"
                {...register('email')}
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="text-[12px] text-rose-600 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
              Subject
            </label>
            <Input
              id="contact-subject"
              type="text"
              placeholder="Project inquiry / Hiring opportunity"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-11 rounded-xl focus-visible:ring-indigo-500"
              {...register('subject')}
            />
            {errors.subject && (
              <p id="contact-subject-error" role="alert" className="text-[12px] text-rose-600 mt-1">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-[13px] font-semibold text-slate-700 mb-1.5">
              Message
            </label>
            <Textarea
              id="contact-message"
              rows={4}
              placeholder="Tell me about your project, timeline, or idea..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl focus-visible:ring-indigo-500 resize-none"
              {...register('message')}
            />
            {errors.message && (
              <p id="contact-message-error" role="alert" className="text-[12px] text-rose-600 mt-1">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Usually responds within 24h
            </span>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10121a] hover:bg-[#1e2130] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Sending...' : 'Send Message'}</span>
            </button>
          </div>
        </form>
      </Modal>
    </footer>
  )
}
