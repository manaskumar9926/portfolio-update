'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { LightToProjectsWave, ProjectsToLightWave } from './WaveDivider'
import Modal from './ui/Modal'
import { trackEvent } from '@/lib/analytics-client'
import { cn } from '@/lib/utils'

export interface ProjectItem {
  id: string
  name: string
  shortDescription: string
  description: string
  problem: string
  solution: string
  tech: string[]
  thumb: string
  url: string
  github: string
}

const projects: ProjectItem[] = [
  {
    id: 'floweraura',
    name: 'FlowerAura',
    shortDescription: 'E-commerce platform with real-time inventory sync and fast checkout.',
    description:
      'Worked on the e-commerce platform for FlowerAura, focused on real-time inventory synchronization and dependable API performance across peak ordering cycles.',
    problem:
      'Keeping logistics and inventory synchronized with responsive checkout flows across a large, frequently updated catalog.',
    solution:
      'Used a distributed message-queue architecture to handle peak traffic and keep API response times consistent.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'AWS'],
    thumb: '/images/proj-floweraura.webp',
    url: 'https://www.floweraura.com',
    github: 'https://github.com/manaskumar9926',
  },
  {
    id: 'livspace',
    name: 'Livspace',
    shortDescription: 'Browser-based 3D interior design tool built with React and Three.js.',
    description:
      'Contributed to a browser-based 3D interior design ecosystem connecting interactive digital room layouts with fulfillment workflows.',
    problem:
      'Rendering detailed 3D interior design assets in the browser without slowing down UI responsiveness.',
    solution:
      'Optimized WebGL rendering pipelines and asset compression to keep interactive room layouts responsive in the browser.',
    tech: ['React', 'Three.js', 'Redux', 'Node.js'],
    thumb: '/images/proj-livspace.webp',
    url: 'https://www.livspace.com',
    github: 'https://github.com/manaskumar9926',
  },
  {
    id: 'ugaoo',
    name: 'Ugaoo',
    shortDescription: 'Headless Next.js D2C storefront and scheduling API for plant care.',
    description:
      'Contributed to a headless Next.js D2C storefront for Ugaoo, modernizing nursery catalog browsing and recurring plant-care scheduling.',
    problem:
      'Fragmented nursery catalogs and legacy commerce flows making browsing and repeat engagement harder to maintain.',
    solution:
      'Shipped a headless Next.js storefront paired with a custom scheduler API to streamline browsing and repeat plant-care reminders.',
    tech: ['Next.js', 'Tailwind CSS', 'Mongoose', 'AWS'],
    thumb: '/images/proj-ugaoo.webp',
    url: 'https://www.ugaoo.com',
    github: 'https://github.com/manaskumar9926',
  },
  {
    id: 'amoeba',
    name: 'Amoeba Productions',
    shortDescription: 'React and Node.js ERP portal for media bookings and asset management.',
    description:
      'Built a centralized web portal for Amoeba Productions to manage bookings, scheduling, and digital assets in a single system.',
    problem:
      'Scattered media files and disconnected scheduling spread across separate booking workflows.',
    solution:
      'Consolidated bookings and digital asset management into one React, Node.js, Express, and MongoDB ERP portal.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    thumb: '/images/proj-amoeba.webp',
    url: 'https://www.amoebaproductions.in',
    github: 'https://github.com/manaskumar9926',
  },
]

export default function Work() {
  // activeIndex is the center highlighted white card (starts at 1 = Livspace so white card sits in the middle like reference)
  const [startIndex, setStartIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [allOpen, setAllOpen] = useState(false)

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % projects.length)
  }

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project)
    trackEvent('project_view', { label: project.name })
  }

  // Always show 3 cards side by side in circular order
  const visibleProjects = [0, 1, 2].map((offset) => projects[(startIndex + offset) % projects.length])

  return (
    <section id="projects" className="relative bg-[#0c0d13] text-white">
      <LightToProjectsWave />

      <div className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Subtle indigo atmosphere behind cards */}
        <div
          className="pointer-events-none absolute right-[20%] top-1/2 -translate-y-1/2 w-[520px] h-[300px] rounded-full blur-[130px] opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.7), transparent 70%)' }}
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT: Heading & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-3 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-200 tracking-wide mb-3">
                <span className="inline-block w-[2px] h-3.5 rounded-full bg-indigo-400" />
                <span>My Projects</span>
              </div>

              <h2 className="text-[32px] sm:text-[38px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white mb-4">
                Some of My
                <br />
                Notable <span className="text-indigo-gradient">Work.</span>
              </h2>

              <p className="text-[14.5px] sm:text-[15.5px] text-slate-300 leading-[1.65] max-w-[270px] mx-auto lg:mx-0 mb-7">
                Selected production apps spanning e-commerce, 3D design tools, D2C storefronts, and ERP portals.
              </p>

              <button
                type="button"
                onClick={() => setAllOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-[#0c0d13] text-sm font-semibold shadow-[0_8px_24px_rgba(255,255,255,0.14)] transition-all hover:-translate-y-0.5"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* RIGHT: 1-Card Mobile / 3-Card Desktop Carousel + Arrow Controls */}
            <div className="lg:col-span-9 flex items-center gap-4">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout" initial={false}>
                  {visibleProjects.map((project, idx) => {
                    const isFeatured = idx === 1
                    return (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className={cn(
                          'group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1',
                          isFeatured ? 'flex' : 'hidden md:flex',
                          isFeatured
                            ? 'project-card-highlight text-slate-900'
                            : 'bg-[#12141e] border border-white/[0.1] hover:border-indigo-400/40 text-white'
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => openProjectModal(project)}
                          aria-label={`View ${project.name} case study`}
                          className="w-full h-full flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 rounded-2xl"
                        >
                          {/* Thumbnail */}
                          <div className="p-2.5 pb-0 w-full">
                            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-900">
                              <Image
                                src={project.thumb}
                                alt={`${project.name} preview`}
                                fill
                                sizes="(max-width: 768px) 100vw, 28vw"
                                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                              />
                              {!isFeatured && (
                                <div className="absolute inset-0 bg-gradient-to-t from-[#12141e]/70 via-transparent to-transparent pointer-events-none" />
                              )}
                            </div>
                          </div>

                          {/* Card Copy */}
                          <div className="px-4 py-4 w-full flex items-end justify-between gap-3 flex-1">
                            <div className="min-w-0">
                              <h3
                                className={cn(
                                  'text-[17px] font-bold tracking-tight truncate',
                                  isFeatured ? 'text-slate-950' : 'text-white'
                                )}
                              >
                                {project.name}
                              </h3>
                              <p
                                className={cn(
                                  'text-[13.5px] leading-[1.5] mt-1.5 line-clamp-2',
                                  isFeatured ? 'text-slate-700' : 'text-slate-300'
                                )}
                              >
                                {project.shortDescription}
                              </p>
                            </div>

                            <span
                              aria-hidden="true"
                              className={cn(
                                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5',
                                isFeatured
                                  ? 'bg-slate-950 text-white'
                                  : 'border border-white/25 bg-white/[0.04] text-white group-hover:bg-white/15'
                              )}
                            >
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>
                      </motion.article>
                    )
                  })}
                </AnimatePresence>
              </div>

              {/* Vertical Prev / Next Controls (Tablet landscape & Desktop) */}
              <div className="hidden md:flex flex-col gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white hover:bg-white/15 hover:border-white/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white hover:bg-white/15 hover:border-white/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile & Tablet Portrait Arrow Controls */}
            <div className="flex md:hidden items-center justify-center gap-3 -mt-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectsToLightWave />

      {/* Single Project Case Study Modal */}
      <Modal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.name}
        subtitle={selectedProject?.shortDescription}
        maxWidthClass="max-w-3xl"
        theme="dark"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-slate-950">
              <Image
                src={selectedProject.thumb}
                alt={selectedProject.name}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                  Problem Solved
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">{selectedProject.problem}</p>
              </div>
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-400/25">
                <p className="text-[11px] uppercase tracking-wider text-indigo-300 font-semibold mb-1.5">
                  Solution Implemented
                </p>
                <p className="text-sm text-slate-100 leading-relaxed">{selectedProject.solution}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('live_demo_click', { label: selectedProject.name })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-slate-200 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Visit Live Site</span>
              </a>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* All Projects Grid Modal */}
      <Modal
        open={allOpen}
        onClose={() => setAllOpen(false)}
        title="All Notable Projects"
        subtitle="Production systems engineered for scale and performance"
        maxWidthClass="max-w-4xl"
        theme="dark"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setAllOpen(false)
                openProjectModal(p)
              }}
              aria-label={`Open ${p.name} case study`}
              className="group text-left w-full rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-indigo-400/50 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-950">
                <Image
                  src={p.thumb}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {p.name}
                  </h4>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
                <p className="text-[13.5px] text-slate-300 mt-1.5 leading-relaxed">{p.shortDescription}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[12px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </Modal>
    </section>
  )
}
