import type { StructureResolver } from 'sanity/structure'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { StarIcon } from '@sanity/icons/Star'
import { TagIcon } from '@sanity/icons/Tag'
import { UserIcon } from '@sanity/icons/User'
import { EditIcon } from '@sanity/icons/Edit'
import { CheckmarkCircleIcon } from '@sanity/icons/CheckmarkCircle'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Blog CMS')
    .items([
      S.listItem()
        .title('Availability Settings')
        .id('availabilitySettings')
        .icon(CheckmarkCircleIcon)
        .child(
          S.document()
            .schemaType('availability')
            .documentId('availabilitySettings')
            .title('Availability Settings')
        ),
      S.divider(),
      S.listItem()
        .title('All Articles')
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList('post')
            .title('All Articles')
            .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
        ),
      S.listItem()
        .title('Featured Articles')
        .icon(StarIcon)
        .child(
          S.documentList()
            .title('Featured Articles')
            .filter('_type == "post" && featured == true')
            .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
        ),
      S.listItem()
        .title('Draft Articles')
        .icon(EditIcon)
        .child(
          S.documentList()
            .title('Draft Articles')
            .filter('_type == "post" && _id in path("drafts.**")')
            .defaultOrdering([{ field: '_updatedAt', direction: 'desc' }])
        ),
      S.divider(),
      S.listItem()
        .title('Categories')
        .icon(TagIcon)
        .child(S.documentTypeList('category').title('Categories')),
      S.listItem()
        .title('Authors')
        .icon(UserIcon)
        .child(S.documentTypeList('author').title('Authors')),
    ])
