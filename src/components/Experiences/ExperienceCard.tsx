import Link from 'next/link'
import Image from 'next/image'
import { Experience, Media } from '@/payload-types'

interface ExperienceCardProps {
  experience: Experience
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  const imageUrl =
    experience.companyLogo && typeof experience.companyLogo !== 'string'
      ? (experience.companyLogo as Media)
      : null

  return (
    <div className="card card-interactive">
      <div className="flex flex-col gap-5 md:flex-row">
        {imageUrl?.url && (
          <div className="shrink-0">
            <Image
              src={imageUrl.url}
              alt={experience.company}
              width={56}
              height={56}
              className="h-14 w-14 rounded-lg object-cover"
            />
          </div>
        )}

        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text)]">
                {experience.position}
              </h3>
              <p className="text-[var(--color-primary)]">{experience.company}</p>
            </div>

            <span className="badge badge-primary">
              {experience.employmentType?.toUpperCase()}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-4 text-sm text-[var(--color-text-secondary)]">
            {experience.location && <span>📍 {experience.location}</span>}

            <span>
              🗓️ {formatDate(experience.startDate)} -{' '}
              {experience.isCurrent
                ? 'Present'
                : experience.endDate
                  ? formatDate(experience.endDate)
                  : ''}
            </span>
          </div>

          {experience.companyWebsite && (
            <div className="mt-3">
              <Link
                aria-label={`Visit ${experience.company}'s website`}
                href={experience.companyWebsite}
                target="_blank"
                className="link"
              >
                Website →
              </Link>
            </div>
          )}

          {experience.summary && (
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {experience.summary}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
