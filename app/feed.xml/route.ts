import { NextResponse } from 'next/server'
import { siteUrl } from '@/sanity/env'
import { parseValidDate } from '@/lib/seo'
import { getRssPosts } from '@/sanity/lib/data'
import { stripStega } from '@/sanity/lib/utils'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const posts = await getRssPosts()
  const safeSiteUrl = escapeXml(siteUrl)

  let latestDate: Date | undefined

  const itemsXml = posts
    .map((post) => {
      const slug = stripStega(post.slug)
      if (!slug) return ''
      const title = escapeXml(stripStega(post.title))
      const rawLink = `${siteUrl}/blog/${encodeURIComponent(slug)}`
      const link = escapeXml(rawLink)
      const description = escapeXml(stripStega(post.excerpt))
      const pubDateObj = parseValidDate(post.publishedAt)
      if (pubDateObj && (!latestDate || pubDateObj > latestDate)) {
        latestDate = pubDateObj
      }
      const modDateObj = parseValidDate(post.updatedAt || post._updatedAt)
      if (modDateObj && (!latestDate || modDateObj > latestDate)) {
        latestDate = modDateObj
      }
      const pubDateTag = pubDateObj ? `\n      <pubDate>${pubDateObj.toUTCString()}</pubDate>` : ''
      const creator = escapeXml(stripStega(post.author?.name) || 'Manas Kumar')
      const categories = (post.categories || [])
        .map((c) => stripStega(c.title))
        .filter(Boolean)
        .map((titleText) => `<category>${escapeXml(titleText)}</category>`)
        .join('')

      return `
    <item>
      <title>${title}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${description}</description>${pubDateTag}
      <dc:creator>${creator}</dc:creator>${categories ? `\n      ${categories}` : ''}
    </item>`
    })
    .filter(Boolean)
    .join('')

  const lastBuildTag = latestDate ? `\n    <lastBuildDate>${latestDate.toUTCString()}</lastBuildDate>` : ''

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Manas Kumar — Blog</title>
    <link>${safeSiteUrl}/blog</link>
    <description>Articles, tutorials, and practical engineering notes on Next.js, React, Node.js, TypeScript, and cloud architecture.</description>
    <language>en-us</language>${lastBuildTag}
    <atom:link href="${safeSiteUrl}/feed.xml" rel="self" type="application/rss+xml"/>${itemsXml}
  </channel>
</rss>`

  return new NextResponse(xml.trim(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    },
  })
}
