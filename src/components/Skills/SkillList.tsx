import SkillCard from './SkillCard'
import { skills } from '@/lib/dal'

export default async function SkillList() {
  const result = await skills.findAll()

  if (!result.success || !result.data || result.data.length === 0) {
    return null
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">
            A selection of skills that highlight my expertise in building scalable,
            high-performance, and user-focused applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {result.data.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  )
}
