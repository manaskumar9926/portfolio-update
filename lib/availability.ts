import { stripStega } from '@/sanity/lib/utils'

export interface AvailabilityStatus {
  isAvailable: boolean
  statusLabel: string
  statusMessage: string
  experience: string
  preferredRoles: string
  noticePeriod: string
  preferredLocation: string
  workPreference: string
}

export interface RawAvailabilityDocument {
  isAvailable?: boolean | null
  statusLabel?: string | null
  statusMessage?: string | null
  experience?: string | null
  preferredRoles?: string | null
  noticePeriod?: string | null
  preferredLocation?: string | null
  workPreference?: string | null
}

/**
 * Conservative fallback used when Sanity is unavailable or unconfigured.
 * Never falsely advertises open availability during a CMS outage.
 */
export const DEFAULT_AVAILABILITY: AvailabilityStatus = {
  isAvailable: false,
  statusLabel: 'Availability Pending',
  statusMessage: 'Connect via email or the contact form to discuss opportunities.',
  experience: '4+ Years',
  preferredRoles: 'Node.js / Full Stack Developer',
  noticePeriod: 'To be confirmed',
  preferredLocation: 'India',
  workPreference: 'To be confirmed',
}

export function resolveAvailability(
  raw?: RawAvailabilityDocument | null
): AvailabilityStatus {
  const isAvailable =
    typeof raw?.isAvailable === 'boolean' ? raw.isAvailable : false

  const customLabel = stripStega(raw?.statusLabel)
  const statusLabel = customLabel
    ? customLabel
    : isAvailable
      ? 'Open to Opportunities'
      : 'Currently Unavailable'

  const statusMessage =
    stripStega(raw?.statusMessage) ||
    (isAvailable
      ? 'Available for New Opportunities.'
      : 'Not actively exploring new roles right now, feel free to connect for future opportunities.')

  return {
    isAvailable,
    statusLabel,
    statusMessage,
    experience: stripStega(raw?.experience) || DEFAULT_AVAILABILITY.experience,
    preferredRoles:
      stripStega(raw?.preferredRoles) || DEFAULT_AVAILABILITY.preferredRoles,
    noticePeriod:
      stripStega(raw?.noticePeriod) ||
      (isAvailable ? 'To be confirmed' : 'Currently Unavailable'),
    preferredLocation:
      stripStega(raw?.preferredLocation) ||
      DEFAULT_AVAILABILITY.preferredLocation,
    workPreference:
      stripStega(raw?.workPreference) || DEFAULT_AVAILABILITY.workPreference,
  }
}
