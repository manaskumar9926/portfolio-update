import { createImageUrlBuilder } from '@sanity/image-url'
import { dataset, isSanityConfigured, projectId } from '../env'
import type { SanityImage } from './types'

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null

export function urlFor(source: SanityImage) {
  if (!builder) return null
  return builder.image(source)
}

export function getSanityImageUrl(
  source: SanityImage | undefined | null,
  options?: { width?: number; height?: number; quality?: number }
): string | null {
  if (!source) return null

  const rawUrl = source.asset?.url
  const hasRef = Boolean(source.asset?._ref || source.asset?._id)

  if (builder && hasRef) {
    let img = builder.image(source).auto('format').quality(options?.quality ?? 82)
    if (options?.width) img = img.width(options.width)
    if (options?.height) img = img.height(options.height)
    if (options?.width && options?.height) img = img.fit('crop')
    return img.url()
  }

  return rawUrl || null
}
