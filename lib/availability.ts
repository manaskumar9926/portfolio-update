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

export const DEFAULT_AVAILABILITY: AvailabilityStatus = {
  isAvailable: true,
  statusLabel: 'Open to Opportunities',
  statusMessage: 'Available for New Opportunities.',
  experience: '4+ Years',
  preferredRoles: 'Node.js / Full Stack Developer',
  noticePeriod: '15 Days or Less',
  preferredLocation: 'Anywhere in India',
  workPreference: 'To be confirmed',
}

export function resolveAvailability(
  raw?: RawAvailabilityDocument | null
): AvailabilityStatus {
  const isAvailable =
    typeof raw?.isAvailable === 'boolean'
      ? raw.isAvailable
      : DEFAULT_AVAILABILITY.isAvailable

  const customLabel = stripStega(raw?.statusLabel)
  const statusLabel = customLabel
    ? customLabel
    : isAvailable
      ? DEFAULT_AVAILABILITY.statusLabel
      : 'Currently Unavailable'

  const statusMessage =
    stripStega(raw?.statusMessage) ||
    (isAvailable
      ? DEFAULT_AVAILABILITY.statusMessage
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
      (isAvailable ? DEFAULT_AVAILABILITY.noticePeriod : 'Currently Unavailable'),
    preferredLocation:
      stripStega(raw?.preferredLocation) ||
      DEFAULT_AVAILABILITY.preferredLocation,
    workPreference:
      stripStega(raw?.workPreference) || DEFAULT_AVAILABILITY.workPreference,
  }
}
