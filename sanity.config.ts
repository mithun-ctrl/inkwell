import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { schema } from './src/sanity/schemaTypes'
import { projectId, dataset } from './src/sanity/env'

export default defineConfig({
  basePath: '/studio',
  projectId: projectId || '',
  dataset: dataset || '',
  title: 'Inkwell Admin',
  schema,
  plugins: [
    deskTool(),
    visionTool({ defaultApiVersion: '2023-01-01' }),
  ],
})
