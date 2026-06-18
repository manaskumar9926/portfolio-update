'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { message } from 'antd'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageSquare, Github, Linkedin } from 'lucide-react'
import { cn } from '@/lib/utils'
import '@ant-design/v5-patch-for-react-19'

const contactSchema = z.object({
    fullname: z.string().min(2, "Name is required"),
    email: z.string().email("Enter a valid email"),
    subject: z.string().min(2, "Subject is required"),
    message: z.string().min(10, "Tell me a bit more about your project"),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function Contact() {
    const [loading, setLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    })

    const onSubmit = async (data: ContactFormData) => {
        setLoading(true)
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: data.fullname,
                    email: data.email,
                    message: `Subject: ${data.subject}\n\n${data.message}`,
                }),
            })

            const result = await response.json()

            if (response.ok && result.success) {
                message.success("✅ Message Sent! I'll get back to you personally within 24 hours.")
                reset()
            } else {
                message.error(`❌ ${result.message || "Something went wrong. Please try again."}`)
            }
        } catch (error) {
            console.error("Submission error:", error)
            message.error("❌ Submission failed. Please check your connection and try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <section id="contact" className="py-24 sm:py-36 px-4 sm:px-6 lg:px-8 bg-transparent relative">

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="mb-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary font-mono text-xs tracking-widest uppercase bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                            Get In Touch
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                            Let's build something great.
                        </h2>
                        <p className="text-slate-400 text-sm mt-3 max-w-md mx-auto">
                            Get in touch with Manas Kumar, a Full Stack Developer based in Noida, India, to discuss your Next.js and Node.js developer opportunities.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">

                    {/* Left details grid card (Span 4) */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 space-y-6"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            {/* Card 1: Email */}
                            <a href="mailto:manas@techsunset.com" className="p-6 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-primary/20 hover:bg-slate-900/50 transition-all duration-300 shadow-sm flex flex-col justify-between group h-[150px]">
                                <div className="h-9 w-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary group-hover:border-primary/30 transition-colors">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">Email</span>
                                    <span className="text-base font-bold text-white block truncate">manas@techsunset.com</span>
                                </div>
                            </a>

                            {/* Card 2: LinkedIn */}
                            <a href="https://www.linkedin.com/in/manas-kumar-6a831b1a0/" target="_blank" rel="noopener noreferrer" className="p-6 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-primary/20 hover:bg-slate-900/50 transition-all duration-300 shadow-sm flex flex-col justify-between group h-[150px]">
                                <div className="h-9 w-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary group-hover:border-primary/30 transition-colors">
                                    <Linkedin className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">LinkedIn</span>
                                    <span className="text-base font-bold text-white block truncate">manas-kumar</span>
                                </div>
                            </a>

                            {/* Card 3: GitHub */}
                            <a href="https://github.com/manaskumar9926" target="_blank" rel="noopener noreferrer" className="p-6 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-primary/20 hover:bg-slate-900/50 transition-all duration-300 shadow-sm flex flex-col justify-between group h-[150px]">
                                <div className="h-9 w-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary group-hover:border-primary/30 transition-colors">
                                    <Github className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">GitHub</span>
                                    <span className="text-base font-bold text-white block truncate">manaskumar9926</span>
                                </div>
                            </a>

                            {/* Card 4: WhatsApp */}
                            <a href="https://wa.me/919217197294" target="_blank" rel="noopener noreferrer" className="p-6 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-primary/20 hover:bg-slate-900/50 transition-all duration-300 shadow-sm flex flex-col justify-between group h-[150px]">
                                <div className="h-9 w-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary group-hover:border-primary/30 transition-colors">
                                    <MessageSquare className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">WhatsApp</span>
                                    <span className="text-base font-bold text-white block truncate">+91 9217197294</span>
                                </div>
                            </a>

                            {/* Card 5: Phone */}
                            <a href="tel:+919217197294" className="p-6 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-primary/20 hover:bg-slate-900/50 transition-all duration-300 shadow-sm flex flex-col justify-between group h-[150px]">
                                <div className="h-9 w-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary group-hover:border-primary/30 transition-colors">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">Phone</span>
                                    <span className="text-base font-bold text-white block truncate">+91 9217197294</span>
                                </div>
                            </a>

                            {/* Card 6: Location */}
                            <div className="p-6 rounded-2xl bg-slate-900/30 border border-white/5 hover:border-white/10 hover:bg-slate-900/40 transition-all duration-300 shadow-sm flex flex-col justify-between h-[150px]">
                                <div className="h-9 w-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary">
                                    <MapPin className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">Location</span>
                                    <span className="text-base font-bold text-white block truncate">Noida, India</span>
                                </div>
                            </div>
                        </div>

                        {/* Professional Availability Card */}
                        <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/25 backdrop-blur-sm relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 opacity-30 pointer-events-none" />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10 text-left">
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Availability</span>
                                    <span className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                        </span>
                                        Open to Opportunities
                                    </span>
                                </div>
                                <div className="space-y-1.5">
                                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Location</span>
                                    <span className="text-sm font-semibold text-white">Noida, India</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Form widget (Span 7) */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-7"
                    >
                        <div className="p-8 md:p-10 rounded-[32px] bg-slate-900/40 border border-white/5 backdrop-blur-xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                                            Your Name
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="Enter your full name"
                                            className="bg-slate-950/65 border-white/20 focus-visible:ring-0 focus-visible:ring-offset-0 text-white placeholder:text-slate-500 h-14 rounded-xl text-base px-4.5 transition-all focus:border-cyan-400/50 focus-visible:border-cyan-400/50"
                                            {...register("fullname")}
                                        />
                                        {errors.fullname && (
                                            <p className="text-[10px] text-rose-500 mt-1.5 ml-1 font-mono">{errors.fullname.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                                            Email Address
                                        </label>
                                        <Input
                                            type="email"
                                            placeholder="Enter your email address"
                                            className="bg-slate-950/65 border-white/20 focus-visible:ring-0 focus-visible:ring-offset-0 text-white placeholder:text-slate-500 h-14 rounded-xl text-base px-4.5 transition-all focus:border-cyan-400/50 focus-visible:border-cyan-400/50"
                                            {...register("email")}
                                        />
                                        {errors.email && (
                                            <p className="text-[10px] text-rose-500 mt-1.5 ml-1 font-mono">{errors.email.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                                        Subject
                                    </label>
                                    <Input
                                        type="text"
                                        placeholder="What would you like to discuss?"
                                        className="bg-slate-950/65 border-white/20 focus-visible:ring-0 focus-visible:ring-offset-0 text-white placeholder:text-slate-500 h-14 rounded-xl text-base px-4.5 transition-all focus:border-cyan-400/50 focus-visible:border-cyan-400/50"
                                        {...register("subject")}
                                    />
                                    {errors.subject && (
                                        <p className="text-[10px] text-rose-500 mt-1.5 ml-1 font-mono">{errors.subject.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                                        Message
                                    </label>
                                    <Textarea
                                        placeholder="Tell me about your project, idea, or opportunity..."
                                        rows={5}
                                        className="bg-slate-950/65 border-white/20 focus-visible:ring-0 focus-visible:ring-offset-0 text-white placeholder:text-slate-500 rounded-2xl text-base p-4.5 transition-all focus:border-cyan-400/50 focus-visible:border-cyan-400/50 resize-none min-h-[140px]"
                                        {...register("message")}
                                    />
                                    {errors.message && (
                                        <p className="text-[10px] text-rose-500 mt-1.5 ml-1 font-mono">{errors.message.message}</p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-white hover:bg-slate-200 text-slate-950 font-bold py-6 rounded-2xl shadow-lg hover:shadow-white/5 transition-all flex items-center justify-center gap-2 text-sm sm:text-base active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
                                >
                                    {loading ? "Sending..." : (
                                        <>
                                            <Send className="w-4 h-4" />
                                            <span>Send Message</span>
                                        </>
                                    )}
                                </Button>

                                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-mono mt-4">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                    </span>
                                    <span>Usually responds within 24 hours.</span>
                                </div>
                            </form>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}

function ContactItem({
    icon: Icon,
    label,
    value,
    href,
    sub
}: {
    icon: any
    label: string
    value: string
    href?: string
    sub?: string
}) {
    const Component = href ? 'a' : 'div'
    const extraProps = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {}

    return (
        <div className="flex gap-4 items-start group/item">
            <div className="h-10 w-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center text-primary group-hover/item:border-primary/40 transition-colors duration-300">
                <Icon className="w-4.5 h-4.5" />
            </div>
            <div>
                <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-0.5">{label}</span>
                <Component
                    {...extraProps}
                    className={cn(
                        "text-sm sm:text-base font-bold text-white block",
                        href && "hover:text-primary transition-colors cursor-pointer"
                    )}
                >
                    {value}
                </Component>
                {sub && <span className="text-xs text-slate-500 mt-0.5 block">{sub}</span>}
            </div>
        </div>
    )
}
