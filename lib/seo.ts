/**
 * Safely serializes JSON-LD payloads for embedding inside a `<script type="application/ld+json">` tag.
 * Escapes `<`, `>`, `&`, and JS line separators to prevent script-tag breakout / XSS.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

export interface ParsedPageParam {
  page: number
  isValid: boolean
}

/**
 * Strictly parses a `?page=` query parameter.
 * Missing/undefined defaults to page 1 (valid).
 * Zero, negative, fractional, non-numeric, or multiple values return `isValid: false`.
 */
export function parsePageParam(raw: string | string[] | undefined): ParsedPageParam {
  if (raw === undefined) {
    return { page: 1, isValid: true }
  }
  if (Array.isArray(raw)) {
    return { page: 1, isValid: false }
  }
  const trimmed = raw.trim()
  if (!/^[1-9]\d*$/.test(trimmed)) {
    return { page: 1, isValid: false }
  }
  const parsed = Number.parseInt(trimmed, 10)
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    return { page: 1, isValid: false }
  }
  return { page: parsed, isValid: true }
}

/**
 * Returns a valid Date instance from an ISO string, or undefined if missing/invalid.
 * Never fabricates a current-date fallback.
 */
export function parseValidDate(input?: string | null): Date | undefined {
  if (!input) return undefined
  const parsed = new Date(input)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed
}
