'use client'

import React, { useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

const emptySubscribe = () => () => {}

export default function WhatsAppButton() {
    const pathname = usePathname()
    const mounted = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    )
    const whatsappNumber = "919217197294"
    const whatsappUrl = `https://wa.me/${whatsappNumber}`

    if (!mounted || pathname?.startsWith('/admin')) return null

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-emerald-500 text-white rounded-full shadow-[0_8px_32px_rgba(16,185,129,0.3)] hover:shadow-[0_12px_40px_rgba(16,185,129,0.5)] transition-shadow duration-300 md:w-16 md:h-16"
        >
            <FaWhatsapp className="text-2xl md:text-3xl" />

            {/* Subtle outer pulsing ring */}
            <motion.div
                animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full border border-emerald-500 -z-10"
            />
        </motion.a>
    )
}
