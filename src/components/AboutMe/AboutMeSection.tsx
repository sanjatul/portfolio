import Image from 'next/image'
import { globals } from '@/lib/dal'

export default async function AboutMeSection() {
  const result = await globals.getAboutMe()

  if (!result.success || !result.data) {
    return null
  }

  const about = result.data
  const imageUrl = about.profileImage?.url

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{about.headline || 'About Me'}</h2>
        </div>

        <div className="flex flex-col items-center gap-12 lg:flex-row">
          {imageUrl && (
            <div className="shrink-0">
              <Image
                src={imageUrl}
                alt={about.profileImage?.alt || 'About me'}
                width={400}
                height={400}
                className="rounded-2xl object-cover"
              />
            </div>
          )}

          <div className="flex-1">
            <div className="card">
              <p className="text-lg leading-relaxed text-[var(--color-text-secondary)]">
                {about.shortBio}
              </p>

              {about.personalInfo && (
                <div className="mt-8 flex flex-wrap gap-4">
                  {about.personalInfo.location && (
                    <span className="badge">
                      📍 {about.personalInfo.location}
                    </span>
                  )}
                  {about.personalInfo.experience && (
                    <span className="badge badge-primary">
                      💼 {about.personalInfo.experience}
                    </span>
                  )}
                  {about.personalInfo.availability && (
                    <span className={`badge ${
                      about.personalInfo.availability === 'available'
                        ? 'badge-success'
                        : about.personalInfo.availability === 'open'
                        ? 'badge-warning'
                        : 'badge-error'
                    }`}>
                      {about.personalInfo.availability === 'available'
                        ? '🟢 Available for Work'
                        : about.personalInfo.availability === 'open'
                        ? '🟡 Open to Opportunities'
                        : '🔴 Not Available'}
                    </span>
                  )}
                </div>
              )}
            </div>

            {about.highlights && about.highlights.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                {about.highlights.map((highlight, index) => (
                  <div key={index} className="card text-center">
                    <div className="text-3xl font-bold text-[var(--color-primary)]">
                      {highlight.value}
                    </div>
                    <div className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      {highlight.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
