import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { siteUrl } from '@/sanity/env'
import { safeJsonLd } from '@/lib/seo'
import { getPostBySlug, getRelatedPosts } from '@/sanity/lib/data'
import { getSanityImageUrl } from '@/sanity/lib/image'
import { calculateReadingTime, extractTocHeadings, stripStega } from '@/sanity/lib/utils'
import BlogHeader from '@/components/blog/BlogHeader'
import BlogContent from '@/components/blog/BlogContent'
import TableOfContents from '@/components/blog/TableOfContents'
import RelatedArticles from '@/components/blog/RelatedArticles'
import ShareButtons from '@/components/blog/ShareButtons'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

function safeHttpUrl(value: string | undefined, fallback: string): string {
  const trimmed = stripStega(value)?.trim()
  if (trimmed && /^https?:\/\//i.test(trimmed)) return trimmed
  return fallback
}

/**
 * Prevents accidental cross-domain canonical hijacking from CMS input.
 */
function safeSameOriginCanonical(override: string | undefined, fallback: string): string {
  const trimmed = stripStega(override)?.trim()
  if (!trimmed) return fallback
  try {
    const parsed = new URL(trimmed)
    const siteOrigin = new URL(siteUrl).origin
    if (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      parsed.origin === siteOrigin
    ) {
      return parsed.toString()
    }
  } catch {
    return fallback
  }
  return fallback
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Article Not Found | Manas Kumar',
      robots: { index: false, follow: false },
    }
  }

  const cleanTitle = stripStega(post.seo?.metaTitle || post.title)
  const cleanDescription = stripStega(post.seo?.metaDescription || post.excerpt)
  const cleanSlug = stripStega(post.slug)
  const canonicalUrl = safeSameOriginCanonical(post.seo?.canonicalUrl, `${siteUrl}/blog/${cleanSlug}`)
  const ogImageUrl =
    getSanityImageUrl(post.seo?.ogImage, { width: 1200, height: 630 }) ||
    getSanityImageUrl(post.mainImage, { width: 1200, height: 630 })
  const noIndex = Boolean(post.seo?.noIndex)
  const authorName = stripStega(post.author?.name) || 'Manas Kumar'

  return {
    title: `${cleanTitle} | Manas Kumar`,
    description: cleanDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    openGraph: {
      title: cleanTitle,
      description: cleanDescription,
      url: canonicalUrl,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post._updatedAt || post.publishedAt,
      authors: [authorName],
      tags: post.tags?.map((t) => stripStega(t)),
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              width: 1200,
              height: 630,
              alt: stripStega(post.seo?.ogImage?.alt || post.mainImage?.alt) || cleanTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: cleanTitle,
      description: cleanDescription,
      images: ogImageUrl ? [ogImageUrl] : undefined,
    },
  }
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const cleanTitle = stripStega(post.title)
  const cleanExcerpt = stripStega(post.excerpt)
  const cleanSlug = stripStega(post.slug)
  const canonicalUrl = safeSameOriginCanonical(post.seo?.canonicalUrl, `${siteUrl}/blog/${cleanSlug}`)
  const coverUrl =
    getSanityImageUrl(post.seo?.ogImage, { width: 1200, height: 630 }) ||
    getSanityImageUrl(post.mainImage, { width: 1200, height: 630 })
  const authorName = stripStega(post.author?.name) || 'Manas Kumar'
  const authorUrl = safeHttpUrl(post.author?.social?.website, siteUrl)
  const primaryCategory = post.categories?.[0]
  const categorySlugs = (post.categories || [])
    .map((c) => stripStega(c.slug))
    .filter(Boolean)

  const [headings, relatedPosts] = await Promise.all([
    Promise.resolve(extractTocHeadings(post.body)),
    getRelatedPosts(post._id, categorySlugs),
  ])
  const readingTime = calculateReadingTime(post.body, post.readingTime)

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: cleanTitle,
    description: cleanExcerpt,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post._updatedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: authorName,
      url: authorUrl,
    },
    publisher: {
      '@type': 'Person',
      name: 'Manas Kumar',
      url: siteUrl,
    },
    ...(coverUrl ? { image: [coverUrl] } : {}),
    ...(post.tags && post.tags.length > 0
      ? { keywords: post.tags.map((t) => stripStega(t)).join(', ') }
      : {}),
  }

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
  ]
  if (primaryCategory) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: stripStega(primaryCategory.title),
      item: `${siteUrl}/blog/category/${stripStega(primaryCategory.slug)}`,
    })
  }
  breadcrumbItems.push({
    '@type': 'ListItem',
    position: breadcrumbItems.length + 1,
    name: cleanTitle,
    item: canonicalUrl,
  })

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  }

  return (
    <article className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />

      <BlogHeader post={post} readingTime={readingTime} canonicalUrl={canonicalUrl} />

      {/* Main Content + Sticky Table of Contents */}
      <div className="max-w-4xl mx-auto lg:max-w-[1160px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className={headings.length > 0 ? 'lg:col-span-8 min-w-0' : 'lg:col-span-10 lg:col-start-2 min-w-0'}>
          <BlogContent body={post.body} headings={headings} />

          {/* Tags & Bottom Share Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            {post.tags && post.tags.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
                  >
                    #{stripStega(tag)}
                  </span>
                ))}
              </div>
            ) : (
              <div />
            )}

            <ShareButtons title={cleanTitle} url={canonicalUrl} />
          </div>

          {/* Author Bio */}
          {post.author && (
            <div className="mt-10 rounded-2xl border border-white/10 bg-[#12141e] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-400 mb-1">
                Written by
              </p>
              <p className="text-lg font-bold text-white">{authorName}</p>
              {post.author.role && (
                <p className="text-xs text-slate-400 mt-0.5">{stripStega(post.author.role)}</p>
              )}
              {post.author.bio && (
                <p className="text-sm text-slate-300 leading-relaxed mt-3">
                  {stripStega(post.author.bio)}
                </p>
              )}
            </div>
          )}

          {/* Previous / Next Article Navigation */}
          {(post.prevPost || post.nextPost) && (
            <nav
              aria-label="Adjacent articles"
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {post.prevPost ? (
                <Link
                  href={`/blog/${stripStega(post.prevPost.slug)}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-indigo-400/45 transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 mb-1.5">
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                    Previous Article
                  </span>
                  <p className="text-sm font-semibold text-white group-hover:text-indigo-200 transition-colors line-clamp-2">
                    {stripStega(post.prevPost.title)}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {post.nextPost && (
                <Link
                  href={`/blog/${stripStega(post.nextPost.slug)}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left sm:text-right hover:border-indigo-400/45 transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 mb-1.5">
                    Next Article
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <p className="text-sm font-semibold text-white group-hover:text-indigo-200 transition-colors line-clamp-2">
                    {stripStega(post.nextPost.title)}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </div>

        {/* Sticky Sidebar TOC */}
        {headings.length > 0 && (
          <aside className="hidden lg:block lg:col-span-4 sticky top-28">
            <TableOfContents headings={headings} />
          </aside>
        )}
      </div>

      <RelatedArticles posts={relatedPosts} />
    </article>
  )
}
