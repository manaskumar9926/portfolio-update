import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { ArticleBodyNode, CodeBlockValue, SanityImage, TableBlockValue, TocHeading } from '@/sanity/lib/types'
import { getSanityImageUrl } from '@/sanity/lib/image'
import { slugifyHeading, stripStega } from '@/sanity/lib/utils'
import CodeBlock from './CodeBlock'

function sanitizeHref(raw: unknown): { href: string; external: boolean } | null {
  if (typeof raw !== 'string') return null
  const cleaned = stripStega(raw)
  if (!cleaned) return null

  // Allow safe internal relative paths (reject protocol-relative "//") and hash links
  if ((cleaned.startsWith('/') && !cleaned.startsWith('//')) || cleaned.startsWith('#')) {
    return { href: cleaned, external: false }
  }

  try {
    const parsed = new URL(cleaned)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { href: parsed.toString(), external: true }
    }
  } catch {
    return null
  }

  return null
}

interface BlogContentProps {
  body?: ArticleBodyNode[]
  headings: TocHeading[]
}

function getHeadingIdFactory(headings: TocHeading[]) {
  let cursor = 0
  return (childrenText: string) => {
    const matched = headings[cursor]
    if (matched) {
      cursor += 1
      return matched.id
    }
    return slugifyHeading(childrenText) || 'section'
  }
}

function extractNodeText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractNodeText).join('')
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractNodeText(node.props.children)
  }
  return ''
}

export default function BlogContent({ body, headings }: BlogContentProps) {
  if (!body || body.length === 0) {
    return (
      <p className="text-slate-400 italic">
        This article does not have body content yet.
      </p>
    )
  }

  const nextHeadingId = getHeadingIdFactory(headings)

  const components: PortableTextComponents = {
    block: {
      h1: ({ children }) => {
        const id = nextHeadingId(extractNodeText(children))
        return (
          <h2
            id={id}
            className="scroll-mt-24 mt-12 mb-4 text-3xl font-bold tracking-tight text-white"
          >
            {children}
          </h2>
        )
      },
      h2: ({ children }) => {
        const id = nextHeadingId(extractNodeText(children))
        return (
          <h2
            id={id}
            className="scroll-mt-24 mt-11 mb-4 text-2xl sm:text-[26px] font-bold tracking-tight text-white"
          >
            {children}
          </h2>
        )
      },
      h3: ({ children }) => {
        const id = nextHeadingId(extractNodeText(children))
        return (
          <h3
            id={id}
            className="scroll-mt-24 mt-8 mb-3 text-xl font-semibold tracking-tight text-slate-100"
          >
            {children}
          </h3>
        )
      },
      normal: ({ children }) => (
        <p className="my-5 text-[16px] sm:text-[17px] leading-[1.82] text-slate-300">
          {children}
        </p>
      ),
      blockquote: ({ children }) => (
        <blockquote className="my-7 border-l-2 border-indigo-400 bg-white/[0.03] px-5 py-4 rounded-r-xl text-slate-200 italic leading-relaxed">
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="my-5 list-disc space-y-2.5 pl-6 text-[16px] sm:text-[17px] leading-[1.75] text-slate-300 marker:text-indigo-400">
          {children}
        </ul>
      ),
      number: ({ children }) => (
        <ol className="my-5 list-decimal space-y-2.5 pl-6 text-[16px] sm:text-[17px] leading-[1.75] text-slate-300 marker:text-indigo-400">
          {children}
        </ol>
      ),
    },
    marks: {
      strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
      em: ({ children }) => <em className="italic text-slate-200">{children}</em>,
      code: ({ children }) => (
        <code className="rounded-md border border-white/10 bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.88em] text-indigo-200">
          {children}
        </code>
      ),
      link: ({ value, children }) => {
        const safe = sanitizeHref(value?.href)
        if (!safe) {
          return <span>{children}</span>
        }
        const openBlank = value?.blank !== false && safe.external
        if (openBlank) {
          return (
            <a
              href={safe.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-300 underline decoration-indigo-400/50 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
            >
              {children}
            </a>
          )
        }
        return (
          <Link
            href={safe.href}
            className="text-indigo-300 underline decoration-indigo-400/50 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
          >
            {children}
          </Link>
        )
      },
    },
    types: {
      image: ({ value }: { value: SanityImage }) => {
        const url = getSanityImageUrl(value, { width: 1200 })
        if (!url) return null
        return (
          <figure className="my-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <Image
                src={url}
                alt={stripStega(value.alt) || 'Article illustration'}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
            </div>
            {value.caption && (
              <figcaption className="mt-2.5 text-center text-xs text-slate-400">
                {stripStega(value.caption)}
              </figcaption>
            )}
          </figure>
        )
      },
      code: ({ value }: { value: CodeBlockValue }) => (
        <CodeBlock
          code={value.code}
          language={value.language}
          filename={value.filename}
        />
      ),
      dataTable: ({ value }: { value: TableBlockValue }) => {
        const headers = value.headers || []
        const rows = value.rows || []
        if (headers.length === 0 && rows.length === 0) return null
        return (
          <div className="my-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#11131c]">
            <table className="w-full text-left text-sm">
              {value.caption && (
                <caption className="px-4 py-3 text-left text-xs font-medium text-slate-400 border-b border-white/10">
                  {stripStega(value.caption)}
                </caption>
              )}
              {headers.length > 0 && (
                <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-slate-300">
                  <tr>
                    {headers.map((header, i) => (
                      <th key={`${header}-${i}`} className="px-4 py-3 font-semibold whitespace-nowrap">
                        {stripStega(header)}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-white/[0.07] text-slate-300">
                {rows.map((row, rowIndex) => (
                  <tr key={row._key || rowIndex} className="hover:bg-white/[0.02]">
                    {(row.cells || []).map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-3 leading-relaxed">
                        {stripStega(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      },
    },
  }

  return (
    <div className="max-w-none">
      <PortableText value={body} components={components} />
    </div>
  )
}
