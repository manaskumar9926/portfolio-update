'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  PlugZap,
  BookOpenCheck,
  Workflow,
  Layers,
} from 'lucide-react'

const aiServices = [
  {
    title: 'AI Chatbot Development',
    description:
      'Collaborating on conversational UI flows, API-backed chat widgets, and streaming responses inside React and Next.js apps.',
    Icon: Bot,
  },
  {
    title: 'LLM API Integration',
    description:
      'Connecting OpenAI and REST-based LLM endpoints into Node.js/Next.js backends with validation, rate limiting, and error handling.',
    Icon: PlugZap,
  },
  {
    title: 'RAG & Knowledge Assistants',
    description:
      'Scoping and prototyping document search and retrieval-augmented Q&A flows for internal docs, guides, or FAQ sets.',
    Icon: BookOpenCheck,
  },
  {
    title: 'AI Workflow Automation',
    description:
      'Assisting with lightweight backend automations such as summarization, classification, and API orchestration alongside REST services.',
    Icon: Workflow,
  },
  {
    title: 'AI Features in Existing Web Apps',
    description:
      'Adding focused, practical AI-assisted drafting, search, or Q&A features into existing React, Next.js, and MERN applications.',
    Icon: Layers,
  },
]

export default function Services() {
  const handleScrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#f5f6fc] text-slate-900 pt-14 pb-10 sm:pt-16 sm:pb-12 border-b border-slate-200/75"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Intro Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between p-6 sm:p-7 rounded-[22px] bg-[#10121a] text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.55)]"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-indigo-300 mb-3">
                <span className="inline-block w-1.5 h-3 rounded-full bg-indigo-400" />
                <span>Selective Engagements</span>
              </div>
              <h2
                id="services-heading"
                className="text-[26px] sm:text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em]"
              >
                Full Stack &amp;{' '}
                <span className="text-indigo-gradient">AI Integration.</span>
              </h2>
              <p className="mt-3 text-[14px] text-slate-300 leading-[1.6]">
                Open to selective collaborations and prototypes — pairing 4+ years of
                full-stack web engineering with practical LLM API integrations.
              </p>
            </div>

            <button
              type="button"
              onClick={handleScrollToContact}
              className="mt-6 inline-flex items-center justify-center gap-2 self-start px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#0c0d14] text-[13.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10121a]"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>

          {/* 5 AI Service Offering Cards */}
          {aiServices.map((service, idx) => {
            const Icon = service.Icon
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.05 * (idx + 1) }}
                className="rounded-[22px] bg-white/85 backdrop-blur-sm border border-slate-900/[0.07] p-6 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.22)] hover:border-indigo-300/70 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 mb-4">
                  <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
                <h3 className="text-[16.5px] font-bold tracking-[-0.015em] text-slate-950 leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2 text-[13.5px] text-slate-600 leading-[1.6]">
                  {service.description}
                </p>
              </motion.article>
            )
          })}
        </div>

        <p className="mt-4 text-center sm:text-left text-[12.5px] text-slate-500 leading-relaxed">
          Core production expertise: React.js, Next.js, Node.js, Express.js, MongoDB, Redis, Docker &amp; AWS. AI/LLM items are offered selectively as collaborative integrations or prototypes while expanding hands-on depth.
        </p>
      </div>
    </section>
  )
}
