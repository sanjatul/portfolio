import type { GlobalConfig } from 'payload'

export const Contact: GlobalConfig = {
  slug: 'contact',
  label: 'Contact',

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
          label: 'Contact Content',
          fields: [
            {
              name: 'headline',
              type: 'text',
              label: 'Section Headline',
              defaultValue: 'Get In Touch',
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Section Description',
              admin: {
                description: 'Brief text encouraging visitors to reach out.',
              },
            },
          ],
        },
        {
          label: 'Contact Information',
          fields: [
            {
              type: 'group',
              name: 'contactInfo',
              label: 'Contact Details',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'email',
                      type: 'email',
                      label: 'Email Address',
                      required: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'phone',
                      type: 'text',
                      label: 'Phone Number',
                      admin: { width: '50%' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'location',
                      type: 'text',
                      label: 'Location / Address',
                      admin: { width: '50%' },
                    },
                    {
                      name: 'availability',
                      type: 'text',
                      label: 'Availability',
                      defaultValue: 'Available for freelance and full-time opportunities',
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Social Links',
          fields: [
            {
              name: 'socialLinks',
              type: 'array',
              label: 'Social Media Links',
              admin: {
                description: 'Add your social media profiles.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'text',
                      label: 'Platform',
                      required: true,
                      admin: { width: '30%' },
                    },
                    {
                      name: 'url',
                      type: 'text',
                      label: 'URL',
                      required: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'icon',
                      type: 'text',
                      label: 'Icon Class',
                      admin: {
                        width: '20%',
                        description: 'Icon identifier (e.g., github, linkedin).',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Form Settings',
          fields: [
            {
              name: 'formSettings',
              type: 'group',
              label: 'Contact Form Configuration',
              fields: [
                {
                  name: 'enabled',
                  type: 'checkbox',
                  label: 'Enable Contact Form',
                  defaultValue: true,
                },
                {
                  name: 'submitButtonText',
                  type: 'text',
                  label: 'Submit Button Text',
                  defaultValue: 'Send Message',
                },
                {
                  name: 'successMessage',
                  type: 'textarea',
                  label: 'Success Message',
                  defaultValue: 'Thank you for your message! I will get back to you soon.',
                },
                {
                  name: 'webhookUrl',
                  type: 'text',
                  label: 'Webhook URL',
                  admin: {
                    description: 'Optional webhook URL to send form submissions to (e.g., Zapier, Make.com).',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
