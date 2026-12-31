'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, MapPin, Briefcase, CheckCircle2, FileDown } from 'lucide-react'
import {
  ReactIcon,
  NextJsIcon,
  NodeJsIcon,
  TypeScriptIcon,
  MongoDbIcon,
  TailwindIcon,
  DockerIcon,
  AwsIcon,
} from './BrandIcons'
import Modal from './ui/Modal'
import { DEFAULT_AVAILABILITY, type AvailabilityStatus } from '@/lib/availability'

const techTiles = [
  { name: 'React', Icon: ReactIcon },
  { name: 'Next.js', Icon: NextJsIcon },
  { name: 'Node.js', Icon: NodeJsIcon },
  { name: 'TypeScript', Icon: TypeScriptIcon },
  { name: 'MongoDB', Icon: MongoDbIcon },
  { name: 'Tailwind CSS', Icon: TailwindIcon },
  { name: 'Docker', Icon: DockerIcon },
  { name: 'AWS', Icon: AwsIcon },
]

export default function About({
  availability = DEFAULT_AVAILABILITY,
}: {
  availability?: AvailabilityStatus
}) {
  const [aboutOpen, setAboutOpen] = useState(false)

  const handleDiscussClick = () => {
    const el = document.getElementById('contact')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  const availabilityRows = [
    { label: 'Current Status', value: availability.statusLabel, isStatus: true },
    { label: 'Experience', value: availability.experience },
    { label: 'Preferred Roles', value: availability.preferredRoles },
    { label: 'Notice Period', value: availability.noticePeriod },
    { label: 'Preferred Location', value: availability.preferredLocation },
    { label: 'Work Preference', value: availability.workPreference },
  ]

  return (
    <section
      id="about"
      className="relative bg-[#f6f7fc] text-slate-900 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 overflow-hidden"
    >
      {/* Subtle soft ambient glow left & right */}
      <div
        className="pointer-events-none absolute -left-24 top-12 w-72 h-72 rounded-full blur-[90px] opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(165,180,252,0.6), transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 w-96 h-96 rounded-full blur-[110px] opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(196,181,253,0.45), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: Crisp Portrait matched to photo.webp 5:4 natural ratio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-full">
              {/* Decorative translucent floating sphere left */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -left-8 bottom-8 w-12 h-12 rounded-full shadow-[inset_-6px_-8px_18px_rgba(79,70,229,0.28),0_12px_28px_rgba(99,102,241,0.18)] border border-white/80 z-20"
                style={{
                  background:
                    'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96) 0%, rgba(212,216,252,0.85) 55%, rgba(129,140,248,0.55) 100%)',
                }}
              />
              {/* Soft tilted translucent oval behind left side */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -left-6 top-8 w-20 h-36 rounded-full bg-white/60 blur-[2px] border border-white/80 shadow-sm -z-10"
              />

              {/* Portrait Frame — exact 5:4 ratio matching 1402x1122 source */}
              <div className="relative aspect-[5/4] w-full rounded-[26px] overflow-hidden bg-[#161822] border border-white shadow-[0_24px_55px_-20px_rgba(15,23,42,0.24)]">
                <Image
                  src="/images/photo.webp"
                  alt="Manas Kumar, Full Stack Developer"
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 420px, 430px"
                  className="object-cover object-[50%_26%]"
                />
                {/* Soft inner highlight rim */}
                <div className="absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/20 pointer-events-none" />
              </div>

              {/* Overlapping Frosted Glass Experience Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-badge-light absolute -bottom-5 -right-2 sm:-right-4 rounded-2xl px-5 py-3.5 min-w-[120px] text-center z-20"
              >
                <div className="text-[32px] font-extrabold leading-none tracking-tight text-slate-950">
                  4+
                </div>
                <div className="text-[12px] font-semibold text-slate-700 mt-1 leading-tight">
                  Years
                  <br />
                  Experience
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* CENTER: About Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-4 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-800 tracking-wide mb-3">
              <span className="inline-block w-1.5 h-3.5 rounded-full bg-indigo-500/85" />
              <span>About Me</span>
            </div>

            <h2 className="text-[34px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-950 mb-5">
              Turning Ideas
              <br />
              into <span className="text-indigo-gradient-light">Impact.</span>
            </h2>

            <p className="text-[15px] sm:text-[16px] text-slate-700 leading-[1.72] max-w-[400px] mx-auto lg:mx-0 mb-7">
              I&apos;m a Full Stack Developer with 4+ years of experience building web
              applications across frontend and backend systems. I work primarily with
              React, Next.js, Node.js, Express, and MongoDB, and I&apos;m actively
              expanding into AI-powered features and LLM integration.
            </p>

            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#10121a] hover:bg-[#1e2130] text-white text-sm font-semibold shadow-[0_12px_28px_-10px_rgba(15,23,42,0.45)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Know More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* RIGHT: Tech Stack 4x2 White Icon Cards Grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-4"
          >
            <div className="flex items-center justify-center lg:justify-start gap-3 text-[13px] font-semibold text-slate-800 tracking-wide mb-5">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-3.5 rounded-full bg-indigo-500/85" />
                Tech Stack
              </span>
              <span className="h-px w-10 bg-slate-300" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
              {techTiles.map((tech, idx) => {
                const Icon = tech.Icon
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    whileHover={{ y: -4 }}
                    className="tech-tile-light rounded-2xl px-2.5 py-4 flex flex-col items-center justify-center gap-2.5 min-h-[104px] transition-shadow hover:shadow-[0_16px_32px_-12px_rgba(79,70,229,0.2)] cursor-default"
                  >
                    <Icon className="w-9 h-9" />
                    <span className="text-[12.5px] sm:text-[13px] font-semibold text-slate-800 text-center leading-tight">
                      {tech.name}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Availability Details Card (Live from Sanity /admin) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          aria-labelledby="availability-heading"
          className="mt-14 sm:mt-16 rounded-[24px] bg-white/85 backdrop-blur-sm border border-slate-900/[0.07] shadow-[0_18px_45px_-28px_rgba(15,23,42,0.2)] p-6 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
            <div>
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-indigo-700 mb-1.5">
                <span
                  className={`inline-block h-2 w-2 rounded-full ${
                    availability.isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}
                />
                <span>Availability</span>
              </div>
              <h3
                id="availability-heading"
                className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-slate-950"
              >
                {availability.statusMessage}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleDiscussClick}
              className="inline-flex items-center justify-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#10121a] hover:bg-[#1e2130] text-white text-[13.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              <span>Let&apos;s Discuss Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {availabilityRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-0.5 py-1.5 border-b border-slate-100 last:border-b-0 sm:border-b-0"
              >
                <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                  {row.label}
                </dt>
                <dd className="text-[14.5px] font-semibold text-slate-900 flex items-center gap-2">
                  {row.isStatus && (
                    <span
                      className={`inline-block h-2 w-2 rounded-full shrink-0 ${
                        availability.isAvailable ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    />
                  )}
                  <span>{row.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      {/* Detailed About & Skills Modal */}
      <Modal
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        title="About Manas Kumar"
        subtitle="Full Stack Developer based in Noida, India"
        maxWidthClass="max-w-2xl"
        theme="light"
      >
        <div className="space-y-6">
          <p className="text-slate-700 text-[15.5px] leading-[1.7]">
            I build end-to-end web applications and RESTful APIs using React.js,
            Next.js, Node.js, Express.js, and MongoDB, alongside PostgreSQL, Prisma,
            Redis, Docker, and AWS. Alongside my core full-stack work, I&apos;m also
            exploring Generative AI and LLM integration to add practical intelligent
            features to web products.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm mb-2">
                <Briefcase className="w-4 h-4" />
                <span>Current Role</span>
              </div>
              <p className="font-bold text-slate-950">Full Stack Developer</p>
              <p className="text-sm text-slate-700">Techsunset · Aug 2022 – Present</p>
              <p className="text-[13px] text-slate-600 mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Noida, India (Remote)
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-indigo-700 font-semibold text-sm mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </div>
              <p className="font-bold text-slate-950">B.Tech in Computer Science</p>
              <p className="text-sm text-slate-700">Quantum University</p>
              <p className="text-[13px] text-slate-600 mt-1">Class of 2019 – 2023</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
              Core Engineering Workflow
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                'Clean Code & Maintainable Architecture',
                'Authentication & API Security (JWT, OAuth)',
                'Docker & Production Deployments',
                'API & Database Performance Tuning',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
              Extended Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                'Next.js',
                'React.js',
                'TypeScript',
                'Tailwind CSS',
                'Node.js',
                'Express.js',
                'NestJS',
                'PostgreSQL',
                'MongoDB',
                'Prisma',
                'Redis',
                'Docker',
                'AWS',
                'Three.js',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
              Currently Exploring (AI &amp; GenAI)
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                'Python',
                'Generative AI',
                'LLM Integration',
                'Prompt Engineering',
                'RAG',
                'LangChain',
                'LangGraph',
                'OpenAI API',
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-xs font-medium text-amber-900"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="/images/Manas_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-950 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>
      </Modal>
    </section>
  )
}
