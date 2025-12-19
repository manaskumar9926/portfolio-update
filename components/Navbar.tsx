'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import NestJSLogo from './NestJSLogo'
import { cn } from '@/lib/utils' // Assuming utils exists, or I will use clsx/tailwind-merge directly if not.
// Use clsx and tailwind-merge directly if utils not found?
// I'll check lib first.

const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#resume', label: 'Resume' },
    { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
    const [activeSection, setActiveSection] = useState('home')
    const [scrolled, setScrolled] = useState(false)

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll, { passive: true })

        // Intersection Observer for Scroll Spy
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        }

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id)
                }
            })
        }

        const observer = new IntersectionObserver(observerCallback, observerOptions)
        const sections = ['home', 'about', 'work', 'resume', 'contact']
        sections.forEach(id => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })

        return () => {
            window.removeEventListener('scroll', handleScroll)
            observer.disconnect()
        }
    }, [])

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault()
        const targetId = href.replace('#', '')
        const elem = document.getElementById(targetId)
        elem?.scrollIntoView({
            behavior: 'smooth'
        })
        setIsMenuOpen(false)
    }

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={cn(
                "fixed top-4 inset-x-4 md:left-1/2 md:-translate-x-1/2 md:w-max md:max-w-2xl z-50 transition-all duration-500 rounded-2xl md:rounded-full",
                scrolled || isMenuOpen
                    ? "glass px-4 py-2 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] border-white/10 backdrop-blur-xl"
                    : "bg-transparent px-6 py-4"
            )}
        >
            <div className="flex items-center justify-between md:justify-start md:gap-6">
                <Link
                    href="#home"
                    onClick={(e) => handleClick(e, '#home')}
                    className="flex items-center gap-2 group"
                    aria-label="Manas Kumar Portfolio Home"
                >
                    <NestJSLogo className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                    <span className="font-bold tracking-tighter text-lg text-white group-hover:text-primary transition-colors">NEST<span className="text-primary tracking-normal group-hover:text-white">JS</span></span>
                </Link>

                <div className="h-4 w-px bg-white/10 hidden md:block" />

                {/* Desktop Nav */}
                <ul className="hidden md:flex items-center gap-1 md:gap-2 text-xs md:text-sm font-medium">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href.replace('#', '')
                        return (
                            <li key={link.href} className="relative px-1">
                                <Link
                                    href={link.href}
                                    onClick={(e) => handleClick(e, link.href)}
                                    className={cn(
                                        "relative z-10 px-3 py-1.5 block transition-all duration-300 rounded-full",
                                        isActive ? "text-white" : "text-slate-400 hover:text-white"
                                    )}
                                >
                                    {link.label}
                                </Link>
                                {isActive && (
                                    <motion.div
                                        layoutId="active-nav-pill"
                                        className="absolute inset-0 bg-primary/20 border border-primary/30 rounded-full -z-0"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    >
                                        <div className="absolute inset-0 bg-primary blur-sm opacity-20" />
                                    </motion.div>
                                )}
                            </li>
                        )
                    })}
                </ul>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden p-2 text-white hover:text-primary transition-colors"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                >
                    <div className="w-6 h-5 relative flex flex-col justify-between">
                        <motion.span
                            animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                            className="w-full h-0.5 bg-current rounded-full origin-left"
                        />
                        <motion.span
                            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="w-full h-0.5 bg-current rounded-full"
                        />
                        <motion.span
                            animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                            className="w-full h-0.5 bg-current rounded-full origin-left"
                        />
                    </div>
                </button>
            </div>

            {/* Mobile Nav Links */}
            {isMenuOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="md:hidden overflow-hidden"
                >
                    <ul className="flex flex-col gap-2 py-4 border-t border-white/10 mt-2">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.replace('#', '')
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        onClick={(e) => handleClick(e, link.href)}
                                        className={cn(
                                            "block px-4 py-3 rounded-xl transition-all",
                                            isActive
                                                ? "bg-primary/10 text-primary border border-primary/20"
                                                : "text-slate-400 hover:text-white hover:bg-white/5"
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </motion.div>
            )}
        </motion.nav>
    )
}

