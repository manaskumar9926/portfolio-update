'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Download, CheckCircle2, Briefcase, GraduationCap } from 'lucide-react'
import { LightToBlogWave } from './WaveDivider'
import Modal from './ui/Modal'

const timelineEntries = [
  {
    period: '2022 – Present',
    title: 'Full Stack Developer · Techsunset',
    description:
      'Building web apps, REST APIs, and production backends with React, Next.js, Node.js, MongoDB, Redis & AWS.',
  },
  {
    period: '2022 – 2026',
    title: 'Production Project Delivery',
    description:
      'Contributed to live systems including FlowerAura, Livspace, Ugaoo & Amoeba Productions.',
  },
  {
    period: '2019 – 2023',
    title: 'B.Tech in Computer Science',
    description:
      'Quantum University — foundations in DSA, OOP, DBMS, and core software engineering.',
  },
]

const fullExperience = {
  title: 'Full Stack Developer',
  company: 'Techsunset',
  duration: 'Aug 2022 – Present',
  location: 'Noida, India',
  responsibilities: [
    'Build and maintain full-stack web applications using React.js, Next.js, Node.js, and Express.js.',
    'Design and develop RESTful APIs and backend services for production workflows.',
    'Work with MongoDB, PostgreSQL, Prisma, and Redis for data modeling and caching.',
    'Implement authentication, authorization, and API security best practices.',
    'Integrate third-party APIs and manage cloud services on AWS.',
    'Improve frontend performance, Core Web Vitals, and responsive user flows.',
    'Deploy and maintain production releases using Docker and CI/CD workflows.',
  ],
  achievements: [
    'Delivered multiple full-stack production web applications end to end.',
    'Improved application responsiveness and long-term code maintainability.',
    'Built responsive, SEO-friendly interfaces with modern React and Next.js patterns.',
    'Contributed directly to backend API architecture and database design.',
  ],
}

export default function Resume() {
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <section id="experience" className="relative bg-[#f6f7fc] text-slate-900">
      <div className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-20 lg:pb-24 overflow-hidden">
        {/* Soft ambient periwinkle wash */}
        <div
          className="pointer-events-none absolute left-[8%] top-1/2 -translate-y-1/2 w-[380px] h-[280px] rounded-full blur-[90px] opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(165,180,252,0.55), transparent 70%)' }}
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT: Sleek Floating 3D Laptop Render */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 flex justify-center"
            >
              <div className="relative w-full max-w-[330px] sm:max-w-[360px] aspect-[4/3]">
                <Image
                  src="/images/journey-laptop.webp"
                  alt="Minimalist dark aluminum laptop floating over a frosted glass disc"
                  fill
                  sizes="(max-width: 768px) 330px, 360px"
                  className="object-contain mix-blend-multiply select-none"
                />
              </div>
            </motion.div>

            {/* CENTER: Section Heading & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-4 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-800 tracking-wide mb-3">
                <span className="inline-block w-1.5 h-3.5 rounded-full bg-indigo-600" />
                <span>My Journey</span>
              </div>

              <h2 className="text-[32px] sm:text-[40px] font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-950 mb-4">
                Experience &amp;
                <br />
                <span className="text-indigo-gradient-light">Achievements.</span>
              </h2>

              <p className="text-[15px] sm:text-[16px] text-slate-700 leading-[1.68] max-w-[340px] mx-auto lg:mx-0 mb-7">
                4+ years of hands-on full-stack development, production delivery, and computer science fundamentals.
              </p>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#10121a] hover:bg-[#1e2130] text-white text-sm font-semibold shadow-[0_12px_28px_-10px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-0.5"
              >
                <span>View Full Resume</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* RIGHT: Clean Vertical Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="lg:col-span-4"
            >
              <div className="relative space-y-7">
                {/* Vertical indigo spine (positioned under dots on sm+) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute left-[10px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-indigo-600/80 via-indigo-500/60 to-indigo-400/45"
                />

                {timelineEntries.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="relative flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5 pl-6 sm:pl-0 border-l-2 border-indigo-400/70 sm:border-l-0"
                  >
                    {/* Glowing Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[7px] sm:relative sm:left-0 top-1.5 sm:top-1.5 flex h-[12px] w-[12px] sm:h-[22px] sm:w-[22px] shrink-0 items-center justify-center rounded-full bg-indigo-100 ring-4 ring-indigo-500/15"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.55)]" />
                    </span>

                    <div className="sm:w-[122px] shrink-0 text-[13.5px] sm:text-[14px] font-semibold text-slate-800 tabular-nums pt-0.5 whitespace-nowrap">
                      {item.period}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold text-slate-950 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[14px] sm:text-[14.5px] text-slate-700 mt-1 leading-[1.6]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <LightToBlogWave />

      {/* Full Interactive Resume Modal */}
      <Modal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        title="Manas Kumar — Resume"
        subtitle="Full Stack Developer · Aug 2022 – Present · Noida, India"
        maxWidthClass="max-w-3xl"
        theme="light"
      >
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{fullExperience.company} · {fullExperience.location}</span>
              </div>
              <h4 className="text-xl font-bold text-slate-950">{fullExperience.title}</h4>
              <p className="text-sm text-slate-600 mt-0.5">{fullExperience.duration}</p>
            </div>
            <a
              href="/images/Manas_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>

          <div>
            <h5 className="text-[12.5px] font-bold uppercase tracking-wider text-slate-700 mb-3">
              Key Responsibilities
            </h5>
            <ul className="space-y-2.5">
              {fullExperience.responsibilities.map((res) => (
                <li key={res} className="flex items-start gap-2.5 text-[14.5px] text-slate-800 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-600 shrink-0" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-[12.5px] font-bold uppercase tracking-wider text-slate-700 mb-3">
              Key Accomplishments
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {fullExperience.achievements.map((ach) => (
                <div
                  key={ach}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 text-[14.5px] text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200/70">
            <div className="flex items-center gap-2 text-indigo-700 text-[12.5px] font-bold uppercase tracking-wider mb-1">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>
            <p className="font-bold text-slate-950 text-base">B.Tech in Computer Science</p>
            <p className="text-sm font-medium text-slate-700">Quantum University · 2019 – 2023</p>
            <p className="text-[14px] text-slate-700 mt-1.5 leading-relaxed">
              Acquired deep foundations in object-oriented programming, data structures,
              cloud integrations, and core database management concepts.
            </p>
          </div>
        </div>
      </Modal>
    </section>
  )
}
