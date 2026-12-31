import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, ChevronRight, RefreshCw } from 'lucide-react'
import type { BlogPostDetail } from '@/sanity/lib/types'
import { formatBlogDate, stripStega } from '@/sanity/lib/utils'
import { getSanityImageUrl } from '@/sanity/lib/image'
import ShareButtons from './ShareButtons'

interface BlogHeaderProps {
  post: BlogPostDetail
  readingTime: number
  canonicalUrl: string
}

export default function BlogHeader({ post, readingTime, canonicalUrl }: BlogHeaderProps) {
  const title = stripStega(post.title)
  const excerpt = stripStega(post.excerpt)
  const primaryCategory = post.categories?.[0]
  const coverUrl = getSanityImageUrl(post.mainImage, { width: 1600, height: 900 })
  const authorAvatarUrl = getSanityImageUrl(post.author?.image, { width: 120, height: 120 })
  const publishedDate = formatBlogDate(post.publishedAt)
  const rawUpdated = post.updatedAt || post._updatedAt
  const showUpdated =
    rawUpdated &&
    post.publishedAt &&
    new Date(rawUpdated).getTime() - new Date(post.publishedAt).getTime() > 86_400_000
  const updatedDate = showUpdated ? formatBlogDate(rawUpdated) : null

  return (
    <header className="max-w-4xl mx-auto">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link href="/blog" className="hover:text-white transition-colors">
          Blog
        </Link>
        {primaryCategory && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link
              href={`/blog/category/${stripStega(primaryCategory.slug)}`}
              className="hover:text-white transition-colors"
            >
              {stripStega(primaryCategory.title)}
            </Link>
          </>
        )}
      </nav>

      {/* Categories */}
      {post.categories && post.categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {post.categories.map((cat) => (
            <Link
              key={cat._id}
              href={`/blog/category/${stripStega(cat.slug)}`}
              className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-xs font-medium text-indigo-200 hover:bg-indigo-500/25 transition-colors"
            >
              {stripStega(cat.title)}
            </Link>
          ))}
        </div>
      )}

      {/* Title & Excerpt */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.12] text-white mb-5">
        {title}
      </h1>

      <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed mb-8 max-w-3xl">
        {excerpt}
      </p>

      {/* Author, Dates, Reading Time & Share */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 py-5 border-y border-white/10 mb-10">
        <div className="flex items-center gap-3.5">
          {authorAvatarUrl ? (
            <div className="relative h-11 w-11 rounded-full overflow-hidden border border-white/15 shrink-0">
              <Image
                src={authorAvatarUrl}
                alt={stripStega(post.author?.image?.alt) || stripStega(post.author?.name) || 'Author'}
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-500/20 border border-indigo-400/30 text-sm font-bold text-indigo-200 shrink-0">
              {(stripStega(post.author?.name) || 'M').slice(0, 1).toUpperCase()}
            </div>
          )}

          <div>
            <p className="text-sm font-semibold text-white">
              {stripStega(post.author?.name) || 'Manas Kumar'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 mt-0.5">
              <time dateTime={post.publishedAt} className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3 text-indigo-400" />
                {publishedDate}
              </time>
              {updatedDate && rawUpdated && (
                <time dateTime={rawUpdated} className="inline-flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 text-indigo-400" />
                  Updated {updatedDate}
                </time>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-indigo-400" />
                {readingTime} min read
              </span>
            </div>
          </div>
        </div>

        <ShareButtons title={title} url={canonicalUrl} />
      </div>

      {/* Featured Image */}
      {coverUrl && (
        <figure className="mb-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
            <Image
              src={coverUrl}
              alt={stripStega(post.mainImage?.alt) || title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          {post.mainImage?.caption && (
            <figcaption className="mt-3 text-center text-xs text-slate-400">
              {stripStega(post.mainImage.caption)}
            </figcaption>
          )}
        </figure>
      )}
    </header>
  )
}
