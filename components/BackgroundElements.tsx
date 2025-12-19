'use client'

import React from 'react'
import { motion } from 'framer-motion'

const techElements = [
    { text: 'MongoDB', top: '15%', left: '10%', delay: 0 },
    { text: 'Express', top: '25%', right: '15%', delay: 2 },
    { text: 'React', top: '45%', left: '5%', delay: 1 },
    { text: 'Node.js', top: '65%', right: '10%', delay: 3 },
    { text: 'NestJS', top: '80%', left: '15%', delay: 0.5 },
    { text: 'AWS', top: '10%', right: '25%', delay: 4 },
    { text: 'Docker', top: '55%', right: '5%', delay: 1.5 },
    { text: 'Redis', top: '90%', right: '20%', delay: 2.5 },
    { text: '{ }', top: '35%', left: '20%', delay: 5, isSymbol: true },
    { text: '</>', top: '75%', right: '30%', delay: 6, isSymbol: true },
    { text: '_', top: '50%', right: '40%', delay: 7, isSymbol: true },
]

export default function BackgroundElements() {
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-20 select-none">
            {techElements.map((item, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: [0.03, 0.08, 0.03],
                        y: [0, -20, 0],
                        x: [0, 10, 0]
                    }}
                    transition={{
                        duration: 8 + Math.random() * 4,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: "easeInOut"
                    }}
                    className="absolute font-mono whitespace-nowrap"
                    style={{
                        top: item.top,
                        left: item.left,
                        right: item.right,
                        fontSize: item.isSymbol ? '4rem' : '1.5rem',
                        fontWeight: item.isSymbol ? 'bold' : 'normal',
                        color: 'white',
                        filter: 'blur(1px)',
                    }}
                >
                    {item.text}
                </motion.div>
            ))}

            {/* Mesh Gradients */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(56,189,248,0.03)_0%,_transparent_50%)]" />
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,_rgba(139,92,246,0.03)_0%,_transparent_50%)]" />
        </div>
    )
}
