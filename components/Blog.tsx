'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen } from 'lucide-react'
import { BlogToFooterWave } from './WaveDivider'

export interface SanityTeaserPost {
  id: string
  slug: string
  date: string
  title: string
  excerpt: string
  cover: string
  tag: string
}

export default function Blog({ sanityPosts = [] }: { sanityPosts?: SanityTeaserPost[] }) {
  const hasLivePosts = sanityPosts.length > 0

  return (
    <section id="blog" className="relative bg-[#0c0d13] text-white">
      <div className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Soft background indigo glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[260px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.65), transparent 70%)' }}
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT: Heading & Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-3 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-200 tracking-wide mb-3">
                <span className="inline-block w-[2px] h-3.5 rounded-full bg-indigo-400" />
                <span>My Blog</span>
              </div>

              <h2 className="text-[32px] sm:text-[38px] lg:text-[40px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white mb-4">
                Insights &amp;
                <br />
                <span className="text-indigo-gradient">Thoughts.</span>
              </h2>

              <p className="text-[14.5px] sm:text-[15.5px] text-slate-300 leading-[1.65] max-w-[270px] mx-auto lg:mx-0 mb-7">
                Practical notes on Next.js, Node.js, APIs, performance, and modern web engineering.
              </p>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/25 bg-white/[0.04] hover:bg-white/[0.12] hover:border-white/40 text-white text-[13px] sm:text-sm font-medium transition-all"
              >
                <span>View All Posts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            {/* RIGHT: Live Sanity Post Cards or Honest Empty State */}
            {hasLivePosts ? (
              <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-5">
                {sanityPosts.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group rounded-2xl overflow-hidden bg-[#12141e] border border-white/[0.09] hover:border-indigo-400/45 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <Link href={`/blog/${post.slug}`} className="flex flex-col flex-1">
                      <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-slate-900">
                        <Image
                          src={post.cover}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 28vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12141e]/85 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[12.5px] font-medium text-slate-300/85 mb-2">
                            {post.date}
                          </p>
                          <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-white leading-snug group-hover:text-indigo-200 transition-colors">
                            {post.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-9 rounded-2xl border border-white/[0.09] bg-[#12141e] px-6 py-12 sm:px-10 sm:py-14 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="max-w-lg">
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    Articles coming soon
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                    New engineering notes on Next.js, Node.js, MongoDB, Redis, and performance
                    optimization are published directly via the blog CMS. Check back soon or browse
                    the blog archive.
                  </p>
                  <Link
                    href="/blog"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 hover:text-indigo-200 transition-colors"
                  >
                    <span>Visit the blog</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <BlogToFooterWave />
    </section>
  )
}
