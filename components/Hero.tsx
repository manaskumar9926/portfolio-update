'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Play, Download, ArrowRight, MapPin, Briefcase, GraduationCap, Code2 } from 'lucide-react'
import { HeroToLightWave } from './WaveDivider'
import Modal from './ui/Modal'
import { DEFAULT_AVAILABILITY, type AvailabilityStatus } from '@/lib/availability'

export default function Hero({
  availability = DEFAULT_AVAILABILITY,
}: {
  availability?: AvailabilityStatus
}) {
  const [introOpen, setIntroOpen] = useState(false)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative bg-[#050508] text-white overflow-hidden"
    >
      {/* Full-bleed 3D Hero Sculpture Artwork */}
      <div className="relative min-h-[680px] sm:min-h-[760px] lg:min-h-[820px] flex flex-col justify-center">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <Image
            src="/images/hero-sculpture.webp"
            alt="Abstract 3D metallic infinity sculpture floating over dark volcanic rock"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[72%_48%] sm:object-[68%_45%] opacity-95"
          />
          {/* Left dark readability gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(5,5,8,0.94) 0%, rgba(5,5,8,0.78) 38%, rgba(5,5,8,0.18) 70%, rgba(5,5,8,0.28) 100%)',
            }}
          />
          {/* Top header subtle vignette */}
          <div
            className="absolute inset-x-0 top-0 h-32"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,5,8,0.72) 0%, transparent 100%)',
            }}
          />
          {/* Bottom blend */}
          <div
            className="absolute inset-x-0 bottom-0 h-28"
            style={{
              background:
                'linear-gradient(0deg, rgba(5,5,8,0.6) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-28 sm:pt-32 sm:pb-36 lg:pt-36 lg:pb-44">
          <div className="max-w-[650px]">
            {/* Live Availability Status Badge (Managed in Sanity /admin) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md text-[13px] font-medium text-slate-100 mb-6"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                {availability.isAvailable && (
                  <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    availability.isAvailable ? 'bg-emerald-400' : 'bg-slate-400'
                  }`}
                />
              </span>
              <span>{availability.statusLabel}</span>
              {availability.isAvailable && availability.noticePeriod && (
                <>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span className="text-slate-300 font-normal">
                    {availability.noticePeriod}
                  </span>
                </>
              )}
            </motion.div>

            {/* Primary Display Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-[48px] sm:text-[64px] lg:text-[78px] font-extrabold leading-[1.03] tracking-[-0.035em] mb-4"
            >
              <span className="text-white">Manas </span>
              <span className="text-silver-gradient">Kumar</span>
            </motion.h1>

            {/* Sub-headline — explicit role for SEO & recruiter clarity */}
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.15] tracking-[-0.025em] text-white/95 mb-5"
            >
              <span className="text-indigo-gradient">Full Stack Developer</span>
              <br />
              <span className="text-[22px] sm:text-[30px] lg:text-[34px] font-semibold text-white/90">
                AI &amp; LLM Integration.
              </span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="text-[15.5px] sm:text-[17px] text-slate-200/90 max-w-[490px] leading-[1.68] mb-4 font-normal"
            >
              Specializing in Node.js, React.js, Next.js, MERN Stack, and REST APIs —
              shipping scalable web applications, MongoDB backends, cloud deployments,
              and modern AI/LLM-powered features.
            </motion.p>

            {/* Recruiter Location & Availability Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] sm:text-[13.5px] text-slate-300/90 mb-8"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>Preferred Location: {availability.preferredLocation}</span>
              </span>
              {availability.statusMessage && (
                <span className="text-slate-400">
                  {availability.statusMessage}
                </span>
              )}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#090a10] text-sm font-semibold shadow-[0_10px_30px_rgba(255,255,255,0.16)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIntroOpen(true)}
                className="group inline-flex items-center gap-3 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] group-hover:bg-white/[0.14] group-hover:border-white/45 transition-all backdrop-blur-md">
                  <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
                </span>
                <span>Watch Intro</span>
              </button>
            </motion.div>
          </div>

          {/* Scroll to explore indicator */}
          <motion.button
            type="button"
            onClick={() => handleScrollTo('about')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="hidden sm:inline-flex items-center gap-3 mt-16 lg:mt-20 text-[13px] text-slate-200/85 hover:text-white transition-colors group"
          >
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/30 pt-1.5 group-hover:border-white/60 transition-colors">
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="h-1.5 w-1 rounded-full bg-white/85"
              />
            </span>
            <span className="tracking-wide">Scroll to explore</span>
          </motion.button>
        </div>
      </div>

      {/* Organic Curved Divider with Subtle Violet Rim Glow */}
      <HeroToLightWave />

      {/* Interactive Intro Overview Modal */}
      <Modal
        open={introOpen}
        onClose={() => setIntroOpen(false)}
        title="Meet Manas Kumar"
        subtitle="Full Stack Developer | AI & LLM Integration"
        maxWidthClass="max-w-2xl"
        theme="dark"
      >
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 p-5 rounded-2xl bg-white/[0.04] border border-white/10">
            <div className="relative h-24 w-24 shrink-0 rounded-2xl overflow-hidden border border-white/15">
              <Image
                src="/images/photo.webp"
                alt="Manas Kumar portrait"
                fill
                sizes="96px"
                className="object-cover object-[50%_26%]"
              />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-base font-semibold text-white">
                Full-stack engineering across frontend interfaces, REST APIs, and production backends.
              </p>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                4+ years building web applications with React.js, Next.js, Node.js,
                Express.js, MongoDB, Redis, Docker, and AWS.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Briefcase, label: 'Experience', value: '4+ Years' },
              { icon: MapPin, label: 'Location', value: 'Noida, India' },
              { icon: Code2, label: 'Primary Stack', value: 'MERN / Next' },
              { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10"
                >
                  <Icon className="w-4 h-4 text-indigo-400 mb-2" />
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">{item.label}</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{item.value}</p>
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/images/Manas_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-slate-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setIntroOpen(false)
                handleScrollTo('contact')
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition-colors"
            >
              <span>Let&apos;s Discuss Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Modal>
    </section>
  )
}
