import { cache } from 'react'
import { liveSanityFetch } from './live'
import { client } from './client'
import {
  ALL_CATEGORIES_QUERY,
  AVAILABILITY_QUERY,
  FALLBACK_RELATED_POSTS_QUERY,
  FEATURED_POST_QUERY,
  LATEST_POSTS_QUERY,
  PAGINATED_POSTS_QUERY,
  POST_BY_SLUG_QUERY,
  POSTS_BY_CATEGORY_QUERY,
  RELATED_POSTS_QUERY,
  RSS_POSTS_QUERY,
  SITEMAP_CATEGORIES_QUERY,
  SITEMAP_POSTS_QUERY,
} from './queries'
import type { BlogCategory, BlogPostDetail, BlogPostSummary } from './types'
import {
  DEFAULT_AVAILABILITY,
  resolveAvailability,
  type AvailabilityStatus,
  type RawAvailabilityDocument,
} from '@/lib/availability'

async function safeFetch<T>(
  query: string,
  params: Record<string, unknown> = {}
): Promise<T | null> {
  if (liveSanityFetch) {
    try {
      const result = await liveSanityFetch({ query, params })
      return (result?.data ?? null) as T | null
    } catch (error) {
      console.error(
        'Sanity live fetch failed, falling back to direct client:',
        error instanceof Error ? error.message : 'Unknown error'
      )
    }
  }
  if (!client) return null
  try {
    return await client
      .withConfig({ useCdn: false })
      .fetch<T>(query, params, { cache: 'no-store' })
  } catch (error) {
    console.error(
      'Sanity direct fetch failed:',
      error instanceof Error ? error.message : 'Unknown error'
    )
    return null
  }
}

export const getFeaturedPost = cache(async (): Promise<BlogPostSummary | null> => {
  return safeFetch<BlogPostSummary>(FEATURED_POST_QUERY)
})

export const getLatestPosts = cache(async (limit = 3): Promise<BlogPostSummary[]> => {
  const data = await safeFetch<BlogPostSummary[]>(LATEST_POSTS_QUERY, { limit })
  return data ?? []
})

export const getAvailabilitySettings = cache(async (): Promise<AvailabilityStatus> => {
  if (!client) return DEFAULT_AVAILABILITY
  try {
    const data = await client
      .withConfig({ useCdn: false })
      .fetch<RawAvailabilityDocument | null>(
        AVAILABILITY_QUERY,
        {},
        { cache: 'no-store' }
      )
    if (!data) return DEFAULT_AVAILABILITY
    return resolveAvailability(data)
  } catch (error) {
    console.error(
      'Sanity availability fetch failed:',
      error instanceof Error ? error.message : 'Unknown error'
    )
    return DEFAULT_AVAILABILITY
  }
})

export const getPaginatedPosts = cache(
  async (
    page = 1,
    pageSize = 9,
    excludeId = ''
  ): Promise<{ posts: BlogPostSummary[]; total: number }> => {
    const safePage = Math.max(1, page)
    const start = (safePage - 1) * pageSize
    const end = start + pageSize
    const data = await safeFetch<{ posts: BlogPostSummary[]; total: number }>(
      PAGINATED_POSTS_QUERY,
      { start, end, excludeId }
    )
    return data ?? { posts: [], total: 0 }
  }
)

export const getAllCategories = cache(async (): Promise<BlogCategory[]> => {
  const data = await safeFetch<BlogCategory[]>(ALL_CATEGORIES_QUERY)
  return data ?? []
})

export const getPostsByCategory = cache(
  async (
    categorySlug: string,
    page = 1,
    pageSize = 9
  ): Promise<{
    category: BlogCategory | null
    posts: BlogPostSummary[]
    total: number
  }> => {
    const safePage = Math.max(1, page)
    const start = (safePage - 1) * pageSize
    const end = start + pageSize
    const data = await safeFetch<{
      category: BlogCategory | null
      posts: BlogPostSummary[]
      total: number
    }>(POSTS_BY_CATEGORY_QUERY, { category: categorySlug, start, end })
    return data ?? { category: null, posts: [], total: 0 }
  }
)

/**
 * Deduplicated via React cache() so generateMetadata() and page render share one request.
 */
export const getPostBySlug = cache(async (slug: string): Promise<BlogPostDetail | null> => {
  return safeFetch<BlogPostDetail>(POST_BY_SLUG_QUERY, { slug })
})

export const getRelatedPosts = cache(
  async (currentId: string, categorySlugs: string[]): Promise<BlogPostSummary[]> => {
    if (categorySlugs.length > 0) {
      const related = await safeFetch<BlogPostSummary[]>(RELATED_POSTS_QUERY, {
        currentId,
        categorySlugs,
      })
      if (related && related.length > 0) return related
    }
    const fallback = await safeFetch<BlogPostSummary[]>(FALLBACK_RELATED_POSTS_QUERY, {
      currentId,
    })
    return fallback ?? []
  }
)

export interface SitemapCategoryEntry {
  slug: string
  postDates?: { publishedAt?: string; updatedAt?: string; _updatedAt?: string }[]
}

export async function getSitemapEntries(): Promise<{
  posts: { slug: string; publishedAt?: string; updatedAt?: string; _updatedAt?: string }[]
  categories: SitemapCategoryEntry[]
}> {
  if (!client) return { posts: [], categories: [] }
  try {
    const [posts, categories] = await Promise.all([
      client.fetch<
        { slug: string; publishedAt?: string; updatedAt?: string; _updatedAt?: string }[]
      >(SITEMAP_POSTS_QUERY, {}, { next: { revalidate: 300 } }),
      client.fetch<SitemapCategoryEntry[]>(
        SITEMAP_CATEGORIES_QUERY,
        {},
        { next: { revalidate: 300 } }
      ),
    ])
    return { posts: posts ?? [], categories: categories ?? [] }
  } catch (error) {
    console.error(
      'Sanity sitemap fetch failed:',
      error instanceof Error ? error.message : 'Unknown error'
    )
    return { posts: [], categories: [] }
  }
}

export async function getRssPosts(): Promise<
  {
    title: string
    slug: string
    excerpt: string
    publishedAt: string
    updatedAt?: string
    _updatedAt?: string
    author?: { name?: string }
    categories?: { title?: string }[]
  }[]
> {
  if (!client) return []
  try {
    const posts = await client.fetch(RSS_POSTS_QUERY, {}, { next: { revalidate: 300 } })
    return posts ?? []
  } catch (error) {
    console.error(
      'Sanity RSS fetch failed:',
      error instanceof Error ? error.message : 'Unknown error'
    )
    return []
  }
}
