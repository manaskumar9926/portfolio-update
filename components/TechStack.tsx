'use client'

import React from 'react'
import { motion } from 'framer-motion'
import NestJSLogo from './NestJSLogo'
import {
    Cpu,
    Database,
    Terminal,
    Cloud,
    Container,
    FileCode2,
    Server,
    Globe
} from 'lucide-react'

// Tech stacks with custom brands and inline SVGs/Lucide fallbacks
const techStackList = [
    {
        name: "Next.js",
        color: "group-hover:text-white group-hover:border-white/20 group-hover:bg-white/5",
        icon: (props: React.SVGProps<SVGSVGElement>) => (
            <svg viewBox="0 0 180 180" className={props.className} fill="currentColor">
                <path d="M141.4 122.9L64.9 31.2c-2.3 0-4.3 1.8-4.3 4.1v109.4c0 2.3 1.9 4.1 4.1 4.1h7.7c2.3 0 4.1-1.9 4.1-4.1V58.7l65.8 77.9c1 .9 2.5 1.4 3.8 1.4h4.1c2.3 0 4.1-1.9 4.1-4.1V35.3c0-2.3-1.9-4.1-4.1-4.1h-7.7c-2.3 0-4.1 1.9-4.1 4.1v76.8c0 3.7.8 7.3.8 10.8z" />
            </svg>
        )
    },
    {
        name: "React",
        color: "group-hover:text-cyan-400 group-hover:border-cyan-400/20 group-hover:bg-cyan-400/5",
        icon: (props: React.SVGProps<SVGSVGElement>) => (
            <svg viewBox="-11.5 -10.23174 23 20.46348" className={props.className} fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                <g stroke="currentColor">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </g>
            </svg>
        )
    },
    {
        name: "Node.js",
        color: "group-hover:text-emerald-500 group-hover:border-emerald-500/20 group-hover:bg-emerald-500/5",
        icon: Server
    },
    {
        name: "Express.js",
        color: "group-hover:text-slate-300 group-hover:border-slate-300/20 group-hover:bg-slate-300/5",
        icon: Terminal
    },
    {
        name: "NestJS",
        color: "group-hover:text-red-500 group-hover:border-red-500/20 group-hover:bg-red-500/5",
        icon: NestJSLogo
    },
    {
        name: "MongoDB",
        color: "group-hover:text-emerald-500 group-hover:border-emerald-500/20 group-hover:bg-emerald-500/5",
        icon: Database
    },
    {
        name: "PostgreSQL",
        color: "group-hover:text-blue-400 group-hover:border-blue-400/20 group-hover:bg-blue-400/5",
        icon: (props: React.SVGProps<SVGSVGElement>) => (
            <svg viewBox="0 0 128 128" className={props.className} fill="currentColor">
                <path d="M90.8 19.3c-2.3-5.3-7.5-8.9-13.6-9-6.3-.1-12 3.1-15 8.1-1-1.7-2.6-3-4.5-3.8-3.4-1.3-7.2-1.1-10.4.7-2.5 1.4-4.5 3.6-5.8 6.2-1.8-1-3.9-1.5-6.1-1.5-6.4 0-11.8 4.7-12.7 11-.1.4-.1.8-.1 1.2 0 4.1 1.9 7.9 5.2 10.4l1.2.9c-.3 1.9-.3 3.8-.1 5.8.5 4.8 2.6 9.3 5.9 12.8 1 1 2.1 2 3.3 2.8 1.1 1.9 2.8 3.5 4.8 4.6 3 1.6 6.5 2.1 9.9 1.4.9-.2 1.8-.5 2.7-.9 2 1.8 4.5 2.8 7.2 2.8 5.7 0 10.4-4.3 11-9.9v-.7c1.7.3 3.5.3 5.2-.1 4.8-.9 9-3.7 11.8-7.7 2.1-3.1 3.2-6.7 3.2-10.5 0-7.3-4.3-13.9-10.9-16.7 1.6-2.5 2.4-5.4 2.4-8.4.1-3.5-1.1-6.9-3.2-9.6zm-13.6 6c3.8.1 7 2.2 8.5 5.5 1.5 3.3 1 7.2-1.3 10-1.8 2.2-4.6 3.4-7.5 3.4H74c-4.9 0-8.9-4-8.9-8.9s4-8.9 8.9-8.9c1.1 0 2.2.3 3.2.9z" />
            </svg>
        )
    },
    {
        name: "Prisma",
        color: "group-hover:text-cyan-500 group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5",
        icon: FileCode2
    },
    {
        name: "Redis",
        color: "group-hover:text-red-500 group-hover:border-red-500/20 group-hover:bg-red-500/5",
        icon: Cpu
    },
    {
        name: "Docker",
        color: "group-hover:text-sky-400 group-hover:border-sky-400/20 group-hover:bg-sky-400/5",
        icon: Container
    },
    {
        name: "AWS",
        color: "group-hover:text-amber-500 group-hover:border-amber-500/20 group-hover:bg-amber-500/5",
        icon: Cloud
    },
    {
        name: "TypeScript",
        color: "group-hover:text-blue-500 group-hover:border-blue-500/20 group-hover:bg-blue-500/5",
        icon: Globe
    }
]

export default function TechStack() {
    return (
        <section className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden relative border-t border-white/5">
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-20 text-center sm:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary font-mono text-xs tracking-widest uppercase bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                            Tech Stack
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                            Core Technologies
                        </h2>
                    </motion.div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8">
                    {techStackList.map((tech, idx) => {
                        const Icon = tech.icon
                        return (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.05 }}
                                className="group relative"
                            >
                                <div className={`flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-white/5 transition-all duration-300 ${tech.color} backdrop-blur-xl h-36`}>
                                    <Icon className="w-10 h-10 mb-3 text-slate-400 group-hover:scale-110 transition-all duration-300" />
                                    <span className="text-sm sm:text-base font-semibold text-slate-400 group-hover:text-white transition-colors duration-300">
                                        {tech.name}
                                    </span>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
