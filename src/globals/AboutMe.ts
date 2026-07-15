import type { GlobalConfig } from 'payload'

export const AboutMe: GlobalConfig = {
  slug: 'about-me',
  label: 'About Me',

  access: {
    read: ({ req }) => {
      if (req.user) return true
      return {
        or: [
          {
            _status: {
              equals: 'published',
            },
          },
          {
            _status: {
              exists: false,
            },
          },
        ],
      }
    },
  },

  versions: {
    drafts: true,
  },

  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'About Content',
          fields: [
            {
              name: 'headline',
              type: 'text',
              label: 'Section Headline',
              defaultValue: 'About Me',
            },
            {
              name: 'description',
              type: 'richText',
              label: 'About Description',
              required: true,
              admin: {
                description: 'Your detailed bio and introduction. Use rich text for formatting.',
              },
            },
            {
              name: 'shortBio',
              type: 'textarea',
              label: 'Short Bio',
              required: true,
              maxLength: 300,
              admin: {
                description: 'A brief 2-3 sentence bio for cards and previews.',
              },
            },
          ],
        },
        {
          label: 'Media',
          fields: [
            {
              name: 'profileImage',
              type: 'upload',
              label: 'About Section Image',
              relationTo: 'media',
              admin: {
                description: 'Image displayed in the about section.',
              },
            },
          ],
        },
        {
          label: 'Personal Info',
          fields: [
            {
              type: 'group',
              name: 'personalInfo',
              label: 'Personal Information',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'location',
                      type: 'text',
                      label: 'Location',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'experience',
                      type: 'text',
                      label: 'Years of Experience',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'availability',
                      type: 'select',
                      label: 'Availability Status',
                      options: [
                        { label: 'Available for Work', value: 'available' },
                        { label: 'Open to Opportunities', value: 'open' },
                        { label: 'Not Available', value: 'unavailable' },
                      ],
                      defaultValue: 'available',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'email',
                      type: 'email',
                      label: 'Contact Email',
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Highlights',
          fields: [
            {
              name: 'highlights',
              type: 'array',
              label: 'Key Highlights',
              admin: {
                description: 'Key achievements or highlights to display (e.g., projects completed, years of experience).',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'value',
                      type: 'text',
                      label: 'Value',
                      required: true,
                      admin: { width: '30%' },
                    },
                    {
                      name: 'label',
                      type: 'text',
                      label: 'Label',
                      required: true,
                      admin: { width: '40%' },
                    },
                    {
                      name: 'icon',
                      type: 'text',
                      label: 'Icon Class',
                      admin: {
                        width: '30%',
                        description: 'Optional icon class (e.g., from Lucide or Font Awesome).',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
