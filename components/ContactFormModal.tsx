'use client'

import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { contactFormSchema, type ContactFormData } from '@/lib/contact-schema'
import { trackEvent } from '@/lib/analytics-client'

interface ContactFormModalProps {
  onNotify: (type: 'success' | 'error', text: string) => void
  onSuccess: () => void
}

export default function ContactFormModal({
  onNotify,
  onSuccess,
}: ContactFormModalProps) {
  const [loading, setLoading] = useState(false)
  const submittingRef = useRef(false)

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
        onNotify('success', "Message sent! I'll get back to you within 24 hours.")
        reset()
        onSuccess()
      } else {
        onNotify(
          'error',
          result?.message ||
            (response.status >= 500
              ? 'Server error while sending your message. Please try again shortly.'
              : 'Something went wrong. Please check your details and try again.')
        )
      }
    } catch {
      onNotify('error', 'Submission failed. Please check your connection and try again.')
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
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{loading ? 'Sending...' : 'Send Message'}</span>
        </button>
      </div>
    </form>
  )
}
