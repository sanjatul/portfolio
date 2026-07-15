import ExperienceCard from './ExperienceCard'
import { experience } from '@/lib/dal'

export default async function ExperienceList() {
  const result = await experience.findAll()

  if (!result.success || !result.data || result.data.length === 0) {
    return null
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            My professional journey showcasing the roles I've held and the skills I've honed along the way.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {result.data.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  )
}
