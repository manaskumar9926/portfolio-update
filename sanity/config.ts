'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { codeInput } from '@sanity/code-input'
import { apiVersion, dataset, projectId } from './env'
import { schema } from './schemaTypes'
import { structure } from './structure'

export default defineConfig({
  basePath: '/admin',
  projectId,
  dataset,
  title: 'Manas Blog Studio',
  schema,
  plugins: [
    structureTool({ structure }),
    codeInput(),
  ],
  apiVersion,
})
