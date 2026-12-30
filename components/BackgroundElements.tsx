'use client'

import React, { useSyncExternalStore } from 'react'

const emptySubscribe = () => () => {}

export default function BackgroundElements() {
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    )

    if (!mounted) return null

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-20 select-none bg-black">
            {/* Subtle Dotted Grid Pattern with very low opacity */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:32px_32px]" />

            {/* Ambient washes (no visible blobs/circles) */}
            {/* Top Left: Indigo (4% opacity, extremely high blur) */}
            <div className="absolute -top-[15%] -left-[15%] w-[50vw] h-[50vw] bg-indigo-600/[0.04] blur-[220px] rounded-full" />

            {/* Middle Right: Purple (4% opacity, extremely high blur) */}
            <div className="absolute top-[35%] -right-[15%] w-[60vw] h-[60vw] bg-purple-600/[0.04] blur-[240px] rounded-full" />

            {/* Bottom Left: Cyan (4% opacity, extremely high blur) */}
            <div className="absolute -bottom-[15%] -left-[15%] w-[50vw] h-[50vw] bg-cyan-500/[0.04] blur-[220px] rounded-full" />
        </div>
    )
}
