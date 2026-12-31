'use client'

import React, { useEffect, useSyncExternalStore } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const emptySubscribe = () => () => {}

export default function CursorGlow() {
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    )
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    // Smooth out the movement
    const springConfig = { damping: 50, stiffness: 300 }
    const smoothX = useSpring(mouseX, springConfig)
    const smoothY = useSpring(mouseY, springConfig)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }

        window.addEventListener('mousemove', handleMouseMove, { passive: true })
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [mouseX, mouseY])

    if (!mounted) return null

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999]">
            <motion.div
                style={{
                    position: 'absolute',
                    left: smoothX,
                    top: smoothY,
                    width: '600px',
                    height: '600px',
                    translateX: '-50%',
                    translateY: '-50%',
                    background: 'radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    pointerEvents: 'none',
                }}
            />
        </div>
    )
}
