import Link from 'next/link'
import { projects } from '@/lib/dal'
import ProjectCard from './ProjectCard'

export default async function FeaturedProjectList() {
  const result = await projects.findFeatured()

  if (!result.success || !result.data || result.data.length === 0) {
    return null
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of projects that highlight my experience in building scalable,
            high-performance, and user-focused applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.data.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/Projects" className="btn btn-secondary">
            View All Projects →
          </Link>
        </div>
      </div>
    </section>
  )
}
