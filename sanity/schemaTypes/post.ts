import { defineArrayMember, defineField, defineType } from 'sanity'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'

export const postType = defineType({
  name: 'post',
  title: 'Article',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Publishing' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ── Content Group ─────────────────────────────────────────────
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required().min(5).max(120),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'content',
      description: 'Auto-generated from title. Must be unique across articles.',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: (input) =>
          input
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .slice(0, 96),
      },
      validation: (rule) =>
        rule.required().custom((slug) => {
          if (!slug?.current) return 'A URL slug is required.'
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current)) {
            return 'Use only lowercase letters, numbers, and hyphens (no spaces or trailing hyphens).'
          }
          return true
        }),
    }),
    defineField({
      name: 'excerpt',
      title: 'Short Excerpt',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Displayed on article cards and used as the fallback SEO meta description.',
      validation: (rule) => rule.required().min(20).max(280),
    }),
    defineField({
      name: 'mainImage',
      title: 'Featured / Cover Image',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Important for SEO and screen readers.',
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined
              if (parent?.asset && !alt) {
                return 'Please add alt text when uploading a cover image.'
              }
              return true
            }),
        }),
        defineField({
          name: 'caption',
          title: 'Caption',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Article Body',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 1', value: 'h1' },
            { title: 'Heading 2', value: 'h2' },
            { title: 'Heading 3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet list', value: 'bullet' },
            { title: 'Numbered list', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
              { title: 'Inline code', value: 'code' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ['http', 'https', 'mailto', 'tel'],
                      }),
                  }),
                  defineField({
                    name: 'blank',
                    type: 'boolean',
                    title: 'Open in new tab',
                    initialValue: true,
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              validation: (rule) => rule.required().warning('Add alt text for accessibility and SEO.'),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        }),
        defineArrayMember({
          type: 'code',
          title: 'Code Block',
          options: {
            withFilename: true,
            language: 'typescript',
            languageAlternatives: [
              { title: 'TypeScript', value: 'typescript' },
              { title: 'TSX', value: 'tsx' },
              { title: 'JavaScript', value: 'javascript' },
              { title: 'JSX', value: 'jsx' },
              { title: 'HTML', value: 'html' },
              { title: 'CSS', value: 'css' },
              { title: 'JSON', value: 'json' },
              { title: 'Bash / Shell', value: 'bash' },
              { title: 'SQL', value: 'sql' },
              { title: 'YAML', value: 'yaml' },
              { title: 'Python', value: 'python' },
              { title: 'Go', value: 'go' },
              { title: 'Dockerfile', value: 'dockerfile' },
              { title: 'Plain Text', value: 'text' },
            ],
          },
        }),
        defineArrayMember({
          name: 'dataTable',
          title: 'Table',
          type: 'object',
          fields: [
            defineField({
              name: 'caption',
              title: 'Table Caption (optional)',
              type: 'string',
            }),
            defineField({
              name: 'headers',
              title: 'Column Headers',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (rule) => rule.min(1),
            }),
            defineField({
              name: 'rows',
              title: 'Rows',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'tableRow',
                  title: 'Row',
                  fields: [
                    defineField({
                      name: 'cells',
                      title: 'Cells',
                      type: 'array',
                      of: [{ type: 'string' }],
                    }),
                  ],
                  preview: {
                    select: { cells: 'cells' },
                    prepare({ cells }: { cells?: string[] }) {
                      return {
                        title: cells?.filter(Boolean).join(' | ') || 'Empty row',
                      }
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              caption: 'caption',
              headers: 'headers',
            },
            prepare({ caption, headers }: { caption?: string; headers?: string[] }) {
              return {
                title: caption || 'Table',
                subtitle: headers?.join(' · ') || 'No headers',
              }
            },
          },
        }),
      ],
    }),

    // ── Publishing Group ──────────────────────────────────────────
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'meta',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      group: 'meta',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'category' }] })],
      validation: (rule) => rule.unique().max(4),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'meta',
      options: { layout: 'tags' },
      of: [{ type: 'string' }],
      validation: (rule) => rule.unique().max(10),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      group: 'meta',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated Date (optional)',
      type: 'datetime',
      group: 'meta',
      description: 'Defaults to Sanity document modification time if left empty.',
    }),
    defineField({
      name: 'featured',
      title: 'Featured Article',
      type: 'boolean',
      group: 'meta',
      initialValue: false,
    }),
    defineField({
      name: 'readingTime',
      title: 'Estimated Reading Time (minutes)',
      type: 'number',
      group: 'meta',
      description: 'Optional override. Leave blank to auto-calculate from word count.',
      validation: (rule) => rule.integer().min(1).max(120),
    }),

    // ── SEO Group ─────────────────────────────────────────────────
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      group: 'seo',
      description: 'Leave blank to automatically fall back to article title, excerpt, and cover image.',
      fields: [
        defineField({
          name: 'metaTitle',
          title: 'SEO Title',
          type: 'string',
          description: 'Recommended length: 50–60 characters.',
          validation: (rule) => rule.max(70).warning('Keep under 60 characters for best search display.'),
        }),
        defineField({
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          rows: 3,
          description: 'Recommended length: 140–160 characters.',
          validation: (rule) => rule.max(170).warning('Keep under 160 characters for best search display.'),
        }),
        defineField({
          name: 'focusKeyword',
          title: 'Focus Keyword (Editorial Guidance)',
          type: 'string',
          description: 'Internal note to help keep the article focused on one topic.',
        }),
        defineField({
          name: 'canonicalUrl',
          title: 'Canonical URL Override (optional)',
          type: 'url',
          description: 'Only set if this article was originally published elsewhere.',
          validation: (rule) => rule.uri({ scheme: ['https', 'http'] }),
        }),
        defineField({
          name: 'ogImage',
          title: 'Open Graph Image Override',
          type: 'image',
          options: { hotspot: true },
          description: 'Recommended size: 1200×630px. Falls back to cover image.',
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            }),
          ],
        }),
        defineField({
          name: 'noIndex',
          title: 'Hide from Search Engines (noindex)',
          type: 'boolean',
          initialValue: false,
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Published Date (Newest First)',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'Published Date (Oldest First)',
      name: 'publishedAtAsc',
      by: [{ field: 'publishedAt', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      publishedAt: 'publishedAt',
      featured: 'featured',
      media: 'mainImage',
    },
    prepare({ title, author, publishedAt, featured, media }) {
      const dateStr = publishedAt
        ? new Date(publishedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : 'Unscheduled'
      const prefix = featured ? '★ ' : ''
      return {
        title: `${prefix}${title || 'Untitled Article'}`,
        subtitle: [author, dateStr].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
