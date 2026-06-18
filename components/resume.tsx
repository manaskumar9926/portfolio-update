'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Award, CheckCircle2 } from 'lucide-react'

const experience = {
    title: "Full Stack Developer",
    company: "Techsunset",
    duration: "Aug 2022 – Present",
    location: "Noida, India",
    responsibilities: [
        "As a Full Stack Developer, develop and maintain scalable web applications using Next.js, React.js, Node.js, and Express.js.",
        "Design and build RESTful APIs and backend services.",
        "Work with MongoDB, PostgreSQL, Prisma, and Redis.",
        "Implement authentication, authorization, and security best practices.",
        "Integrate third-party APIs and cloud services.",
        "Optimize application performance and user experience.",
        "Collaborate with team members on feature development and bug fixes.",
        "Deploy and maintain production applications."
    ],
    achievements: [
        "Delivered multiple full-stack web applications.",
        "Improved application performance and maintainability.",
        "Built responsive and SEO-friendly user interfaces.",
        "Contributed to backend architecture and database design."
    ]
}

const education = {
    degree: "B.Tech in Computer Science",
    school: "Quantum University",
    duration: "2019 - 2023",
    description: "Acquired deep foundations in object-oriented programming, data structures, cloud integrations, and core database management concepts."
}

export default function Resume() {
    return (
        <section id="resume" className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 bg-transparent">
            <div className="max-w-5xl mx-auto">

                {/* Section Header */}
                <div className="mb-20 text-center sm:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary font-mono text-xs tracking-widest uppercase bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                            Career History
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                            Experience & Education
                        </h2>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* Experience Timeline - 8 cols */}
                    <div className="lg:col-span-8 space-y-10">
                        <div className="flex items-center gap-3 text-white mb-6">
                            <Briefcase className="w-5 h-5 text-primary" />
                            <h3 className="text-xl sm:text-2xl font-bold">Professional Experience</h3>
                        </div>

                        <div className="relative border-l border-white/10 pl-6 sm:pl-10 ml-2.5 space-y-16">
                            {/* Experience Block */}
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="relative"
                            >
                                {/* Timeline Indicator node */}
                                <span className="absolute -left-[31px] sm:-left-[41px] top-2.5 w-4 h-4 rounded-full bg-primary border-4 border-slate-950 flex items-center justify-center shadow-lg shadow-primary/20" />

                                <div className="p-8 lg:p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-xl group relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-white/5">
                                        <div>
                                            <h4 className="text-2xl font-extrabold text-white group-hover:text-primary transition-colors duration-300 flex flex-wrap items-center gap-2.5">
                                                <span>{experience.title}</span>
                                                <span className="text-[10px] px-2.5 py-1 rounded bg-primary/10 border border-primary/20 text-primary font-semibold font-mono tracking-wide">
                                                    Since Aug 2022
                                                </span>
                                            </h4>
                                            <p className="text-primary font-semibold text-xl mt-2">{experience.company}</p>
                                        </div>
                                        <div className="sm:text-right text-sm sm:text-base text-slate-400 font-mono">
                                            <p className="text-white font-semibold">{experience.duration}</p>
                                            <p className="mt-1">{experience.location}</p>
                                        </div>
                                    </div>

                                    {/* Responsibilities */}
                                    <div className="mb-10">
                                        <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-6">Responsibilities</p>
                                        <ul className="space-y-4">
                                            {experience.responsibilities.map((res, i) => (
                                                <li key={i} className="flex gap-3 text-slate-300 text-base lg:text-lg leading-relaxed lg:leading-8">
                                                    <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                                                    <span>{res}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Achievements */}
                                    <div>
                                        <p className="text-xs font-mono font-bold text-primary uppercase tracking-widest mb-6 flex items-center gap-2">
                                            <Award className="w-4 h-4" /> Key Accomplishments
                                        </p>
                                        <ul className="grid grid-cols-1 gap-4">
                                            {experience.achievements.map((ach, i) => (
                                                <li key={i} className="flex gap-3 p-4 rounded-xl bg-slate-950/40 border border-white/5 text-slate-300 text-base lg:text-lg leading-relaxed lg:leading-8">
                                                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-1" />
                                                    <span>{ach}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Education - 4 cols */}
                    <div className="lg:col-span-4 space-y-10">
                        <div className="flex items-center gap-3 text-white mb-6">
                            <GraduationCap className="w-5 h-5 text-primary" />
                            <h3 className="text-xl sm:text-2xl font-bold">Education</h3>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="p-8 sm:p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-xl relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest block mb-2">{education.duration}</span>
                            <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                                {education.degree}
                            </h4>
                            <p className="text-slate-300 font-semibold text-sm sm:text-base mt-2 mb-6">{education.school}</p>
                            <p className="text-slate-400 text-sm sm:text-base leading-relaxed lg:leading-7 border-t border-white/5 pt-6">
                                {education.description}
                            </p>
                        </motion.div>
                    </div>

                </div>

            </div>
        </section>
    )
}
