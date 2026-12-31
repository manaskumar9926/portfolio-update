import { defineLive } from 'next-sanity/live'
import { client } from './client'

const serverToken = process.env.SANITY_API_READ_TOKEN || undefined

/**
 * Live Content API integration for automatic updates without Vercel redeployment.
 * Only initialized when valid Sanity credentials are present so builds remain safe.
 */
const liveInstance = client
  ? defineLive({
      client: client.withConfig({ apiVersion: client.config().apiVersion }),
      serverToken,
      browserToken: false,
    })
  : null

export const SanityLive = liveInstance?.SanityLive ?? null
export const liveSanityFetch = liveInstance?.sanityFetch ?? null
