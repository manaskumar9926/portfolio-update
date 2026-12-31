import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Rss, BookOpen } from 'lucide-react'
import { isSanityConfigured, siteUrl } from '@/sanity/env'
import { parsePageParam } from '@/lib/seo'
import { getAllCategories, getFeaturedPost, getPaginatedPosts } from '@/sanity/lib/data'
import { stripStega } from '@/sanity/lib/utils'
import BlogCard from '@/components/blog/BlogCard'
import SanitySetupNotice from '@/components/blog/SanitySetupNotice'

const PAGE_SIZE = 9

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const params = await searchParams
  const { page, isValid } = parsePageParam(params.page)

  if (!isValid) {
    return {
      title: 'Page Not Found | Manas Kumar',
      robots: { index: false, follow: false },
    }
  }

  if (isSanityConfigured && page > 1) {
    const featuredPost = await getFeaturedPost()
    const { total } = await getPaginatedPosts(page, PAGE_SIZE, featuredPost?._id ?? '')
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
    if (page > totalPages) {
      return {
        title: 'Page Not Found | Manas Kumar',
        robots: { index: false, follow: false },
      }
    }
  }

  const canonicalUrl = page > 1 ? `${siteUrl}/blog?page=${page}` : `${siteUrl}/blog`
  const title =
    page > 1
      ? `Blog — Page ${page} | Manas Kumar`
      : 'Blog | Manas Kumar — Full Stack Engineering Insights'

  return {
    title,
    description:
      'Articles, tutorials, and practical engineering notes on Next.js, React, Node.js, TypeScript, databases, cloud infrastructure, and modern web architecture.',
    alternates: {
      canonical: canonicalUrl,
      types: {
        'application/rss+xml': `${siteUrl}/feed.xml`,
      },
    },
    openGraph: {
      title,
      description:
        'Practical engineering notes on Next.js, React, Node.js, TypeScript, and modern web development.',
      url: canonicalUrl,
      type: 'website',
    },
  }
}

interface BlogPageProps {
  searchParams: Promise<{ page?: string | string[] }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  if (!isSanityConfigured) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-24">
        <SanitySetupNotice context="blog" />
      </div>
    )
  }

  const params = await searchParams
  const { page: currentPage, isValid } = parsePageParam(params.page)
  if (!isValid) {
    notFound()
  }

  const [featuredPost, categories] = await Promise.all([
    getFeaturedPost(),
    getAllCategories(),
  ])
  const { posts, total } = await getPaginatedPosts(
    currentPage,
    PAGE_SIZE,
    featuredPost?._id ?? ''
  )

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  if (currentPage > 1 && currentPage > totalPages) {
    notFound()
  }

  const totalAll = featuredPost ? total + 1 : total
  const showFeatured = currentPage === 1 && featuredPost !== null
  const listPosts = posts

  return (
    <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-24">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[560px] h-[240px] rounded-full blur-[140px] opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.7), transparent 70%)' }}
      />

      {/* Editorial Heading */}
      <header className="relative mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-300 uppercase tracking-[0.16em] mb-4">
            <span className="inline-block w-[2px] h-3.5 rounded-full bg-indigo-400" />
            <span>Writing &amp; Notes</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
            Insights &amp; <span className="text-indigo-gradient">Thoughts.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Deep dives, tutorials, and lessons from building scalable web applications with Next.js, Node.js, and cloud infrastructure.
          </p>
        </div>

        <a
          href="/feed.xml"
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.1] hover:text-white transition-colors"
        >
          <Rss className="w-3.5 h-3.5 text-indigo-400" />
          <span>RSS Feed</span>
        </a>
      </header>

      {/* Category Filter Bar */}
      {categories.length > 0 && (
        <nav aria-label="Blog categories" className="mb-10 flex flex-wrap items-center gap-2">
          <Link
            href="/blog"
            aria-current="page"
            className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-950 transition-colors"
          >
            All ({totalAll})
          </Link>
          {categories
            .filter((c) => (c.postCount ?? 0) > 0)
            .map((category) => (
              <Link
                key={category._id}
                href={`/blog/category/${stripStega(category.slug)}`}
                className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors"
              >
                {stripStega(category.title)} ({category.postCount})
              </Link>
            ))}
        </nav>
      )}

      {/* Featured Article */}
      {showFeatured && featuredPost && (
        <section aria-label="Featured article" className="mb-14">
          <BlogCard post={featuredPost} featured />
        </section>
      )}

      {/* Latest Articles Grid / Empty State */}
      {!featuredPost && posts.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#12141e] py-20 px-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">No articles published yet</h2>
          <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
            Publish your first article in Sanity Studio at{' '}
            <Link href="/admin" className="text-indigo-300 underline underline-offset-4">
              /admin
            </Link>{' '}
            and it will appear here automatically.
          </p>
        </div>
      ) : listPosts.length > 0 ? (
        <section aria-labelledby="latest-articles-heading">
          <h2
            id="latest-articles-heading"
            className="text-xl font-bold tracking-tight text-white mb-6"
          >
            {showFeatured ? 'Latest Articles' : `Articles — Page ${currentPage}`}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listPosts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-14 flex items-center justify-center gap-3"
            >
              {currentPage > 1 ? (
                <Link
                  href={currentPage === 2 ? '/blog' : `/blog?page=${currentPage - 1}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white hover:bg-white/[0.1] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] px-4 py-2 text-sm text-slate-600 cursor-not-allowed">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </span>
              )}

              <span className="px-3 text-xs font-mono text-slate-400">
                Page {currentPage} of {totalPages}
              </span>

              {currentPage < totalPages ? (
                <Link
                  href={`/blog?page=${currentPage + 1}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white hover:bg-white/[0.1] transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] px-4 py-2 text-sm text-slate-600 cursor-not-allowed">
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </nav>
          )}
        </section>
      ) : null}
    </div>
  )
}
