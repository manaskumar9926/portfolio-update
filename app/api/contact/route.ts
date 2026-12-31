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

const SITE_URL = 'https://www.ermanas.in'
const EMAIL_FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

function buildMailtoHref(email: string, subject?: string): string {
  const safeAddress = email
    .split('@')
    .map((part) => encodeURIComponent(part))
    .join('@')
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : ''
  return escapeHtml(`mailto:${safeAddress}${query}`)
}

interface EmailShellOptions {
  preheader: string
  headerLabel: string
  bodyHtml: string
  footerNote: string
}

function buildEmailShell({
  preheader,
  headerLabel,
  bodyHtml,
  footerNote,
}: EmailShellOptions): string {
  const year = new Date().getFullYear()
  const safePreheader = escapeHtml(preheader)
  const safeHeaderLabel = escapeHtml(headerLabel)
  const safeFooterNote = escapeHtml(footerNote)

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>Manas Kumar — Portfolio</title>
  <style type="text/css">
    @media only screen and (max-width: 480px) {
      .email-outer-pad { padding: 16px 10px !important; }
      .email-header-pad { padding: 20px !important; }
      .email-header-stack { display: block !important; width: 100% !important; text-align: left !important; padding: 12px 0 0 0 !important; }
      .email-header-brand { display: block !important; width: 100% !important; }
      .email-body-pad { padding: 24px 20px 22px 20px !important; }
      .email-footer-pad { padding: 16px 20px !important; }
      .email-detail-label { width: 84px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f1f2f8;font-family:${EMAIL_FONT_STACK};color:#0f172a;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">
    ${safePreheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:#f1f2f8;border-collapse:collapse;">
    <tr>
      <td align="center" class="email-outer-pad" style="padding:32px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #e2e5f0;border-radius:16px;border-collapse:separate;overflow:hidden;">
          <!-- Subtle Indigo Top Accent Bar -->
          <tr>
            <td style="height:3px;line-height:3px;font-size:1px;background-color:#6366f1;mso-line-height-rule:exactly;">&nbsp;</td>
          </tr>
          <!-- Dark Cinematic Brand Header -->
          <tr>
            <td class="email-header-pad" style="background-color:#0b0c12;padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;">
                <tr>
                  <td valign="middle" class="email-header-brand" style="padding:0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
                      <tr>
                        <td valign="middle" style="padding-right:12px;">
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
                            <tr>
                              <td align="center" valign="middle" width="38" height="38" style="width:38px;height:38px;background-color:#151826;border:1px solid #2d3250;border-radius:10px;font-family:${EMAIL_FONT_STACK};font-size:15px;font-weight:800;letter-spacing:-0.04em;color:#f8fafc;line-height:38px;text-align:center;">
                                M<span style="color:#818cf8;">K</span>
                              </td>
                            </tr>
                          </table>
                        </td>
                        <td valign="middle" style="padding:0;">
                          <div style="font-family:${EMAIL_FONT_STACK};font-size:15px;font-weight:700;letter-spacing:-0.015em;color:#f8fafc;line-height:1.25;">
                            Manas Kumar
                          </div>
                          <div style="font-family:${EMAIL_FONT_STACK};font-size:11.5px;font-weight:500;letter-spacing:0.01em;color:#a5b4fc;line-height:1.35;padding-top:2px;">
                            Full Stack Developer &middot; AI &amp; LLM Integration
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle" class="email-header-stack" style="padding:0 0 0 12px;white-space:nowrap;">
                    <span style="display:inline-block;padding:5px 10px;border:1px solid #2a2e45;border-radius:999px;background-color:#141724;font-family:${EMAIL_FONT_STACK};font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#cbd5e1;line-height:1;">
                      ${safeHeaderLabel}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Light Luxury Content Body -->
          <tr>
            <td class="email-body-pad" style="background-color:#ffffff;padding:32px 28px 28px 28px;font-family:${EMAIL_FONT_STACK};color:#1e293b;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Polished Footer -->
          <tr>
            <td class="email-footer-pad" style="background-color:#f8f9fc;border-top:1px solid #e5e7f0;padding:20px 28px;font-family:${EMAIL_FONT_STACK};">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;">
                <tr>
                  <td style="font-size:12px;line-height:1.6;color:#64748b;padding:0;">
                    ${safeFooterNote}
                  </td>
                </tr>
                <tr>
                  <td style="font-size:12px;line-height:1.6;color:#64748b;padding:6px 0 0 0;">
                    &copy; ${year} Manas Kumar &nbsp;&middot;&nbsp;
                    <a href="${SITE_URL}" target="_blank" rel="noopener noreferrer" style="color:#4f46e5;text-decoration:none;font-weight:600;">ermanas.in</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildOwnerNotificationEmail(params: {
  safeName: string
  safeEmail: string
  safeSubject: string
  rawMessage: string
}): { subject: string; text: string; html: string } {
  const { safeName, safeEmail, safeSubject, rawMessage } = params
  const htmlName = escapeHtml(safeName)
  const htmlEmail = escapeHtml(safeEmail)
  const htmlSubject = escapeHtml(safeSubject)
  const htmlMessage = escapeHtml(rawMessage).replace(/\r\n|\r|\n/g, '<br />')
  const replyHref = buildMailtoHref(safeEmail, `Re: ${safeSubject}`)
  const mailtoHref = buildMailtoHref(safeEmail)

  const bodyHtml = `
    <div style="margin:0 0 10px 0;">
      <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#eef2ff;border:1px solid #c7d2fe;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#4338ca;line-height:1;">
        Portfolio Enquiry
      </span>
    </div>
    <h1 style="margin:0 0 8px 0;font-size:22px;font-weight:800;letter-spacing:-0.025em;color:#0f172a;line-height:1.25;">
      New Portfolio Enquiry
    </h1>
    <p style="margin:0 0 22px 0;font-size:14px;line-height:1.6;color:#475569;">
      Someone submitted a new message through the contact form on <a href="${SITE_URL}" target="_blank" rel="noopener noreferrer" style="color:#4f46e5;text-decoration:none;font-weight:600;">ermanas.in</a>.
    </p>

    <!-- Sender Details Table -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;table-layout:fixed;border-collapse:collapse;border:1px solid #e2e5f0;border-radius:12px;margin:0 0 22px 0;background-color:#ffffff;">
      <tr>
        <td width="110" valign="top" class="email-detail-label" style="width:110px;padding:12px 14px;background-color:#f8f9fc;border-bottom:1px solid #e2e5f0;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#64748b;">
          Name
        </td>
        <td valign="top" style="padding:12px 14px;border-bottom:1px solid #e2e5f0;font-size:14px;font-weight:600;color:#0f172a;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;">
          ${htmlName}
        </td>
      </tr>
      <tr>
        <td width="110" valign="top" class="email-detail-label" style="width:110px;padding:12px 14px;background-color:#f8f9fc;border-bottom:1px solid #e2e5f0;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#64748b;">
          Email
        </td>
        <td valign="top" style="padding:12px 14px;border-bottom:1px solid #e2e5f0;font-size:14px;color:#0f172a;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;">
          <a href="${mailtoHref}" style="color:#4f46e5;text-decoration:none;font-weight:600;">${htmlEmail}</a>
        </td>
      </tr>
      <tr>
        <td width="110" valign="top" class="email-detail-label" style="width:110px;padding:12px 14px;background-color:#f8f9fc;border-bottom:1px solid #e2e5f0;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#64748b;">
          Subject
        </td>
        <td valign="top" style="padding:12px 14px;border-bottom:1px solid #e2e5f0;font-size:14px;font-weight:500;color:#1e293b;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;">
          ${htmlSubject}
        </td>
      </tr>
      <tr>
        <td width="110" valign="top" class="email-detail-label" style="width:110px;padding:12px 14px;background-color:#f8f9fc;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#64748b;">
          Source
        </td>
        <td valign="top" style="padding:12px 14px;font-size:13.5px;color:#475569;">
          ermanas.in Contact Form
        </td>
      </tr>
    </table>

    <!-- Message Block -->
    <div style="margin:0 0 8px 0;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#64748b;">
      Message
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;table-layout:fixed;border-collapse:collapse;margin:0 0 24px 0;">
      <tr>
        <td style="padding:16px 18px;background-color:#f8f9fc;border:1px solid #e2e5f0;border-left:3px solid #6366f1;border-radius:10px;font-size:14.5px;line-height:1.7;color:#1e293b;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;">
          ${htmlMessage}
        </td>
      </tr>
    </table>

    <!-- Quick Reply Button -->
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">
      <tr>
        <td align="center" style="border-radius:999px;background-color:#0f172a;">
          <a href="${replyHref}" style="display:inline-block;padding:12px 22px;font-family:${EMAIL_FONT_STACK};font-size:13.5px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;line-height:1;">
            Reply to ${htmlName} &rarr;
          </a>
        </td>
      </tr>
    </table>`

  const text = [
    'New Portfolio Enquiry',
    '',
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Subject: ${safeSubject}`,
    'Source: ermanas.in Contact Form',
    '',
    'Message:',
    rawMessage,
    '',
    '---',
    'Reply directly to this email to respond.',
    SITE_URL,
  ].join('\n')

  return {
    subject: `Portfolio Contact: ${safeSubject}`,
    text,
    html: buildEmailShell({
      preheader: `New enquiry from ${safeName} (${safeEmail}) via ermanas.in Contact Form.`,
      headerLabel: 'New Enquiry',
      bodyHtml,
      footerNote: 'Submitted via ermanas.in Contact Form. Reply directly to this email to respond to the sender.',
    }),
  }
}

function buildCustomerConfirmationEmail(safeName: string): {
  subject: string
  text: string
  html: string
} {
  const htmlName = escapeHtml(safeName)

  const bodyHtml = `
    <div style="margin:0 0 12px 0;">
      <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#eef2ff;border:1px solid #c7d2fe;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#4338ca;line-height:1;">
        Message Received
      </span>
    </div>
    <h1 style="margin:0 0 14px 0;font-size:22px;font-weight:800;letter-spacing:-0.025em;color:#0f172a;line-height:1.25;">
      Hi ${htmlName},
    </h1>
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.68;color:#334155;">
      Thank you for reaching out through <a href="${SITE_URL}" target="_blank" rel="noopener noreferrer" style="color:#4f46e5;text-decoration:none;font-weight:600;">ermanas.in</a>. I&apos;m confirming that your enquiry has been received successfully.
    </p>
    <p style="margin:0 0 22px 0;font-size:15px;line-height:1.68;color:#334155;">
      I will personally review your message and get back to you <strong style="color:#0f172a;">within 24 hours</strong>.
    </p>

    <!-- What to Expect Summary -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;margin:0 0 26px 0;">
      <tr>
        <td style="padding:16px 18px;background-color:#f8f9fc;border:1px solid #e2e5f0;border-left:3px solid #6366f1;border-radius:10px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:0 0 6px 0;font-size:11.5px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#64748b;">
                What happens next
              </td>
            </tr>
            <tr>
              <td style="padding:3px 0;font-size:13.5px;line-height:1.55;color:#334155;">
                <strong style="color:#0f172a;">Status:</strong> Enquiry received
              </td>
            </tr>
            <tr>
              <td style="padding:3px 0;font-size:13.5px;line-height:1.55;color:#334155;">
                <strong style="color:#0f172a;">Review:</strong> Personally read by Manas Kumar
              </td>
            </tr>
            <tr>
              <td style="padding:3px 0;font-size:13.5px;line-height:1.55;color:#334155;">
                <strong style="color:#0f172a;">Expected reply:</strong> Within 24 hours
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- Website CTA -->
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;margin:0 0 26px 0;">
      <tr>
        <td align="center" style="border-radius:999px;background-color:#0f172a;">
          <a href="${SITE_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 24px;font-family:${EMAIL_FONT_STACK};font-size:13.5px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;line-height:1;">
            Visit ermanas.in &rarr;
          </a>
        </td>
      </tr>
    </table>

    <p style="margin:0;font-size:14.5px;line-height:1.65;color:#334155;">
      Best regards,<br />
      <strong style="color:#0f172a;font-size:15px;">Manas Kumar</strong><br />
      <span style="font-size:13px;color:#64748b;">Full Stack Developer &middot; AI &amp; LLM Integration</span>
    </p>`

  const text = [
    `Hi ${safeName},`,
    '',
    'Thank you for reaching out via ermanas.in.',
    'This is a quick confirmation that your enquiry has been received successfully.',
    '',
    'I will personally review your message and respond within 24 hours.',
    '',
    'Best regards,',
    'Manas Kumar',
    'Full Stack Developer | AI & LLM Integration',
    SITE_URL,
    '',
    '---',
    'Automated confirmation from the ermanas.in contact form.',
  ].join('\n')

  return {
    subject: 'Thanks for reaching out — Manas Kumar',
    text,
    html: buildEmailShell({
      preheader: 'Your enquiry has been received — I will personally review it and reply within 24 hours.',
      headerLabel: 'Confirmation',
      bodyHtml,
      footerNote: 'This is an automated confirmation from the ermanas.in contact form. No reply is needed.',
    }),
  }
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

    const ownerEmail = buildOwnerNotificationEmail({
      safeName,
      safeEmail,
      safeSubject,
      rawMessage: message,
    })
    const customerEmail = buildCustomerConfirmationEmail(safeName)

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
      subject: ownerEmail.subject,
      text: ownerEmail.text,
      html: ownerEmail.html,
    })

    // Isolated acknowledgement (never echoes submitted message content)
    try {
      await transporter.sendMail({
        from: `"Manas Kumar" <${emailUser}>`,
        to: safeEmail,
        subject: customerEmail.subject,
        text: customerEmail.text,
        html: customerEmail.html,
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
