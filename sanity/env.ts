export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-10-01'

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ermanas.in'
).replace(/\/$/, '')

/**
 * Sanity project IDs only contain lowercase letters, digits, and hyphens.
 * Guarding here lets builds and public routes fall back gracefully before
 * credentials are configured in `.env.local` or Vercel.
 */
export const isSanityConfigured = Boolean(
  projectId && /^[a-z0-9-]+$/.test(projectId)
)
