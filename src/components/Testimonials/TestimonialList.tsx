import TestimonialCard from './TestimonialCard'
import { testimonials } from '@/lib/dal'

export default async function TestimonialList() {
  const result = await testimonials.findAll()

  if (!result.success || !result.data || result.data.length === 0) {
    return null
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Testimonials</h2>
          <p className="section-subtitle">
            Hear from the people I've worked with. Their feedback reflects my commitment
            to delivering high-quality work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {result.data.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
