import type { PortableTextBlock } from '@portabletext/react'

export interface SanityImageAsset {
  _ref?: string
  _id?: string
  url?: string
  metadata?: {
    lqip?: string
    dimensions?: {
      width: number
      height: number
      aspectRatio: number
    }
  }
}

export interface SanityImage {
  _type?: 'image'
  asset?: SanityImageAsset
  alt?: string
  caption?: string
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
  crop?: {
    top: number
    bottom: number
    left: number
    right: number
  }
}

export interface BlogCategory {
  _id: string
  title: string
  slug: string
  description?: string
  postCount?: number
}

export interface BlogAuthor {
  _id: string
  name: string
  slug?: string
  role?: string
  image?: SanityImage
  bio?: string
  social?: {
    github?: string
    linkedin?: string
    twitter?: string
    website?: string
  }
}

export interface BlogSeo {
  metaTitle?: string
  metaDescription?: string
  focusKeyword?: string
  canonicalUrl?: string
  ogImage?: SanityImage
  noIndex?: boolean
}

export interface CodeBlockValue {
  _type: 'code'
  _key?: string
  code?: string
  language?: string
  filename?: string
  highlightedLines?: number[]
}

export interface TableBlockValue {
  _type: 'dataTable'
  _key?: string
  caption?: string
  headers?: string[]
  rows?: { _key?: string; cells?: string[] }[]
}

export type ArticleBodyNode = PortableTextBlock | (SanityImage & { _key?: string }) | CodeBlockValue | TableBlockValue

export interface BlogPostSummary {
  _id: string
  title: string
  slug: string
  excerpt: string
  mainImage?: SanityImage
  publishedAt: string
  _updatedAt?: string
  updatedAt?: string
  featured?: boolean
  readingTime?: number
  estimatedReadingTime?: number
  tags?: string[]
  author?: BlogAuthor
  categories?: BlogCategory[]
}

export interface BlogPostDetail extends BlogPostSummary {
  body?: ArticleBodyNode[]
  seo?: BlogSeo
  prevPost?: { title: string; slug: string } | null
  nextPost?: { title: string; slug: string } | null
}

export interface TocHeading {
  id: string
  text: string
  level: 1 | 2 | 3
}
