import { groq } from 'next-sanity'

const PUBLISHED_FILTER = `_type == "post" && defined(slug.current) && defined(publishedAt) && !(_id in path("drafts.**")) && publishedAt <= now()`
const INDEXABLE_FILTER = `${PUBLISHED_FILTER} && coalesce(seo.noIndex, false) != true`

const POST_CARD_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  mainImage{
    ...,
    asset->{
      _id,
      url,
      metadata {
        lqip,
        dimensions
      }
    }
  },
  publishedAt,
  updatedAt,
  _updatedAt,
  featured,
  readingTime,
  "estimatedReadingTime": coalesce(readingTime, round(length(coalesce(pt::text(body), "")) / 1100)),
  tags,
  author->{
    _id,
    name,
    "slug": slug.current,
    role,
    image{
      ...,
      asset->{ _id, url, metadata { lqip, dimensions } }
    }
  },
  categories[]->{
    _id,
    title,
    "slug": slug.current,
    description
  }
}`

export const FEATURED_POST_QUERY = groq`
  *[${INDEXABLE_FILTER} && featured == true] | order(publishedAt desc)[0] ${POST_CARD_PROJECTION}
`

export const LATEST_POSTS_QUERY = groq`
  *[${INDEXABLE_FILTER}] | order(publishedAt desc)[0...$limit] ${POST_CARD_PROJECTION}
`

export const PAGINATED_POSTS_QUERY = groq`
  {
    "posts": *[${INDEXABLE_FILTER} && _id != $excludeId] | order(publishedAt desc)[$start...$end] ${POST_CARD_PROJECTION},
    "total": count(*[${INDEXABLE_FILTER} && _id != $excludeId])
  }
`

export const POSTS_BY_CATEGORY_QUERY = groq`
  {
    "category": *[_type == "category" && slug.current == $category][0]{
      _id,
      title,
      "slug": slug.current,
      description
    },
    "posts": *[${INDEXABLE_FILTER} && $category in categories[]->slug.current] | order(publishedAt desc)[$start...$end] ${POST_CARD_PROJECTION},
    "total": count(*[${INDEXABLE_FILTER} && $category in categories[]->slug.current])
  }
`

export const ALL_CATEGORIES_QUERY = groq`
  *[_type == "category" && defined(slug.current)] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    "postCount": count(*[${INDEXABLE_FILTER} && references(^._id)])
  }
`

export const POST_BY_SLUG_QUERY = groq`
  *[${PUBLISHED_FILTER} && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage{
      ...,
      asset->{
        _id,
        url,
        metadata { lqip, dimensions }
      }
    },
    body[]{
      ...,
      _type == "image" => {
        ...,
        asset->{
          _id,
          url,
          metadata { lqip, dimensions }
        }
      }
    },
    publishedAt,
    updatedAt,
    _updatedAt,
    featured,
    readingTime,
    "estimatedReadingTime": coalesce(readingTime, round(length(coalesce(pt::text(body), "")) / 1100)),
    tags,
    author->{
      _id,
      name,
      "slug": slug.current,
      role,
      bio,
      social,
      image{
        ...,
        asset->{ _id, url, metadata { lqip, dimensions } }
      }
    },
    categories[]->{
      _id,
      title,
      "slug": slug.current,
      description
    },
    seo{
      metaTitle,
      metaDescription,
      focusKeyword,
      canonicalUrl,
      noIndex,
      ogImage{
        ...,
        asset->{ _id, url, metadata { dimensions } }
      }
    },
    "prevPost": *[${PUBLISHED_FILTER} && publishedAt < ^.publishedAt] | order(publishedAt desc)[0] {
      title,
      "slug": slug.current
    },
    "nextPost": *[${PUBLISHED_FILTER} && publishedAt > ^.publishedAt] | order(publishedAt asc)[0] {
      title,
      "slug": slug.current
    }
  }
`

export const RELATED_POSTS_QUERY = groq`
  *[
    ${INDEXABLE_FILTER}
    && _id != $currentId
    && count((categories[]->slug.current)[@ in $categorySlugs]) > 0
  ] | order(publishedAt desc)[0...3] ${POST_CARD_PROJECTION}
`

export const FALLBACK_RELATED_POSTS_QUERY = groq`
  *[${INDEXABLE_FILTER} && _id != $currentId] | order(publishedAt desc)[0...3] ${POST_CARD_PROJECTION}
`

export const SITEMAP_POSTS_QUERY = groq`
  *[${INDEXABLE_FILTER}] | order(publishedAt desc) {
    "slug": slug.current,
    publishedAt,
    updatedAt,
    _updatedAt
  }
`

export const SITEMAP_CATEGORIES_QUERY = groq`
  *[_type == "category" && defined(slug.current) && count(*[${INDEXABLE_FILTER} && references(^._id)]) > 0] | order(title asc) {
    "slug": slug.current,
    "postDates": *[${INDEXABLE_FILTER} && references(^._id)] {
      publishedAt,
      updatedAt,
      _updatedAt
    }
  }
`

export const RSS_POSTS_QUERY = groq`
  *[${INDEXABLE_FILTER}] | order(publishedAt desc)[0...50] {
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    updatedAt,
    _updatedAt,
    author->{ name },
    categories[]->{ title }
  }
`

export const POST_SLUGS_QUERY = groq`
  *[${PUBLISHED_FILTER}]{ "slug": slug.current }
`

export const AVAILABILITY_QUERY = groq`
  coalesce(
    *[_type == "availability" && _id == "availabilitySettings"][0],
    *[_type == "availability" && !(_id in path("drafts.**"))][0]
  ) {
    isAvailable,
    statusLabel,
    statusMessage,
    experience,
    preferredRoles,
    noticePeriod,
    preferredLocation,
    workPreference
  }
`
