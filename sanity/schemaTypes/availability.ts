import { defineField, defineType } from 'sanity'
import { CheckmarkCircleIcon } from '@sanity/icons/CheckmarkCircle'
import { AvailabilityPreview } from '../components/AvailabilityPreview'

export const availabilityType = defineType({
  name: 'availability',
  title: 'Availability Settings',
  type: 'document',
  icon: CheckmarkCircleIcon,
  fieldsets: [
    {
      name: 'statusGroup',
      title: 'Status & Headline',
      description: 'Control your availability badge and headline message shown to recruiters.',
      options: { collapsible: false },
    },
    {
      name: 'preferencesGroup',
      title: 'Role & Work Preferences',
      description: 'These details populate your Availability Details card below the About section.',
      options: { columns: 2, collapsible: false },
    },
  ],
  fields: [
    defineField({
      name: 'livePreview',
      title: 'Live Preview',
      type: 'string',
      readOnly: true,
      components: {
        field: AvailabilityPreview,
      },
    }),
    defineField({
      name: 'isAvailable',
      title: 'Open to Opportunities',
      type: 'boolean',
      description: 'ON shows the green active badge; OFF switches to unavailable.',
      initialValue: true,
      fieldset: 'statusGroup',
    }),
    defineField({
      name: 'statusLabel',
      title: 'Badge Label (Optional)',
      type: 'string',
      description: 'Leave blank for "Open to Opportunities" (ON) or "Currently Unavailable" (OFF).',
      placeholder: 'Open to Opportunities',
      validation: (rule) => rule.max(48),
      fieldset: 'statusGroup',
    }),
    defineField({
      name: 'statusMessage',
      title: 'Short Availability Message',
      type: 'string',
      description: 'Headline shown inside the Hero line and Availability card.',
      placeholder: 'Available for New Opportunities.',
      initialValue: 'Available for New Opportunities.',
      validation: (rule) => rule.max(160),
      fieldset: 'statusGroup',
    }),
    defineField({
      name: 'noticePeriod',
      title: 'Notice Period',
      type: 'string',
      options: {
        list: [
          { title: 'Immediate', value: 'Immediate' },
          { title: '15 Days or Less', value: '15 Days or Less' },
          { title: '30 Days', value: '30 Days' },
          { title: '60 Days', value: '60 Days' },
          { title: 'Currently Unavailable', value: 'Currently Unavailable' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: '15 Days or Less',
      fieldset: 'statusGroup',
    }),
    defineField({
      name: 'experience',
      title: 'Experience Summary',
      type: 'string',
      placeholder: '4+ Years',
      initialValue: '4+ Years',
      validation: (rule) => rule.max(40),
      fieldset: 'preferencesGroup',
    }),
    defineField({
      name: 'workPreference',
      title: 'Work Preference',
      type: 'string',
      options: {
        list: [
          { title: 'To be confirmed', value: 'To be confirmed' },
          { title: 'Remote', value: 'Remote' },
          { title: 'Hybrid', value: 'Hybrid' },
          { title: 'On-site', value: 'On-site' },
          { title: 'Remote / Hybrid', value: 'Remote / Hybrid' },
        ],
      },
      initialValue: 'To be confirmed',
      fieldset: 'preferencesGroup',
    }),
    defineField({
      name: 'preferredRoles',
      title: 'Preferred Roles',
      type: 'string',
      placeholder: 'Node.js / Full Stack Developer',
      initialValue: 'Node.js / Full Stack Developer',
      validation: (rule) => rule.max(100),
      fieldset: 'preferencesGroup',
    }),
    defineField({
      name: 'preferredLocation',
      title: 'Preferred Location',
      type: 'string',
      placeholder: 'Anywhere in India',
      initialValue: 'Anywhere in India',
      validation: (rule) => rule.max(100),
      fieldset: 'preferencesGroup',
    }),
  ],
  preview: {
    select: {
      isAvailable: 'isAvailable',
      statusLabel: 'statusLabel',
      noticePeriod: 'noticePeriod',
    },
    prepare({ isAvailable, statusLabel, noticePeriod }) {
      const active = isAvailable !== false
      return {
        title:
          statusLabel || (active ? 'Open to Opportunities' : 'Currently Unavailable'),
        subtitle: noticePeriod || (active ? 'Available' : 'Unavailable'),
      }
    },
  },
})
