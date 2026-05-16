import { type SchemaTypeDefinition } from 'sanity'

import { userType } from './userType'
import { postType } from './postType'
import { categoryType } from './categoryType'
import { tagType } from './tagType'
import { commentType } from './commentType'
import { newsletterType } from './newsletterType'
import { siteSettingsType, seoSettingsType } from './siteSettingsType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    userType,
    postType,
    categoryType,
    tagType,
    commentType,
    newsletterType,
    siteSettingsType,
    seoSettingsType,
  ],
}
