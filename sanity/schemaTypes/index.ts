import { type SchemaTypeDefinition } from 'sanity'
import { postType } from './post'
import { categoryType } from './category'
import { authorType } from './author'
import { availabilityType } from './availability'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [postType, categoryType, authorType, availabilityType],
}
