'use client'

import React from 'react'
import { useFormValue } from 'sanity'

function asText(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback
}

export function AvailabilityPreview() {
  const rawAvailable = useFormValue(['isAvailable'])
  const rawLabel = useFormValue(['statusLabel'])
  const rawMessage = useFormValue(['statusMessage'])
  const rawNotice = useFormValue(['noticePeriod'])
  const rawExperience = useFormValue(['experience'])
  const rawRoles = useFormValue(['preferredRoles'])
  const rawLocation = useFormValue(['preferredLocation'])
  const rawPreference = useFormValue(['workPreference'])

  const isAvailable = typeof rawAvailable === 'boolean' ? rawAvailable : true
  const statusLabel = asText(
    rawLabel,
    isAvailable ? 'Open to Opportunities' : 'Currently Unavailable'
  )
  const statusMessage = asText(
    rawMessage,
    isAvailable
      ? 'Available for New Opportunities.'
      : 'Not actively exploring new roles right now.'
  )
  const noticePeriod = asText(
    rawNotice,
    isAvailable ? '15 Days or Less' : 'Currently Unavailable'
  )
  const experience = asText(rawExperience, '4+ Years')
  const preferredRoles = asText(rawRoles, 'Node.js / Full Stack Developer')
  const preferredLocation = asText(rawLocation, 'Anywhere in India')
  const workPreference = asText(rawPreference, 'To be confirmed')

  const dotColor = isAvailable ? '#34d399' : '#94a3b8'
  const dotRing = isAvailable ? '0 0 0 4px rgba(52, 211, 153, 0.2)' : 'none'

  const details = [
    { label: 'Current Status', value: statusLabel, isStatus: true },
    { label: 'Experience', value: experience },
    { label: 'Preferred Roles', value: preferredRoles },
    { label: 'Notice Period', value: noticePeriod },
    { label: 'Preferred Location', value: preferredLocation },
    { label: 'Work Preference', value: workPreference },
  ]

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        padding: 18,
        borderRadius: 16,
        border: '1px solid rgba(148, 163, 184, 0.25)',
        background:
          'linear-gradient(180deg, rgba(99, 102, 241, 0.06) 0%, rgba(15, 23, 42, 0.02) 100%)',
        fontFamily:
          '"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Top Preview Header Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#6366f1',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              background: '#6366f1',
              display: 'inline-block',
            }}
          />
          Live Preview
        </div>

        <span
          style={{
            fontSize: 11.5,
            fontWeight: 500,
            padding: '3px 10px',
            borderRadius: 999,
            background: 'rgba(148, 163, 184, 0.14)',
            border: '1px solid rgba(148, 163, 184, 0.25)',
            color: 'inherit',
            opacity: 0.8,
          }}
        >
          Click Publish to update portfolio
        </span>
      </div>

      {/* Dark Hero Badge Preview */}
      <div
        style={{
          borderRadius: 14,
          padding: '18px 20px',
          background:
            'radial-gradient(circle at 88% 20%, rgba(99, 102, 241, 0.24), transparent 55%), #090a10',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#f8fafc',
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(203, 213, 225, 0.55)',
            marginBottom: 12,
          }}
        >
          Hero Badge Preview
        </div>

        <div
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 10,
            padding: '7px 14px',
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.07)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            fontSize: 13,
            fontWeight: 600,
            color: '#f8fafc',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              background: dotColor,
              boxShadow: dotRing,
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span>{statusLabel}</span>
          {isAvailable && (
            <>
              <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>·</span>
              <span style={{ color: '#cbd5e1', fontWeight: 400 }}>{noticePeriod}</span>
            </>
          )}
        </div>

        <div
          style={{
            marginTop: 12,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px 14px',
            fontSize: 12.5,
            color: '#cbd5e1',
          }}
        >
          <span>Preferred Location: {preferredLocation}</span>
          <span style={{ color: '#94a3b8' }}>{statusMessage}</span>
        </div>
      </div>

      {/* Light Availability Card Preview */}
      <div
        style={{
          borderRadius: 14,
          padding: '18px 20px',
          background: '#ffffff',
          border: '1px solid rgba(15, 23, 42, 0.08)',
          boxShadow: '0 10px 28px -18px rgba(15, 23, 42, 0.25)',
          color: '#0f172a',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            paddingBottom: 14,
            borderBottom: '1px solid #e2e8f0',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#4f46e5',
                marginBottom: 4,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  background: isAvailable ? '#10b981' : '#94a3b8',
                  display: 'inline-block',
                }}
              />
              Availability Card Preview
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#020617' }}>
              {statusMessage}
            </div>
          </div>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '7px 14px',
              borderRadius: 999,
              background: '#10121a',
              color: '#ffffff',
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            Let&apos;s Discuss Opportunities →
          </span>
        </div>

        <div
          style={{
            marginTop: 14,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '12px 18px',
          }}
        >
          {details.map((item) => (
            <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: '#64748b',
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#0f172a',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {item.isStatus && (
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 999,
                      background: isAvailable ? '#10b981' : '#94a3b8',
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                )}
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
