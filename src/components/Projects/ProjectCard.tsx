import Image from 'next/image'
import Link from 'next/link'
import { Project } from '@/payload-types'

type Props = {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  const imageUrl =
    project.thumbnail && typeof project.thumbnail !== 'string'
      ? project.thumbnail.url
      : undefined

  return (
    <div className="card card-interactive group">
      <Link href={`/Projects/${project.slug}`}>
        <div className="relative h-48 w-full overflow-hidden rounded-lg bg-[var(--color-surface)]">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={project.title || 'Project Image'}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>
      </Link>

      <div className="mt-4">
        <Link href={`/Projects/${project.slug}`}>
          <h3 className="card-title">{project.title}</h3>
        </Link>

        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies?.slice(0, 3).map((tech) => {
            if (typeof tech === 'string') return null
            return (
              <span key={tech.id} className="badge badge-primary text-xs">
                {tech.name}
              </span>
            )
          })}
        </div>

        <div className="mt-4 flex gap-4">
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-sm"
            >
              GitHub →
            </Link>
          )}

          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-sm"
            >
              Live Demo →
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
