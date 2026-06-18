'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Github, Linkedin, Twitter, Download, ArrowRight, Mail } from 'lucide-react'

export default function Hero() {
    const handleScroll = (id: string) => {
        const elem = document.getElementById(id)
        if (elem) {
            const offset = 80
            const bodyRect = document.body.getBoundingClientRect().top
            const elemRect = elem.getBoundingClientRect().top
            const elemPosition = elemRect - bodyRect
            const offsetPosition = elemPosition - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
        }
    }

    return (
        <section id="home" className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden py-32 px-4 sm:px-6 lg:px-8 bg-transparent">
            {/* Soft Ambient Visual Elements */}
            <div className="absolute inset-0 bg-transparent -z-10" />

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">

                {/* Left Block: Intro & CTAs */}
                <div className="lg:col-span-7 flex flex-col text-center lg:text-left items-center lg:items-start order-2 lg:order-1">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.05 }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-3 tracking-tight"
                    >
                        Manas Kumar
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono tracking-wider mb-8"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        Full Stack Developer
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-200 leading-[1.2] mb-4 tracking-tight"
                    >
                        Building Scalable <span className="text-primary bg-clip-text bg-gradient-to-r from-primary to-cyan-400">Web Applications</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.18 }}
                        className="text-sm sm:text-base font-mono text-slate-400 tracking-wider mb-8 uppercase"
                    >
                        Full Stack Developer based in Noida, India.
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg sm:text-xl lg:text-2xl text-slate-400 max-w-3xl mb-12 leading-relaxed lg:leading-9 font-normal"
                    >
                        Full Stack Developer focused on building scalable web applications using Next.js, React.js, Node.js, AWS and modern backend architectures.
                    </motion.p>

                    {/* Action buttons CTA Trio */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start mb-12"
                    >
                        {/* 1. View Projects */}
                        <button
                            onClick={() => handleScroll('work')}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold transition-all hover:bg-slate-200 active:scale-[0.98] text-sm shadow-lg shadow-white/5"
                        >
                            <span>View Projects</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>

                        {/* 2. Download Resume */}
                        <a
                            href="/images/Manas_Resume.pdf"
                            download
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 text-white font-bold transition-all hover:bg-white/10 hover:border-white/20 active:scale-[0.98] text-sm backdrop-blur"
                        >
                            <Download className="w-4 h-4" />
                            <span>Download Resume</span>
                        </a>

                        {/* 3. Contact Me */}
                        <button
                            onClick={() => handleScroll('contact')}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-primary/20 bg-primary/10 text-primary font-bold transition-all hover:bg-primary/20 hover:border-primary/30 active:scale-[0.98] text-sm"
                        >
                            <Mail className="w-4 h-4" />
                            <span>Contact Me</span>
                        </button>
                    </motion.div>

                    {/* Stats badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
                        className="flex flex-wrap gap-3 mb-10 justify-center lg:justify-start"
                    >
                        <div className="px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-md text-xs font-semibold text-slate-300 flex items-center gap-2 shadow-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            <span>3.9+ Years Experience</span>
                        </div>
                        <div className="px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-md text-xs font-semibold text-slate-300 flex items-center gap-2 shadow-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                            <span>Full Stack Developer</span>
                        </div>
                        <div className="px-4 py-2.5 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-md text-xs font-semibold text-slate-300 flex items-center gap-2 shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span>Available for Opportunities</span>
                        </div>
                    </motion.div>

                    {/* Quick Socials */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex items-center gap-6 border-t border-white/5 pt-8 w-full sm:w-auto justify-center lg:justify-start"
                    >
                        <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Connect</span>
                        <div className="flex gap-4">
                            <SocialIcon href="https://github.com/manaskumar9926" icon={Github} ariaLabel="GitHub Profile" />
                            <SocialIcon href="https://www.linkedin.com/in/manas-kumar-6a831b1a0/" icon={Linkedin} ariaLabel="LinkedIn Profile" />
                            <SocialIcon href="https://x.com/kumarmanas2001" icon={Twitter} ariaLabel="Twitter Profile" />
                        </div>
                    </motion.div>
                </div>

                {/* Right Block: Premium Image Container */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[4/5]"
                    >
                        {/* Glow Behind Image - Subtle, non-flashy */}
                        <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/5 to-transparent blur-[40px] rounded-3xl opacity-60 pointer-events-none" />

                        {/* Outer Frame with Subdued Glass Effect & subtle shadow */}
                        <div className="w-full h-full rounded-[32px] border border-white/5 bg-slate-900/30 p-3 shadow-md overflow-hidden group transition-all duration-300">
                            {/* Inner Image Wrapper */}
                            <div className="w-full h-full rounded-2xl overflow-hidden relative border border-white/5 bg-slate-950">
                                <Image
                                    src="/images/photo.png"
                                    alt="Manas Kumar"
                                    fill
                                    priority
                                    unoptimized
                                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                                    sizes="(max-width: 768px) 340px, 400px"
                                />
                                <div className="absolute inset-0 bg-slate-950/20" />

                                {/* Float Tag overlay */}
                                <div className="absolute bottom-4 left-4 right-4 py-3 px-4 rounded-xl border border-white/5 bg-slate-950/80 backdrop-blur-md flex items-center justify-between text-xs text-white shadow-sm">
                                    <div className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="font-semibold">Available for Work</span>
                                    </div>
                                    <span className="text-slate-400 font-mono">Noida, IN</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>

            {/* Recruiter Trust Strip */}
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-16 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    className="w-full border border-white/5 bg-slate-900/30 backdrop-blur-xl rounded-2xl py-4 px-6 md:px-8 shadow-lg shadow-black/40"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 text-slate-300 text-xs sm:text-sm font-medium text-center md:text-left">
                        <div className="flex items-center gap-2">
                            <span className="text-base">📍</span>
                            <span>Noida, India</span>
                        </div>
                        <div className="hidden md:block h-4 w-px bg-white/10" />
                        <div className="flex items-center gap-2">
                            <span className="text-base">💼</span>
                            <span>Full Stack Developer at Techsunset</span>
                        </div>
                        <div className="hidden md:block h-4 w-px bg-white/10" />
                        <div className="flex items-center gap-2">
                            <span className="text-base">🎓</span>
                            <span>B.Tech CSE - Quantum University</span>
                        </div>
                        <div className="hidden md:block h-4 w-px bg-white/10" />
                        <div className="flex items-center gap-2">
                            <span className="text-base">🚀</span>
                            <span>3.9+ Years Experience</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

function SocialIcon({
    href,
    icon: Icon,
    ariaLabel,
}: {
    href: string
    icon: any
    ariaLabel: string
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-slate-900/40 text-slate-400 hover:text-white hover:border-white/20 transition-all hover:-translate-y-0.5"
        >
            <Icon className="w-4 h-4" />
        </a>
    )
}
