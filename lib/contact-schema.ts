import { z } from 'zod'

export const contactFormSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email must be under 160 characters.'),
  subject: z
    .string()
    .trim()
    .min(2, 'Please add a short subject.')
    .max(140, 'Subject must be under 140 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Tell me a bit more about your project (min 10 characters).')
    .max(4000, 'Message must be under 4,000 characters.'),
  website: z.string().max(200).optional(), // Honeypot field (must stay empty)
})

export type ContactFormData = z.infer<typeof contactFormSchema>

export const contactApiSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name is required.')
    .max(100, 'Name is too long.'),
  email: z
    .string()
    .trim()
    .email('A valid email address is required.')
    .max(160, 'Email address is too long.'),
  subject: z
    .string()
    .trim()
    .max(140, 'Subject is too long.')
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(4000, 'Message must be under 4,000 characters.'),
  website: z.string().max(200).optional(),
})

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Strips CR/LF characters to prevent email header injection.
 */
export function sanitizeHeaderValue(raw: string): string {
  return raw.replace(/[\r\n]+/g, ' ').trim()
}
