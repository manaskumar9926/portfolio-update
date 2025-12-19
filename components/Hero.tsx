'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from 'react-icons/fa'

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden py-32 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-background to-background" />

      {/* Ambient background glows */}
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 left-1/4 w-[520px] h-[520px] bg-primary/10 rounded-full blur-[200px] -z-10"
      />
      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 w-[620px] h-[620px] bg-cyan-400/10 rounded-full blur-[220px] -z-10"
      />

      {/* FULL WIDTH (IMPORTANT) */}
      <div className="w-full px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-28 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <span className="inline-block mb-6 px-5 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-medium backdrop-blur">
              Senior Full Stack Developer
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              I&apos;m <span className="text-primary">Manas</span>.<br />
              I engineer <span className="italic text-primary">impact</span> at scale.
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-12 leading-relaxed">
              Full Stack Developer specializing in distributed systems and
              performance-driven user interfaces. Bridging backend complexity
              with elegant, high-performance architecture.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#work"
                className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold transition-all hover:shadow-[0_0_40px_rgba(56,189,248,0.5)] hover:-translate-y-1 text-center"
              >
                View Case Studies
              </a>

              {/* CV DOWNLOAD – REAL FILE */}
              <a
                href="/images/manas.pdf"
                download
                className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur text-white font-semibold flex items-center justify-center gap-2 transition-all hover:bg-white/10 hover:-translate-y-1"
              >
                <FaDownload className="text-sm" />
                Download CV
              </a>
            </div>

            <div className="mt-10 sm:mt-14 flex gap-6 justify-center lg:justify-start">
              <SocialLink href="https://github.com/manaskumar9926" icon={<FaGithub />} ariaLabel="Visit Manas Kumar's GitHub Profile" />
              <SocialLink href="https://www.linkedin.com/in/manas-kumar-6a831b1a0/" icon={<FaLinkedin />} ariaLabel="Visit Manas Kumar's LinkedIn Profile" />
              <SocialLink href="https://x.com/kumarmanas2001" icon={<FaTwitter />} ariaLabel="Visit Manas Kumar's Twitter Profile" />
            </div>
          </motion.div>

          {/* RIGHT: BIG PORTRAIT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[420px]">

              {/* Massive glow */}
              <div className="absolute -inset-20 sm:-inset-40 bg-gradient-to-tr from-primary/40 via-cyan-400/25 to-purple-500/20 blur-[100px] sm:blur-[260px] opacity-90 rounded-[40px]" />

              {/* IMAGE CONTAINER – RESPONSIVE */}
              <div className="relative aspect-[3/4] sm:aspect-[4/6] w-full rounded-[24px] sm:rounded-[36px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.85)] sm:shadow-[0_80px_220px_rgba(0,0,0,0.85)] border border-white/10 bg-background/70 backdrop-blur-xl">

                <Image
                  src="/images/photo.png"
                  alt="Manas Kumar"
                  fill
                  priority
                  unoptimized
                  className="object-cover grayscale transition-all duration-700 hover:grayscale-0 hover:scale-[1.05]"
                />
              </div>

              {/* Name tag */}
              <div className="absolute -bottom-5 sm:-bottom-7 left-1/2 -translate-x-1/2 px-4 sm:px-6 py-2 rounded-full bg-background/80 backdrop-blur border border-white/10 text-xs sm:text-sm text-slate-300 tracking-wide whitespace-nowrap">
                Manas Kumar · Full Stack
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

function SocialLink({
  href,
  icon,
  ariaLabel,
}: {
  href: string
  icon: React.ReactNode
  ariaLabel: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="text-2xl text-slate-500 transition-all duration-300 hover:text-primary hover:scale-125"
    >
      {icon}
    </a>
  )
}
