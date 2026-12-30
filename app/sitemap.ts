import type { MetadataRoute } from 'next'
import { siteUrl } from '@/sanity/env'
import { parseValidDate } from '@/lib/seo'
import { getSitemapEntries } from '@/sanity/lib/data'
import { stripStega } from '@/sanity/lib/utils'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts, categories } = await getSitemapEntries()

  let latestPostDate: Date | undefined

  const postRoutes: MetadataRoute.Sitemap = posts.flatMap((post) => {
    const slug = stripStega(post.slug)
    if (!slug) return []
    const lastModified = parseValidDate(post.updatedAt || post._updatedAt || post.publishedAt)
    if (lastModified && (!latestPostDate || lastModified > latestPostDate)) {
      latestPostDate = lastModified
    }
    return [
      {
        url: `${siteUrl}/blog/${encodeURIComponent(slug)}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      },
    ]
  })

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      ...(latestPostDate ? { lastModified: latestPostDate } : {}),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]

  const categoryRoutes: MetadataRoute.Sitemap = categories.flatMap((cat) => {
    const slug = stripStega(cat.slug)
    if (!slug) return []
    let categoryLastModified: Date | undefined
    for (const entry of cat.postDates || []) {
      const candidate = parseValidDate(entry.updatedAt || entry._updatedAt || entry.publishedAt)
      if (candidate && (!categoryLastModified || candidate > categoryLastModified)) {
        categoryLastModified = candidate
      }
    }
    return [
      {
        url: `${siteUrl}/blog/category/${encodeURIComponent(slug)}`,
        ...(categoryLastModified ? { lastModified: categoryLastModified } : {}),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      },
    ]
  })

  return [...staticRoutes, ...postRoutes, ...categoryRoutes]
}
