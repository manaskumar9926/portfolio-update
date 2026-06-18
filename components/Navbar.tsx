'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import NestJSLogo from './NestJSLogo'
import { cn } from '@/lib/utils'
import { Home, User, Briefcase, FileText, Mail, Menu, X } from 'lucide-react'

const navLinks = [
    { href: '#home', label: 'Home', icon: Home },
    { href: '#about', label: 'About', icon: User },
    { href: '#work', label: 'Work', icon: Briefcase },
    { href: '#resume', label: 'Resume', icon: FileText },
    { href: '#contact', label: 'Contact', icon: Mail },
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
            rootMargin: '-30% 0px -60% 0px',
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
        if (elem) {
            const offset = 80 // offset for floating navbar
            const bodyRect = document.body.getBoundingClientRect().top
            const elemRect = elem.getBoundingClientRect().top
            const elemPosition = elemRect - bodyRect
            const offsetPosition = elemPosition - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
        }
        setIsMenuOpen(false)
    }

    return (
        <header className="fixed top-5 left-0 w-full z-50 px-4 sm:px-6 select-none">
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={cn(
                    "mx-auto w-full max-w-4xl rounded-2xl border transition-all duration-300",
                    scrolled || isMenuOpen
                        ? "bg-slate-950/70 border-white/10 backdrop-blur-xl shadow-[0_24px_50px_-12px_rgba(0,0,0,0.7)]"
                        : "bg-slate-950/20 border-white/5 backdrop-blur-sm shadow-none"
                )}
            >
                <div className="flex items-center justify-between px-4 sm:px-6 py-3">
                    {/* Logo Section */}
                    <Link
                        href="#home"
                        onClick={(e) => handleClick(e, '#home')}
                        className="flex items-center gap-2.5 group focus:outline-none"
                        aria-label="Manas Kumar Portfolio Home"
                    >
                        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 border border-white/10 group-hover:border-primary/50 transition-colors duration-300">
                            <NestJSLogo className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <span className="font-bold tracking-tight text-sm text-white group-hover:text-primary transition-colors">
                            MANAS<span className="text-primary group-hover:text-white">.DEV</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <nav className="hidden md:flex items-center gap-1 bg-slate-950/40 border border-white/5 rounded-full p-1">
                        {navLinks.map((link) => {
                            const LinkIcon = link.icon
                            const isActive = activeSection === link.href.replace('#', '')
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleClick(e, link.href)}
                                    className={cn(
                                        "relative flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 focus:outline-none",
                                        isActive ? "text-white" : "text-slate-400 hover:text-white"
                                    )}
                                >
                                    <LinkIcon className="w-3.5 h-3.5" />
                                    <span>{link.label}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-dock-pill"
                                            className="absolute inset-0 bg-white/10 border border-white/10 rounded-full -z-10"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden md:block">
                        <Link
                            href="#contact"
                            onClick={(e) => handleClick(e, '#contact')}
                            className="inline-flex items-center justify-center rounded-xl bg-white text-slate-950 hover:bg-slate-200 text-xs font-semibold px-4 py-2 transition-all active:scale-[0.98] border border-white/10"
                        >
                            Let's Connect
                        </Link>
                    </div>

                    {/* Mobile Menu Action Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-xl bg-slate-900 border border-white/10 text-white hover:text-primary transition-colors focus:outline-none"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Dropdown Panel */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="md:hidden border-t border-white/10 overflow-hidden bg-slate-950/95 rounded-b-2xl"
                        >
                            <ul className="flex flex-col gap-1 p-4">
                                {navLinks.map((link) => {
                                    const LinkIcon = link.icon
                                    const isActive = activeSection === link.href.replace('#', '')
                                    return (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                onClick={(e) => handleClick(e, link.href)}
                                                className={cn(
                                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm focus:outline-none",
                                                    isActive
                                                        ? "bg-white/10 text-primary border border-white/10"
                                                        : "text-slate-400 hover:text-white hover:bg-white/5"
                                                )}
                                            >
                                                <LinkIcon className="w-4 h-4" />
                                                <span>{link.label}</span>
                                            </Link>
                                        </li>
                                    )
                                })}
                                <li className="pt-2">
                                    <Link
                                        href="#contact"
                                        onClick={(e) => handleClick(e, '#contact')}
                                        className="w-full flex items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold py-3 transition-all hover:bg-primary/95 text-sm"
                                    >
                                        Let's Connect
                                    </Link>
                                </li>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </header>
    )
}

