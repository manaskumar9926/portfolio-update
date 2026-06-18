'use client'

import Image from 'next/image'
import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const projects = [
    {
        name: "FlowerAura",
        description: "Architected a high-performance e-commerce engine for India's leading florist, focusing on real-time inventory synchronization.",
        problem: "Real-time logistics synchronization and checkout latency for millions of SKUs across 400+ cities.",
        solution: "Designed distributed message-queue architecture handling peak scaling with sub-second API speeds.",
        tech: ["Next.js", "Node.js", "MongoDB", "AWS"],
        image: "/images/1.png",
        url: "https://www.floweraura.com",
        github: "https://github.com/manaskumar9926"
    },
    {
        name: "Livspace",
        description: "Engineered a browser-based 3D design ecosystem, bridging the gap between digital interior design and physical fulfillment.",
        problem: "In-browser rendering of high-fidelity 3D interior design assets without dragging UI performance.",
        solution: "Optimized WebGL pipelines and asset compression, increasing designer layout speeds by 30%.",
        tech: ["React", "Three.js", "Redux", "Node.js"],
        image: "/images/2.png",
        url: "https://www.livspace.com",
        github: "https://github.com/manaskumar9926"
    },
    {
        name: "Ugaoo",
        description: "Designed a performance-first digital journey for plant care, transforming traditional nursery operations into a modern D2C experience.",
        problem: "Fragmented nursery catalogs and legacy commerce pipelines slowing customer loyalty and retention.",
        solution: "Shipped a headless Next.js solution with custom scheduler API, boosting customer retention by 25%.",
        tech: ["Next.js", "Tailwind", "Mongoose", "AWS"],
        image: "/images/3.png",
        url: "https://www.ugaoo.com",
        github: "https://github.com/manaskumar9926"
    },
    {
        name: "Amoeba Productions",
        description: "Centralized operational workflows for a major media production house, consolidating booking and asset management.",
        problem: "Scattered media assets and siloed scheduling operations across fragmented booking routes.",
        solution: "Centralized bookings and digital assets within a single, secure React-based ERP portal.",
        tech: ["React", "Node.js", "MongoDB", "Express"],
        image: "/images/4.png",
        url: "https://www.amoebaproductions.in",
        github: "https://github.com/manaskumar9926"
    },
]

export default function Work() {
    return (
        <section id="work" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-slate-950/40">
            <div className="max-w-7xl mx-auto">
                {/* Section Title */}
                <div className="mb-12 text-center sm:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-primary font-mono text-xs tracking-widest uppercase bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                            Case Studies
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                            Selected Projects
                        </h2>
                        <p className="text-slate-400 mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
                            Factual summary of systems and applications engineered for production. Easy to scan in 30 seconds.
                        </p>
                    </motion.div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                    {projects.map((project, idx) => (
                        <ProjectCard key={project.name} project={project} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="group rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] hover:shadow-primary/5 overflow-hidden backdrop-blur-xl flex flex-col h-full shadow-md"
        >
            {/* 1. Project Screenshot (Visually dominant aspect-[1.6/1]) */}
            <div className="relative aspect-[1.6/1] w-full overflow-hidden bg-slate-950 border-b border-white/5">
                <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    loading="lazy"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 rounded bg-slate-950/90 border border-white/10 text-[10px] text-white font-mono uppercase tracking-wider">
                        Production
                    </span>
                </div>
            </div>

            {/* Content Body */}
            <div className="p-8 sm:p-10 flex flex-col flex-grow justify-between">
                <div>
                    {/* 2. Project Name */}
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                        {project.name}
                    </h3>

                    {/* 3. Tech Stack Badges (placed above description for improved visual hierarchy) */}
                    <div className="flex flex-wrap gap-2 mb-5">
                        {project.tech.map((t) => (
                            <span key={t} className="text-xs sm:text-sm px-3 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 font-mono">
                                {t}
                            </span>
                        ))}
                    </div>

                    {/* 4. Short Summary */}
                    <p className="text-slate-400 text-base lg:text-lg leading-relaxed lg:leading-8 mb-6">
                        {project.description}
                    </p>

                    {/* 5. Key Features: Problem & Solution (factual data preserved) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                            <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">Problem Solved</span>
                            <p className="text-sm text-slate-300 leading-relaxed">{project.problem}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                            <span className="text-[10px] font-mono font-semibold text-primary uppercase tracking-wider block mb-1.5">Solution Implemented</span>
                            <p className="text-sm text-slate-200 leading-relaxed font-medium italic font-serif">"{project.solution}"</p>
                        </div>
                    </div>
                </div>

                {/* 6. Action Buttons */}
                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/5">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-900 border border-white/10 text-white font-semibold py-3.5 transition-all text-sm sm:text-base active:scale-[0.98]"
                    >
                        <Github className="w-4.5 h-4.5" />
                        <span>Source Profile</span>
                    </a>

                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-950 font-bold py-3.5 hover:bg-slate-200 transition-all text-sm sm:text-base active:scale-[0.98]"
                    >
                        <ExternalLink className="w-4.5 h-4.5" />
                        <span>Live Demo</span>
                    </a>
                </div>
            </div>
        </motion.div>
    )
}
