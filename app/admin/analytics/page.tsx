import React from 'react'
import type { Metadata } from 'next'
import { isAnalyticsAuthConfigured, isAuthenticatedAdmin } from '@/lib/analytics-auth'
import {
  createEmptyAnalyticsPayload,
  getAnalyticsStats,
} from '@/lib/analytics-query'
import AnalyticsLogin from '@/components/admin/AnalyticsLogin'
import AnalyticsDashboard from '@/components/admin/AnalyticsDashboard'

export const metadata: Metadata = {
  title: 'Portfolio Analytics | Manas Kumar',
  description: 'Private analytics dashboard.',
  robots: {
    index: false,
    follow: false,
  },
}

export const dynamic = 'force-dynamic'

export default async function AdminAnalyticsPage() {
  const authConfigured = isAnalyticsAuthConfigured()
  const authenticated = authConfigured ? await isAuthenticatedAdmin() : false

  if (!authenticated) {
    return <AnalyticsLogin authConfigured={authConfigured} />
  }

  let initialData = createEmptyAnalyticsPayload('30d', false)
  try {
    initialData = await getAnalyticsStats('30d')
  } catch (error) {
    console.error(
      'AdminAnalyticsPage DB error:',
      error instanceof Error ? error.message : 'Unknown error'
    )
  }
  return <AnalyticsDashboard initialData={initialData} />
}
