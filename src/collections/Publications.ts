import type { CollectionConfig } from 'payload'

export const Publications: CollectionConfig = {
  slug: 'publications',

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'publicationDate', 'displayOrder'],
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
                  name: 'title',
                  type: 'text',
                  label: 'Publication Title',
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
              name: 'type',
              type: 'select',
              label: 'Publication Type',
              required: true,
              options: [
                { label: 'Blog Post', value: 'blog' },
                { label: 'Article', value: 'article' },
                { label: 'Research Paper', value: 'paper' },
                { label: 'Tutorial', value: 'tutorial' },
                { label: 'Case Study', value: 'case-study' },
                { label: 'Video', value: 'video' },
                { label: 'Podcast', value: 'podcast' },
                { label: 'Conference Talk', value: 'talk' },
                { label: 'Other', value: 'other' },
              ],
              defaultValue: 'blog',
            },
            {
              name: 'publicationName',
              type: 'text',
              label: 'Publication Platform',
              admin: {
                description: 'Where it was published (e.g., Medium, Dev.to, Company Blog).',
              },
            },
          ],
        },
        {
          label: 'Content',
          fields: [
            {
              name: 'excerpt',
              type: 'textarea',
              label: 'Excerpt / Summary',
              required: true,
              maxLength: 300,
              admin: {
                description: 'Brief summary for cards and previews.',
              },
            },
            {
              name: 'content',
              type: 'richText',
              label: 'Full Content',
              admin: {
                description: 'Full article content (optional if linking externally).',
              },
            },
          ],
        },
        {
          label: 'Media',
          fields: [
            {
              name: 'thumbnail',
              type: 'upload',
              label: 'Thumbnail Image',
              relationTo: 'media',
              admin: {
                description: 'Image displayed on the publication card.',
              },
            },
          ],
        },
        {
          label: 'Links',
          fields: [
            {
              type: 'group',
              name: 'links',
              label: 'Publication Links',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'originalUrl',
                      type: 'text',
                      label: 'Original URL',
                      admin: {
                        width: '50%',
                        description: 'Link to the original publication.',
                      },
                    },
                    {
                      name: 'pdfUrl',
                      type: 'text',
                      label: 'PDF URL',
                      admin: {
                        width: '50%',
                        description: 'Direct link to PDF version (if applicable).',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Metadata',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'publicationDate',
                  type: 'date',
                  label: 'Publication Date',
                  required: true,
                  admin: { width: '50%' },
                },
                {
                  name: 'readingTime',
                  type: 'text',
                  label: 'Reading Time',
                  admin: {
                    width: '50%',
                    description: 'e.g., "5 min read".',
                  },
                },
              ],
            },
            {
              name: 'tags',
              type: 'array',
              label: 'Tags',
              admin: {
                description: 'Topics or categories for this publication.',
              },
              fields: [
                {
                  name: 'tag',
                  type: 'text',
                  label: 'Tag',
                  required: true,
                },
              ],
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
                description: 'Featured publications are highlighted on the homepage.',
              },
            },
          ],
        },
      ],
    },
  ],

  timestamps: true,
}
