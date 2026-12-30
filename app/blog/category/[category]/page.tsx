import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import { isSanityConfigured, siteUrl } from '@/sanity/env'
import { parsePageParam } from '@/lib/seo'
import { getAllCategories, getPostsByCategory } from '@/sanity/lib/data'
import { stripStega } from '@/sanity/lib/utils'
import BlogCard from '@/components/blog/BlogCard'
import SanitySetupNotice from '@/components/blog/SanitySetupNotice'

const PAGE_SIZE = 9

interface CategoryPageProps {
  params: Promise<{ category: string }>
  searchParams: Promise<{ page?: string | string[] }>
}

export async function generateMetadata({ params, searchParams }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params
  const sp = await searchParams
  const { page, isValid } = parsePageParam(sp.page)

  if (!isValid) {
    return {
      title: 'Page Not Found | Manas Kumar',
      robots: { index: false, follow: false },
    }
  }

  const { category, total } = await getPostsByCategory(slug, page, PAGE_SIZE)

  if (!category) {
    return {
      title: 'Category Not Found | Manas Kumar',
      robots: { index: false, follow: false },
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  if (page > 1 && page > totalPages) {
    return {
      title: 'Page Not Found | Manas Kumar',
      robots: { index: false, follow: false },
    }
  }

  const cleanTitle = stripStega(category.title)
  const description =
    stripStega(category.description) ||
    `Browse articles and tutorials in ${cleanTitle} by Manas Kumar.`
  const baseUrl = `${siteUrl}/blog/category/${stripStega(category.slug)}`
  const canonicalUrl = page > 1 ? `${baseUrl}?page=${page}` : baseUrl
  const title =
    page > 1
      ? `${cleanTitle} Articles — Page ${page} | Manas Kumar`
      : `${cleanTitle} Articles | Manas Kumar`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      types: {
        'application/rss+xml': `${siteUrl}/feed.xml`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
    },
  }
}

export default async function BlogCategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  if (!isSanityConfigured) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-24">
        <SanitySetupNotice context="blog" />
      </div>
    )
  }

  const { category: categorySlug } = await params
  const sp = await searchParams
  const { page: currentPage, isValid } = parsePageParam(sp.page)
  if (!isValid) {
    notFound()
  }

  const [{ category, posts, total }, categories] = await Promise.all([
    getPostsByCategory(categorySlug, currentPage, PAGE_SIZE),
    getAllCategories(),
  ])

  if (!category) {
    notFound()
  }

  const cleanTitle = stripStega(category.title)
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  if (currentPage > 1 && currentPage > totalPages) {
    notFound()
  }

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-400">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link href="/blog" className="hover:text-white transition-colors">
          Blog
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-slate-200">{cleanTitle}</span>
      </nav>

      <header className="mb-10 max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-indigo-300 mb-3">
          Category
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-white">
          {cleanTitle}
        </h1>
        {category.description && (
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            {stripStega(category.description)}
          </p>
        )}
      </header>

      {/* Category Switcher */}
      {categories.length > 0 && (
        <nav aria-label="Blog categories" className="mb-10 flex flex-wrap items-center gap-2">
          <Link
            href="/blog"
            className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors"
          >
            All Articles
          </Link>
          {categories
            .filter((c) => (c.postCount ?? 0) > 0 || c.slug === categorySlug)
            .map((cat) => {
              const isCurrent = stripStega(cat.slug) === categorySlug
              return (
                <Link
                  key={cat._id}
                  href={`/blog/category/${stripStega(cat.slug)}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={
                    isCurrent
                      ? 'rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-950'
                      : 'rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors'
                  }
                >
                  {stripStega(cat.title)} ({cat.postCount ?? 0})
                </Link>
              )
            })}
        </nav>
      )}

      {posts.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#12141e] py-16 px-6 text-center">
          <p className="text-lg font-semibold text-white">No articles in {cleanTitle} yet</p>
          <Link
            href="/blog"
            className="mt-4 inline-flex items-center gap-2 text-sm text-indigo-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all articles
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-3">
              {currentPage > 1 && (
                <Link
                  href={
                    currentPage === 2
                      ? `/blog/category/${categorySlug}`
                      : `/blog/category/${categorySlug}?page=${currentPage - 1}`
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white hover:bg-white/[0.1]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </Link>
              )}
              <span className="px-3 text-xs font-mono text-slate-400">
                Page {currentPage} of {totalPages}
              </span>
              {currentPage < totalPages && (
                <Link
                  href={`/blog/category/${categorySlug}?page=${currentPage + 1}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white hover:bg-white/[0.1]"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </div>
  )
}
