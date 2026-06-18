'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
    Github,
    Linkedin,
    Twitter,
    Mail,
    MessageSquare,
    FileDown,
    GraduationCap,
    Terminal,
    Layers,
    MapPin,
    Briefcase
} from 'lucide-react'

export default function About() {
    const socialLinks = [
        { href: "https://github.com/manaskumar9926", icon: Github, label: "GitHub", color: "hover:text-white hover:border-white/20 hover:bg-white/5" },
        { href: "https://www.linkedin.com/in/manas-kumar-6a831b1a0/", icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-500 hover:border-blue-500/20 hover:bg-blue-500/5" },
        { href: "https://x.com/kumarmanas2001", icon: Twitter, label: "Twitter", color: "hover:text-sky-400 hover:border-sky-400/20 hover:bg-sky-400/5" },
        { href: "mailto:manas@techsunset.com", icon: Mail, label: "Email", color: "hover:text-rose-500 hover:border-rose-500/20 hover:bg-rose-500/5" },
        { href: "https://wa.me/919217197294", icon: MessageSquare, label: "WhatsApp", color: "hover:text-green-500 hover:border-green-500/20 hover:bg-green-500/5" }
    ]

    return (
        <section id="about" className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-20 text-center sm:text-left">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-primary font-mono text-xs tracking-widest uppercase bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                        Overview
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
                        About & Background
                    </h2>
                </motion.div>
            </div>

            {/* Bento Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* 1. Bio Card - Span 2 on md & lg */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="md:col-span-2 p-8 sm:p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-xl flex flex-col justify-between group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div>
                        <div className="flex items-center gap-3 text-primary mb-6">
                            <Terminal className="w-5 h-5" />
                            <span className="text-xs font-mono tracking-widest uppercase">Specialization</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 leading-relaxed lg:leading-10">
                            Full Stack Developer specializing in Next.js, React.js, Node.js, NestJS, PostgreSQL, MongoDB, Redis, Docker and AWS.
                        </h3>
                        <p className="text-slate-400 text-lg leading-8 tracking-wide">
                            I build scalable web applications, REST APIs, and modern digital experiences using Next.js, React.js, Node.js, and cloud technologies. My focus is writing clean, maintainable code and delivering reliable solutions that scale.
                        </p>
                    </div>

                    <div className="mt-10 pt-6 border-t border-white/5 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-500 font-mono">
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary" /> Noida, India</span>
                        <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-primary" /> Techsunset (Remote)</span>
                    </div>
                </motion.div>

                {/* 2. Connections Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-xl flex flex-col justify-between group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div>
                        <h4 className="text-xl font-bold text-white mb-3">Connect Directly</h4>
                        <p className="text-slate-400 text-sm mb-8">Reach out via email, social, or chat networks.</p>

                        <div className="space-y-3">
                            {socialLinks.map((link, i) => {
                                const Icon = link.icon
                                return (
                                    <a
                                        key={i}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex items-center justify-between p-4 rounded-xl border border-white/5 bg-slate-950/35 text-slate-300 text-sm font-semibold transition-all ${link.color}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon className="w-4.5 h-4.5" />
                                            <span>{link.label}</span>
                                        </div>
                                        <span className="text-[10px] font-mono text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">Visit</span>
                                    </a>
                                )
                            })}
                        </div>
                    </div>
                </motion.div>

                {/* 3. Resume Widget */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-xl flex flex-col justify-between group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div>
                        <div className="h-10 w-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary mb-6">
                            <FileDown className="w-5 h-5" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Technical Resume</h4>
                        <p className="text-slate-400 text-sm mb-8 leading-relaxed">Download the technical resume of Manas Kumar for a detailed view of my career, full stack developer stack expertise, and professional background.</p>
                    </div>

                    <a
                        href="/images/Manas_Resume.pdf"
                        download
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-950 font-bold py-4 hover:bg-slate-200 transition-all active:scale-[0.98] text-sm shadow-lg shadow-white/5"
                    >
                        <FileDown className="w-4 h-4" />
                        Download PDF Resume
                    </a>
                </motion.div>

                {/* 4. Education Snapshot */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-xl flex flex-col justify-between group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div>
                        <div className="h-10 w-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary mb-6">
                            <GraduationCap className="w-5 h-5" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Education</h4>
                        <p className="text-slate-400 text-base mb-8">Academic background details.</p>

                        <div className="p-4 rounded-2xl bg-slate-950/40 border border-white/5">
                            <span className="text-[11px] font-mono text-primary font-bold uppercase tracking-wider block mb-1">B.Tech in Computer Science</span>
                            <span className="text-base sm:text-lg text-white font-bold block">Quantum University</span>
                            <span className="text-[11px] text-slate-500 font-mono block mt-1">Class of 2019 - 2023</span>
                        </div>
                    </div>
                </motion.div>

                {/* 5. Core Stack / Focus Snap */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-xl flex flex-col justify-between group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div>
                        <div className="h-10 w-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary mb-6">
                            <Layers className="w-5 h-5" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Core Workflow</h4>
                        <p className="text-slate-400 text-sm mb-8">Professional focus values and standards.</p>

                        <div className="space-y-3">
                            {["Clean Code & Testing", "Secure Authentication (JWT, OAuth)", "Production DevOps pipelines", "API Performance Tuning"].map((focus, i) => (
                                <div key={i} className="flex items-center gap-2.5 text-sm sm:text-base text-slate-300">
                                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                                    <span>{focus}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

            </div>

            {/* SEO Personal Branding Statement */}
            <div className="max-w-7xl mx-auto mt-16 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="p-6 sm:p-8 rounded-3xl border border-white/5 bg-slate-900/20 backdrop-blur-xl relative overflow-hidden group text-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 opacity-50 pointer-events-none" />
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-4xl mx-auto relative z-10 font-normal">
                        Manas Kumar is a Full Stack Developer based in Noida, India, specializing in Next.js, React.js, Node.js and modern web application development.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
