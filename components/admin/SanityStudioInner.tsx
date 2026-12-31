'use client'

import React from 'react'
import { NextStudio } from 'next-sanity/studio/client-component'
import config from '@/sanity/config'

export default function SanityStudioInner() {
  return <NextStudio config={config} />
}
