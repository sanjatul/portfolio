import type { CollectionConfig } from 'payload'

export const Certifications: CollectionConfig = {
  slug: 'certifications',

  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'issuer', 'issueDate', 'displayOrder'],
  },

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
          label: 'General',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  label: 'Certification Name',
                  required: true,
                  admin: { width: '60%' },
                },
                {
                  name: 'slug',
                  type: 'text',
                  label: 'Slug',
                  required: true,
                  unique: true,
                  admin: { width: '40%' },
                },
              ],
            },
            {
              name: 'issuer',
              type: 'text',
              label: 'Issuing Organization',
              required: true,
            },
            {
              name: 'credentialId',
              type: 'text',
              label: 'Credential ID',
              admin: {
                description: 'Unique identifier for the certification.',
              },
            },
            {
              name: 'credentialUrl',
              type: 'text',
              label: 'Credential URL',
              admin: {
                description: 'Link to verify the certification.',
              },
            },
          ],
        },
        {
          label: 'Dates',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'issueDate',
                  type: 'date',
                  label: 'Issue Date',
                  required: true,
                  admin: { width: '50%' },
                },
                {
                  name: 'expirationDate',
                  type: 'date',
                  label: 'Expiration Date',
                  admin: {
                    width: '50%',
                    description: 'Leave empty if the certification does not expire.',
                  },
                },
              ],
            },
            {
              name: 'doesNotExpire',
              type: 'checkbox',
              label: 'Does Not Expire',
              defaultValue: false,
              admin: {
                description: 'Check this if the certification never expires.',
              },
            },
          ],
        },
        {
          label: 'Media',
          fields: [
            {
              name: 'badge',
              type: 'upload',
              label: 'Certification Badge',
              relationTo: 'media',
              admin: {
                description: 'Badge image or logo of the certification.',
              },
            },
          ],
        },
        {
          label: 'Display',
          fields: [
            {
              name: 'displayOrder',
              type: 'number',
              label: 'Display Order',
              defaultValue: 0,
              admin: {
                description: 'Lower numbers appear first.',
              },
            },
            {
              name: 'featured',
              type: 'checkbox',
              label: 'Featured',
              defaultValue: false,
              admin: {
                description: 'Featured certifications are highlighted on the homepage.',
              },
            },
          ],
        },
        {
          label: 'Description',
          fields: [
            {
              name: 'description',
              type: 'textarea',
              label: 'Short Description',
              maxLength: 200,
              admin: {
                description: 'Brief description of what this certification covers.',
              },
            },
          ],
        },
      ],
    },
  ],

  timestamps: true,
}
