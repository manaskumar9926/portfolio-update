'use client'

import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowDown,
  Layers,
  Server,
  Database,
  Cloud,
  Wrench,
  Sparkles,
  BrainCircuit,
  type LucideIcon,
} from 'lucide-react'
import {
  CATEGORY_CLUSTER_LABELS,
  SKILL_CATEGORIES,
  SKILLS_DATA,
  VERIFIED_PROJECTS,
  type ExperienceLevel,
  type SkillCategory,
  type SkillNode,
} from '@/data/skills'
import { cn } from '@/lib/utils'

interface SkillEdge {
  key: string
  from: SkillNode
  to: SkillNode
}

const CATEGORY_META: Record<
  SkillCategory,
  { Icon: LucideIcon; badge: string }
> = {
  Frontend: {
    Icon: Layers,
    badge: 'text-indigo-200 border-indigo-400/30 bg-indigo-500/15',
  },
  Backend: {
    Icon: Server,
    badge: 'text-violet-200 border-violet-400/30 bg-violet-500/15',
  },
  Database: {
    Icon: Database,
    badge: 'text-sky-200 border-sky-400/30 bg-sky-500/15',
  },
  'DevOps & Cloud': {
    Icon: Cloud,
    badge: 'text-emerald-200 border-emerald-400/30 bg-emerald-500/15',
  },
  Tools: {
    Icon: Wrench,
    badge: 'text-slate-200 border-white/20 bg-white/[0.08]',
  },
  'AI & GenAI': {
    Icon: BrainCircuit,
    badge: 'text-amber-200 border-amber-400/30 bg-amber-500/12',
  },
}

const LEVEL_STYLES: Record<ExperienceLevel, string> = {
  'Core Skill': 'bg-indigo-500/15 border-indigo-400/35 text-indigo-200',
  Experienced: 'bg-sky-500/12 border-sky-400/30 text-sky-200',
  'Working Knowledge': 'bg-white/[0.06] border-white/15 text-slate-300',
  Learning: 'bg-amber-500/10 border-amber-400/30 text-amber-200',
}

export default function SkillsMap() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [activeCategory, setActiveCategory] = useState<'All Skills' | SkillCategory>('All Skills')
  const [selectedId, setSelectedId] = useState<string>('nodejs')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const skillById = useMemo(() => {
    const map = new Map<string, SkillNode>()
    for (const skill of SKILLS_DATA) map.set(skill.id, skill)
    return map
  }, [])

  const edges = useMemo<SkillEdge[]>(() => {
    const seen = new Set<string>()
    const result: SkillEdge[] = []
    for (const skill of SKILLS_DATA) {
      for (const relId of skill.related) {
        const target = skillById.get(relId)
        if (!target) continue
        const key = [skill.id, relId].sort().join('--')
        if (seen.has(key)) continue
        seen.add(key)
        result.push({ key, from: skill, to: target })
      }
    }
    return result
  }, [skillById])

  const selectedSkill = skillById.get(selectedId) ?? SKILLS_DATA[0]
  const focusId = hoveredId ?? selectedId
  const focusSkill = skillById.get(focusId) ?? selectedSkill

  const relatedSet = useMemo(() => {
    const set = new Set<string>()
    set.add(focusSkill.id)
    for (const relId of focusSkill.related) set.add(relId)
    // Also include reverse edges so the graph highlights symmetrically
    for (const skill of SKILLS_DATA) {
      if (skill.related.includes(focusSkill.id)) set.add(skill.id)
    }
    return set
  }, [focusSkill])

  const handleCategoryChange = (category: 'All Skills' | SkillCategory) => {
    setActiveCategory(category)
    if (category !== 'All Skills' && selectedSkill.category !== category) {
      const firstInCategory = SKILLS_DATA.find((s) => s.category === category)
      if (firstInCategory) setSelectedId(firstInCategory.id)
    }
  }

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  const filteredMobileSkills = useMemo(() => {
    if (activeCategory === 'All Skills') return SKILLS_DATA
    return SKILLS_DATA.filter((s) => s.category === activeCategory)
  }, [activeCategory])

  const selectedRelatedSkills = useMemo(() => {
    const ids = new Set<string>(selectedSkill.related)
    for (const skill of SKILLS_DATA) {
      if (skill.related.includes(selectedSkill.id)) ids.add(skill.id)
    }
    ids.delete(selectedSkill.id)
    return Array.from(ids)
      .map((id) => skillById.get(id))
      .filter((s): s is SkillNode => Boolean(s))
  }, [selectedSkill, skillById])

  const selectedProjects = useMemo(
    () => selectedSkill.projects.map((id) => VERIFIED_PROJECTS[id]).filter(Boolean),
    [selectedSkill]
  )

  const CategoryIcon = CATEGORY_META[selectedSkill.category].Icon

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-[#06060a] text-white py-14 sm:py-16 lg:py-8 2xl:py-11 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Subtle indigo/periwinkle ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-[440px] h-[240px] rounded-full blur-[130px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.75), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[380px] h-[220px] rounded-full blur-[130px] opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.7), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading + Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-6 lg:mb-5 2xl:mb-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-indigo-300 tracking-wide mb-1.5">
              <span className="inline-block w-[2px] h-3 rounded-full bg-indigo-400" />
              <span>Skills Map</span>
            </div>
            <h2
              id="skills-heading"
              className="text-[30px] sm:text-[34px] xl:text-[38px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
            >
              Technical <span className="text-indigo-gradient">Expertise.</span>
            </h2>
            <p className="mt-1.5 text-[14px] sm:text-[14.5px] xl:text-[15px] text-slate-300 leading-[1.5]">
              Technologies I use to build scalable, modern and high-performance applications.
            </p>
          </div>

          {/* Interactive Category Filters */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md self-start lg:self-auto"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={cn(
                    'relative px-2.5 sm:px-3 py-1 rounded-xl text-[12px] xl:text-[12.5px] font-medium transition-colors whitespace-nowrap',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400',
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-indigo-500/25 border border-indigo-400/40"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Workspace: Interactive Network + Skill Details Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-5 items-stretch">
          {/* LEFT: Network Map (Desktop/Tablet) + Compact Interactive Grid (Mobile) */}
          <div className="lg:col-span-8 rounded-[20px] xl:rounded-[24px] border border-white/[0.09] bg-[#0c0d13]/85 backdrop-blur-xl p-3.5 sm:p-4 lg:p-3.5 xl:p-4 overflow-hidden flex flex-col">
            {/* Subtle top map legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-white/[0.07] text-[11.5px] text-slate-400 shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
                <span>Select any node to inspect connections and project usage</span>
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {activeCategory === 'All Skills'
                  ? `${SKILLS_DATA.length} technologies`
                  : `${filteredMobileSkills.length} in ${activeCategory}`}
              </span>
            </div>

            {/* Desktop / Tablet Constellation Canvas — balanced aspect ratio across 1366x768, 1440x900, and 1920x1080 */}
            <div className="hidden md:block relative w-full h-[405px] min-h-[405px] 2xl:h-[435px] 2xl:min-h-[435px] select-none flex-1">
              {/* Subtle radial dot grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl opacity-35"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(148, 163, 184, 0.28) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Optically centered coordinate frame so top/bottom clusters share even margins */}
              <div className="absolute inset-x-0 top-1 bottom-2.5">
              {/* SVG Connecting Lines Layer */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                {edges.map((edge) => {
                  const isFocusEdge =
                    edge.from.id === focusSkill.id || edge.to.id === focusSkill.id
                  const matchesCategory =
                    activeCategory === 'All Skills' ||
                    (edge.from.category === activeCategory &&
                      edge.to.category === activeCategory)

                  const stroke = isFocusEdge
                    ? 'rgba(129, 140, 248, 0.85)'
                    : matchesCategory
                      ? 'rgba(148, 163, 184, 0.2)'
                      : 'rgba(148, 163, 184, 0.06)'

                  const strokeWidth = isFocusEdge ? 0.42 : 0.18
                  const midX = (edge.from.x + edge.to.x) / 2
                  const midY = (edge.from.y + edge.to.y) / 2 - 2

                  return (
                    <path
                      key={edge.key}
                      d={`M ${edge.from.x} ${edge.from.y} Q ${midX} ${midY} ${edge.to.x} ${edge.to.y}`}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      className="transition-all duration-300 motion-reduce:transition-none"
                    />
                  )
                })}
              </svg>

              {/* Cluster Labels */}
              {CATEGORY_CLUSTER_LABELS.map((cluster) => {
                const dimmed =
                  activeCategory !== 'All Skills' && activeCategory !== cluster.category
                return (
                  <span
                    key={cluster.category}
                    aria-hidden="true"
                    style={{ left: `${cluster.x}%`, top: `${cluster.y}%` }}
                    className={cn(
                      'pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.12em] transition-opacity duration-300',
                      dimmed ? 'text-slate-600/40' : 'text-indigo-300/65'
                    )}
                  >
                    {cluster.label}
                  </span>
                )
              })}

              {/* Interactive Skill Nodes */}
              {SKILLS_DATA.map((skill) => {
                const isSelected = skill.id === selectedId
                const isRelated = relatedSet.has(skill.id) && !isSelected
                const inCategory =
                  activeCategory === 'All Skills' || skill.category === activeCategory
                const isEmphasized = isSelected || isRelated || (activeCategory !== 'All Skills' && inCategory)
                const isDimmed =
                  activeCategory === 'All Skills'
                    ? !isSelected && !isRelated
                    : !inCategory && !isSelected

                return (
                  <motion.button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedId(skill.id)}
                    onMouseEnter={() => setHoveredId(skill.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(skill.id)}
                    onBlur={() => setHoveredId(null)}
                    aria-label={`${skill.name} — ${skill.category}, ${skill.level}`}
                    aria-pressed={isSelected}
                    style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    className={cn(
                      'absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 xl:px-3 xl:py-1 leading-tight 2xl:py-1.5 rounded-full text-[11px] xl:text-[11.5px] font-semibold whitespace-nowrap border backdrop-blur-md transition-all duration-200 motion-reduce:transition-none',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0d13]',
                      isSelected
                        ? 'z-30 bg-[#6366f1] border-indigo-200/90 text-white shadow-[0_0_24px_rgba(99,102,241,0.55)] scale-105'
                        : isRelated
                          ? 'z-20 bg-indigo-500/20 border-indigo-400/55 text-indigo-100'
                          : isEmphasized
                            ? 'z-10 bg-white/[0.06] border-white/15 text-slate-100 hover:border-indigo-400/50'
                            : 'z-0 bg-white/[0.03] border-white/[0.08] text-slate-400',
                      isDimmed && 'opacity-30 hover:opacity-85'
                    )}
                  >
                    {skill.shortName ?? skill.name}
                  </motion.button>
                )
              })}
              </div>
            </div>

            {/* Mobile Interactive Skill Pills */}
            <div className="md:hidden flex flex-wrap gap-2 py-2">
              {filteredMobileSkills.map((skill) => {
                const isSelected = skill.id === selectedId
                const isRelated =
                  skill.id !== selectedId &&
                  (selectedSkill.related.includes(skill.id) ||
                    skill.related.includes(selectedSkill.id))
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedId(skill.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'px-3.5 py-2 rounded-full text-[13px] font-medium border transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400',
                      isSelected
                        ? 'bg-[#6366f1] border-indigo-300 text-white shadow-[0_0_18px_rgba(99,102,241,0.45)]'
                        : isRelated
                          ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-100'
                          : 'bg-white/[0.04] border-white/12 text-slate-200'
                    )}
                  >
                    {skill.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* RIGHT: Selected Skill Details Panel */}
          <aside
            aria-live="polite"
            aria-label="Selected skill details"
            className="lg:col-span-4 rounded-[20px] xl:rounded-[24px] border border-white/[0.1] bg-[#10121b]/90 backdrop-blur-xl p-4 sm:p-[18px] 2xl:p-5 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Subtle top hairline accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedSkill.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                className="space-y-3.5 2xl:space-y-5"
              >
                {/* Header */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl xl:text-[22px] 2xl:text-[23px] font-extrabold tracking-[-0.025em] text-white leading-tight">
                      {selectedSkill.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold',
                          CATEGORY_META[selectedSkill.category].badge
                        )}
                      >
                        <CategoryIcon className="w-3 h-3" aria-hidden="true" />
                        {selectedSkill.category}
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium',
                          LEVEL_STYLES[selectedSkill.level]
                        )}
                      >
                        {selectedSkill.level}
                      </span>
                    </div>
                  </div>
                  <p className="text-[12.5px] xl:text-[13px] 2xl:text-[13.5px] text-slate-300 leading-[1.52]">
                    {selectedSkill.description}
                  </p>
                </div>

                {/* Related Technologies */}
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400 mb-2">
                    Related Technologies
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {selectedRelatedSkills.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(rel.id)
                          if (
                            activeCategory !== 'All Skills' &&
                            activeCategory !== rel.category
                          ) {
                            setActiveCategory('All Skills')
                          }
                        }}
                        className="rounded-full border border-white/12 bg-white/[0.04] hover:bg-indigo-500/20 hover:border-indigo-400/45 px-2 py-0.5 text-[11px] font-medium text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        {rel.shortName ?? rel.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Connected Projects (Verified Only) */}
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400 mb-2">
                    Related Projects
                  </p>
                  {selectedProjects.length > 0 ? (
                    <div className="space-y-2">
                      {selectedProjects.map((project) => (
                        <div
                          key={project.id}
                          className="rounded-xl border border-white/[0.09] bg-white/[0.03] px-3 py-2 2xl:py-2.5 flex items-center justify-between gap-2.5"
                        >
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-semibold text-white leading-tight truncate">
                              {project.name}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5 leading-tight truncate">
                              {project.summary}
                            </p>
                          </div>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${project.name} live site`}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[12.5px] text-slate-400 leading-relaxed rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-3 py-2.5">
                      {selectedSkill.level === 'Learning'
                        ? 'Currently in the learning and experimentation stage — no production client case study linked yet.'
                        : 'Used across backend workflows, tooling, and system architecture — no standalone case study card linked yet.'}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Footer Jump CTA */}
            <div className="pt-3 mt-3.5 2xl:pt-3.5 2xl:mt-4 border-t border-white/[0.08] shrink-0">
              <button
                type="button"
                onClick={handleScrollToProjects}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 px-4 py-2 text-[12.5px] font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <span>Explore Notable Projects</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
