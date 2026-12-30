import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Calendar } from 'lucide-react'
import type { BlogPostSummary } from '@/sanity/lib/types'
import { formatBlogDate, stripStega } from '@/sanity/lib/utils'
import { getSanityImageUrl } from '@/sanity/lib/image'
import { cn } from '@/lib/utils'

interface BlogCardProps {
  post: BlogPostSummary
  featured?: boolean
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const imageUrl = getSanityImageUrl(post.mainImage, {
    width: featured ? 1200 : 800,
    height: featured ? 675 : 500,
  })
  const title = stripStega(post.title)
  const excerpt = stripStega(post.excerpt)
  const slug = stripStega(post.slug)
  const alt = stripStega(post.mainImage?.alt) || title
  const readTime = Math.max(1, post.readingTime || post.estimatedReadingTime || 1)
  const primaryCategory = post.categories?.[0]

  return (
    <article
      className={cn(
        'group rounded-2xl overflow-hidden border border-white/[0.09] bg-[#12141e] hover:border-indigo-400/45 transition-all duration-300',
        featured ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col h-full'
      )}
    >
      <Link
        href={`/blog/${slug}`}
        className={cn(
          'relative block overflow-hidden bg-slate-900',
          featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:col-span-7' : 'aspect-[16/10] w-full'
        )}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={alt}
            fill
            sizes={featured ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 768px) 100vw, 33vw'}
            className="object-cover object-[center_35%] transition-transform duration-500 group-hover:scale-[1.03]"
            priority={featured}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-950/80 via-slate-900 to-[#0c0d13] text-xs font-mono uppercase tracking-[0.16em] text-indigo-300/70">
            Article
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12141e]/60 via-transparent to-transparent pointer-events-none" />
      </Link>

      <div
        className={cn(
          'flex flex-col justify-between p-5 sm:p-6',
          featured && 'lg:col-span-5 lg:p-8'
        )}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            {featured && (
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/35 text-[11px] font-semibold text-indigo-200 uppercase tracking-wider">
                Featured
              </span>
            )}
            {primaryCategory && (
              <Link
                href={`/blog/category/${stripStega(primaryCategory.slug)}`}
                className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-medium text-slate-300 hover:text-white hover:border-indigo-400/40 transition-colors"
              >
                {stripStega(primaryCategory.title)}
              </Link>
            )}
          </div>

          <Link href={`/blog/${slug}`}>
            <h3
              className={cn(
                'font-bold tracking-tight text-white group-hover:text-indigo-200 transition-colors leading-snug',
                featured ? 'text-2xl sm:text-3xl mb-3' : 'text-lg mb-2'
              )}
            >
              {title}
            </h3>
          </Link>

          <p
            className={cn(
              'text-slate-400 leading-relaxed',
              featured ? 'text-sm sm:text-base line-clamp-3 mb-5' : 'text-sm line-clamp-2 mb-4'
            )}
          >
            {excerpt}
          </p>

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] text-slate-400 bg-white/[0.04] px-2 py-0.5 rounded-md"
                >
                  #{stripStega(tag)}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08] text-xs text-slate-400">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              {formatBlogDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              {readTime} min read
            </span>
          </div>

          <Link
            href={`/blog/${slug}`}
            aria-label={`Read ${title}`}
            className="inline-flex items-center gap-1 text-indigo-300 font-medium hover:text-white transition-colors shrink-0"
          >
            <span>Read</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
