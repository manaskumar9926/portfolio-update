'use client'

import Image from 'next/image'
import React from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

const Work = () => {
  const projects = [
    {
      name: "FlowerAura",
      description: "Architected a high-performance e-commerce engine for India's leading florist, focusing on real-time inventory synchronization and seamless user checkout.",
      challenge: "Coordinating real-time logistics and delivery tracking for millions of SKU combinations across 400+ cities.",
      result: "Implemented a distributed architecture that handled 3x peak traffic while maintaining sub-second API response times.",
      tech: ["Next.js", "Node.js", "MongoDB", "AWS"],
      image: "/images/1.png",
      url: "https://www.floweraura.com"
    },
    {
      name: "Livspace",
      description: "Engineered a browser-based 3D design ecosystem, bridging the gap between digital interior design and physical fulfillment.",
      challenge: "Rendering high-fidelity 3D assets in-browser without compromising performance or UI responsiveness.",
      result: "Optimized WebGL pipelines and asset delivery, increasing designer productivity by 30% through automated cataloging.",
      tech: ["React", "Three.js", "Redux", "Node.js"],
      image: "/images/2.png",
      url: "https://www.livspace.com"
    },
    {
      name: "Ugaoo",
      description: "Designed a performance-first digital journey for plant care, transforming traditional nursery operations into a modern D2C experience.",
      challenge: "Building a headless commerce infrastructure that integrates complex plant-care logic with customer loyalty systems.",
      result: "Achieved a 25% increase in user retention through personalized scheduling and a lightning-fast headless frontend.",
      tech: ["Next.js", "Tailwind", "Mongoose", "AWS"],
      image: "/images/3.png",
      url: "https://www.ugaoo.com"
    },
    {
      name: "Amoeba Productions",
      description: "Centralized operational workflows for a major media production house, consolidating booking and asset management into a unified platform.",
      challenge: "Managing fragmented booking data and diverse media assets across multiple production pipelines.",
      result: "Reduced operational overhead by 40% through a custom-built ERP system and centralized digital asset management.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      image: "/images/4.png",
      url: "https://www.amoebaproductions.in"
    },
  ]

  return (
    <section id="work" className="relative w-full py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 text-center lg:text-left"
        >
          <span className="text-primary font-mono text-xs sm:text-sm tracking-widest uppercase">Portfolio of Impact</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 text-glow">Selected Case Studies</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base">
            A deep dive into complex problems solved through scalable architecture and user-centric engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {projects.map((project, index) => (
            <TiltCard key={project.name} index={index}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col h-full overflow-hidden"
                aria-label={`View ${project.name} case study`}
              >
                {/* Image Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent opacity-80" />

                  {/* Floating Tech Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-white font-mono uppercase tracking-tighter">Production</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors">{project.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] px-2 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-4 mt-auto">
                    <div className="bg-white/5 rounded-xl p-4 sm:p-5 border border-white/5 group-hover:border-white/10 transition-colors">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">The Challenge</p>
                      <p className="text-xs sm:text-sm text-slate-300 leading-snug">{project.challenge}</p>
                    </div>
                    <div className="bg-primary/5 rounded-xl p-4 sm:p-5 border border-primary/10 group-hover:border-primary/20 transition-colors">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 font-mono">Measurable Impact</p>
                      <p className="text-xs sm:text-sm text-slate-200 leading-snug font-medium italic">&quot;{project.result}&quot;</p>
                    </div>
                  </div>
                </div>
              </a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

const TiltCard = ({ children, index }: { children: React.ReactNode, index: number }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 })
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 })

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    x.set((clientX - left - width / 2) / 30)
    y.set((clientY - top - height / 2) / 30)
  }

  function onMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX: useMotionTemplate`${mouseY}deg`,
        rotateY: useMotionTemplate`${mouseX}deg`,
        transformStyle: "preserve-3d",
      }}
      className="glass-card rounded-3xl border border-white/5 overflow-hidden hover:border-primary/20 transition-colors shadow-2xl"
    >
      {children}
    </motion.div>
  )
}

export default Work
