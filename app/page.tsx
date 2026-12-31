import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import About from '@/components/About'
import SkillsMap from '@/components/SkillsMap'
import Work from '@/components/work'
import Resume from '@/components/resume'
import Blog from '@/components/Blog'
import Services from '@/components/Services'
import Contact from '@/components/contact'
import { siteUrl } from '@/sanity/env'
import { getAvailabilitySettings, getLatestPosts } from '@/sanity/lib/data'
import { getSanityImageUrl } from '@/sanity/lib/image'
import { formatBlogDate, stripStega } from '@/sanity/lib/utils'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: {
    canonical: siteUrl,
    types: {
      'application/rss+xml': `${siteUrl}/feed.xml`,
    },
  },
}

export default async function HomePage() {
  const [sanityPosts, availability] = await Promise.all([
    getLatestPosts(3),
    getAvailabilitySettings(),
  ])
  const latestPosts = sanityPosts.map((post) => ({
    id: post._id,
    slug: stripStega(post.slug),
    date: formatBlogDate(post.publishedAt),
    title: stripStega(post.title),
    excerpt: stripStega(post.excerpt),
    cover: getSanityImageUrl(post.mainImage, { width: 800, height: 475 }) || '/images/blog-threejs.webp',
    tag: stripStega(post.categories?.[0]?.title) || 'Article',
  }))

  return (
    <div className="flex flex-col w-full overflow-x-clip">
      <Hero availability={availability} />
      <About availability={availability} />
      <SkillsMap />
      <Work />
      <Resume />
      <Blog sanityPosts={latestPosts} />
      <Services />
      <Contact />
    </div>
  )
}
