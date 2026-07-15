import { globals } from '@/lib/dal'
import { Mail, MapPin, Phone } from 'lucide-react'

export default async function ContactSection() {
  const result = await globals.getContact()

  if (!result.success || !result.data) {
    return null
  }

  const contact = result.data

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{contact.headline || 'Get In Touch'}</h2>
          {contact.description && (
            <p className="section-subtitle">{contact.description}</p>
          )}
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="card">
            <h3 className="mb-6 text-xl font-semibold">Contact Information</h3>

            <div className="space-y-4">
              {contact.contactInfo?.email && (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-subtle)]">
                    <Mail className="h-5 w-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-text-muted)]">Email</p>
                    <p className="text-[var(--color-text)]">{contact.contactInfo.email}</p>
                  </div>
                </div>
              )}

              {contact.contactInfo?.phone && (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-subtle)]">
                    <Phone className="h-5 w-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-text-muted)]">Phone</p>
                    <p className="text-[var(--color-text)]">{contact.contactInfo.phone}</p>
                  </div>
                </div>
              )}

              {contact.contactInfo?.location && (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-subtle)]">
                    <MapPin className="h-5 w-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--color-text-muted)]">Location</p>
                    <p className="text-[var(--color-text)]">{contact.contactInfo.location}</p>
                  </div>
                </div>
              )}
            </div>

            {contact.contactInfo?.availability && (
              <div className="mt-6 rounded-lg bg-[var(--color-bg-subtle)] p-4">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {contact.contactInfo.availability}
                </p>
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="mb-6 text-xl font-semibold">Connect</h3>

            {contact.socialLinks && contact.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {contact.socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            )}

            {contact.formSettings?.enabled && (
              <div className="mt-8">
                <p className="text-sm text-[var(--color-text-muted)]">
                  Contact form coming soon...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
