'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Monitor, Cpu, Database, Cloud } from 'lucide-react'

const skillCategories = [
    {
        title: "Frontend Stack",
        icon: Monitor,
        skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux", "Three.js"],
        gradient: "from-indigo-500/10 to-purple-500/10",
        borderHover: "hover:border-indigo-500/30"
    },
    {
        title: "Backend Services",
        icon: Cpu,
        skills: ["Node.js", "Express.js", "NestJS", "REST/GraphQL", "APIs Design", "Microservices"],
        gradient: "from-red-500/10 to-orange-500/10",
        borderHover: "hover:border-red-500/30"
    },
    {
        title: "Database Systems",
        icon: Database,
        skills: ["MongoDB", "PostgreSQL", "Redis", "Prisma", "SQL", "Mongoose"],
        gradient: "from-emerald-500/10 to-teal-500/10",
        borderHover: "hover:border-emerald-500/30"
    },
    {
        title: "Cloud & DevOps",
        icon: Cloud,
        skills: ["AWS (EC2, S3, RDS)", "Docker", "Kubernetes", "CI/CD Pipelines", "Vercel", "Linux Systems"],
        gradient: "from-indigo-500/10 to-purple-500/10",
        borderHover: "hover:border-indigo-500/30"
    }
]

export default function SkillsGrid() {
    return (
        <section id="skills" className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 bg-transparent">
            <div className="max-w-7xl mx-auto">

                {/* Section Title */}
                <div className="mb-16 text-center sm:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary font-mono text-xs tracking-widest uppercase bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                            Expertise
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                            Technical Skills
                        </h2>
                        <p className="text-slate-400 mt-4 max-w-2xl text-sm sm:text-base leading-relaxed">
                            A breakdown of the programming languages, framework ecosystems, and infrastructure environments I work with daily.
                        </p>
                    </motion.div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
                    {skillCategories.map((category, idx) => {
                        const Icon = category.icon
                        return (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className={`p-8 sm:p-10 rounded-3xl bg-slate-900/40 border border-white/5 ${category.borderHover} transition-all duration-300 backdrop-blur-xl group relative overflow-hidden`}
                            >
                                {/* Background Gradient Orb */}
                                <div className={`absolute -right-10 -top-10 w-36 h-36 bg-gradient-to-br ${category.gradient} blur-2xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                                <div className="flex items-center gap-3.5 mb-8">
                                    <div className="h-10 w-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary group-hover:border-primary/30 transition-colors duration-300">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                                        {category.title}
                                    </h3>
                                </div>

                                <div className="flex flex-wrap gap-2.5">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-4 py-2 rounded-xl bg-slate-950/60 border border-white/5 hover:border-white/20 text-base text-slate-300 hover:text-white transition-all cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

            </div>
        </section>
    )
}
