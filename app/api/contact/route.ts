export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import {
  contactApiSchema,
  escapeHtml,
  sanitizeHeaderValue,
} from '@/lib/contact-schema'
import { checkContactRateLimit, getValidatedClientIp } from '@/lib/rate-limit'

const MAX_BODY_BYTES = 16_384

class PayloadTooLargeError extends Error {}

async function readBoundedText(req: Request, maxBytes: number): Promise<string> {
  if (!req.body) {
    const text = await req.text()
    if (Buffer.byteLength(text, 'utf8') > maxBytes) {
      throw new PayloadTooLargeError()
    }
    return text
  }

  const reader = req.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      total += value.byteLength
      if (total > maxBytes) {
        await reader.cancel().catch(() => {})
        throw new PayloadTooLargeError()
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  return Buffer.concat(chunks).toString('utf8')
}

export async function POST(req: Request) {
  try {
    const mediaType = (req.headers.get('content-type') || '')
      .split(';')[0]
      .trim()
      .toLowerCase()
    if (mediaType !== 'application/json') {
      return NextResponse.json(
        { success: false, message: 'Content-Type must be application/json.' },
        { status: 415 }
      )
    }

    const contentLength = Number(req.headers.get('content-length') || '0')
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, message: 'Request payload is too large.' },
        { status: 413 }
      )
    }

    const ip = getValidatedClientIp(req)
    const rateLimit = await checkContactRateLimit(ip)
    if (rateLimit.limited) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many requests. Please wait a few minutes and try again.',
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.resetSeconds),
            'X-RateLimit-Remaining': '0',
          },
        }
      )
    }

    let payload: unknown
    try {
      const rawBody = await readBoundedText(req, MAX_BODY_BYTES)
      payload = JSON.parse(rawBody)
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return NextResponse.json(
          { success: false, message: 'Request payload is too large.' },
          { status: 413 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Invalid request body.' },
        { status: 400 }
      )
    }

    // Check honeypot BEFORE field validation so bots do not receive validation hints
    if (
      payload &&
      typeof payload === 'object' &&
      'website' in payload &&
      typeof (payload as { website?: unknown }).website === 'string' &&
      (payload as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json({
        success: true,
        message: 'Message received.',
      })
    }

    const parsed = contactApiSchema.safeParse(payload)
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || 'Please check your input and try again.',
        },
        { status: 400 }
      )
    }

    const { name, email, subject, message } = parsed.data

    const emailUser = process.env.EMAIL_USER
    const emailPass = process.env.EMAIL_PASS

    if (!emailUser || !emailPass) {
      return NextResponse.json(
        {
          success: false,
          message: 'Contact service is temporarily unavailable. Please email manas@techsunset.com directly.',
        },
        { status: 503 }
      )
    }

    const safeName = sanitizeHeaderValue(name)
    const safeEmail = sanitizeHeaderValue(email)
    const safeSubject = sanitizeHeaderValue(subject || `New inquiry from ${safeName}`)

    const htmlName = escapeHtml(safeName)
    const htmlEmail = escapeHtml(safeEmail)
    const htmlSubject = escapeHtml(safeSubject)
    const htmlMessage = escapeHtml(message).replace(/\n/g, '<br />')

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    })

    // Deliver notification to portfolio owner (replyTo set to sender)
    await transporter.sendMail({
      from: `"Portfolio Contact" <${emailUser}>`,
      to: emailUser,
      replyTo: safeEmail,
      subject: `Portfolio Contact: ${safeSubject}`,
      text: `New Contact Request\n\nName: ${safeName}\nEmail: ${safeEmail}\nSubject: ${safeSubject}\n\n${message}`,
      html: `
        <h2>New Contact Request</h2>
        <p><strong>Name:</strong> ${htmlName}</p>
        <p><strong>Email:</strong> ${htmlEmail}</p>
        <p><strong>Subject:</strong> ${htmlSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${htmlMessage}</p>
      `,
    })

    // Plain, non-amplifying acknowledgement (does not echo attacker message HTML)
    try {
      await transporter.sendMail({
        from: `"Manas Kumar" <${emailUser}>`,
        to: safeEmail,
        subject: 'Thanks for reaching out!',
        text: `Hi ${safeName},\n\nThanks for reaching out via ermanas.in. I received your message and will reply soon.\n\nBest regards,\nManas Kumar`,
        html: `
          <p>Hi <strong>${htmlName}</strong>,</p>
          <p>Thanks for reaching out via <strong>ermanas.in</strong>. I&apos;ve received your message and will get back to you shortly.</p>
          <p>Best regards,<br />Manas Kumar</p>
          <small>Automated confirmation from portfolio contact form.</small>
        `,
      })
    } catch (replyErr) {
      // Do not fail the submission if only the auto-reply fails
      console.error('Contact auto-reply failed:', replyErr instanceof Error ? replyErr.message : 'Unknown error')
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully!',
      },
      {
        headers: {
          'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
      }
    )
  } catch (error: unknown) {
    console.error('Contact API error:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to send message right now. Please try again later.',
      },
      { status: 500 }
    )
  }
}
