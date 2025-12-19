'use client'

import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
    return (
        <section id="about" className="py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass-card p-6 sm:p-8 md:p-12 rounded-[32px] sm:rounded-[40px] border-white/5 relative"
                >
                    {/* Subtle Glow */}
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6 sm:mb-8 text-glow">
                        Building for Impact
                    </h2>

                    <div className="space-y-4 sm:space-y-6 text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
                        <p>
                            I architect resilient systems and ship high-performance user experiences. With over <span className="text-primary font-semibold">3 years of production-grade experience</span>, I bridge the gap between complex technical problems and elegant, scalable solutions.
                        </p>
                        <p>
                            From optimizing <span className="text-white font-medium">high-velocity e-commerce engines</span> to engineering <span className="text-white font-medium">complex browser-based 3D design tools</span>, my focus is always on measurable impact and technical excellence.
                        </p>
                        <p className="text-muted-foreground text-sm sm:text-base italic border-t border-white/5 pt-4 sm:pt-6">
                            Dedicated to Node.js, Next.js, and Cloud Infrastructure at scale. Confident in architecture. Intentional in code.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
