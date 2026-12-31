import type { Metadata } from 'next'
import StudioClient from '@/components/admin/StudioClient'

export const metadata: Metadata = {
  title: 'Blog Studio | Manas Kumar',
  description: 'Sanity CMS editorial dashboard for managing articles.',
  robots: {
    index: false,
    follow: false,
  },
}

export const dynamic = 'force-dynamic'

export default function AdminStudioPage() {
  return <StudioClient />
}
