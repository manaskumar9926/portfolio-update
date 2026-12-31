import type { ArticleBodyNode, TocHeading } from './types'

/**
 * Removes zero-width / invisible Sanity Visual Editing (stega) characters
 * so SEO metadata, JSON-LD, slugs, and RSS feeds always emit clean strings.
 */
export function stripStega(input: string | undefined | null): string {
  if (!input) return ''
  return input
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '')
    .trim()
}

export function slugifyHeading(text: string): string {
  return stripStega(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function extractTextFromChildren(children: unknown): string {
  if (!Array.isArray(children)) return ''
  return children
    .map((child) => {
      if (child && typeof child === 'object' && 'text' in child && typeof child.text === 'string') {
        return child.text
      }
      return ''
    })
    .join('')
}

/**
 * Extracts heading items from Portable Text blocks for the Table of Contents.
 */
export function extractTocHeadings(body?: ArticleBodyNode[]): TocHeading[] {
  if (!Array.isArray(body)) return []
  const headings: TocHeading[] = []
  const seen = new Map<string, number>()

  for (const node of body) {
    if (!node || typeof node !== 'object' || node._type !== 'block') continue
    const style = 'style' in node && typeof node.style === 'string' ? node.style : ''
    if (style !== 'h1' && style !== 'h2' && style !== 'h3') continue

    const text = stripStega(extractTextFromChildren('children' in node ? node.children : []))
    if (!text) continue

    const baseId = slugifyHeading(text) || 'section'
    const count = seen.get(baseId) ?? 0
    seen.set(baseId, count + 1)
    const id = count === 0 ? baseId : `${baseId}-${count}`

    headings.push({
      id,
      text,
      level: style === 'h1' ? 1 : style === 'h2' ? 2 : 3,
    })
  }

  return headings
}

/**
 * Estimates reading time in minutes (minimum 1 min) from Portable Text content.
 */
export function calculateReadingTime(
  body?: ArticleBodyNode[],
  manualMinutes?: number
): number {
  if (typeof manualMinutes === 'number' && manualMinutes > 0) {
    return Math.round(manualMinutes)
  }

  if (!Array.isArray(body)) return 1

  let words = 0
  for (const node of body) {
    if (!node || typeof node !== 'object') continue
    if (node._type === 'block' && 'children' in node) {
      const text = extractTextFromChildren(node.children)
      words += text.trim().split(/\s+/).filter(Boolean).length
    } else if (node._type === 'code' && 'code' in node && typeof node.code === 'string') {
      words += Math.ceil(node.code.trim().split(/\s+/).filter(Boolean).length * 0.4)
    }
  }

  return Math.max(1, Math.ceil(words / 220))
}

export function formatBlogDate(dateString?: string): string {
  if (!dateString) return ''
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function isExternalHref(href?: string): boolean {
  if (!href) return false
  return /^https?:\/\//i.test(href)
}
