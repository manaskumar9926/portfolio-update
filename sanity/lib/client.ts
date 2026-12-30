import { createClient } from 'next-sanity'
import { apiVersion, dataset, isSanityConfigured, projectId } from '../env'

/**
 * Standard published-only Sanity client used for sitemap, RSS, and metadata fallbacks.
 * Never holds write credentials.
 */
export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null
