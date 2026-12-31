import React from 'react'
import type { BlogPostSummary } from '@/sanity/lib/types'
import BlogCard from './BlogCard'

interface RelatedArticlesProps {
  posts: BlogPostSummary[]
}

export default function RelatedArticles({ posts }: RelatedArticlesProps) {
  if (posts.length === 0) return null

  return (
    <section aria-labelledby="related-articles-heading" className="mt-20 pt-14 border-t border-white/10">
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-400 mb-2">
          Keep Reading
        </p>
        <h2
          id="related-articles-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
        >
          Related Articles
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <BlogCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  )
}
