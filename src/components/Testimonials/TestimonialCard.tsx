import Image from 'next/image'
import { Quote, Star } from 'lucide-react'
import type { Media, Testimonial } from '@/payload-types'

type Props = {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: Props) {
  const photo =
    testimonial.photo && typeof testimonial.photo !== 'string'
      ? (testimonial.photo as Media)
      : null

  return (
    <article className="card relative overflow-hidden">
      <Quote className="absolute right-4 top-4 h-8 w-8 text-[var(--color-border)]" />

      <div className="mb-4 flex gap-1">
        {Array.from({ length: testimonial.rating ?? 5 }).map((_, index) => (
          <Star
            key={index}
            className="h-4 w-4 fill-[var(--color-primary)] text-[var(--color-primary)]"
          />
        ))}
      </div>

      <p className="text-[var(--color-text-secondary)] italic">
        &ldquo;{testimonial.message}&rdquo;
      </p>

      <div className="mt-6 flex items-center gap-4">
        {photo?.url ? (
          <Image
            src={photo.url}
            alt={photo.alt || testimonial.name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-subtle)] text-lg font-semibold text-[var(--color-primary)]">
            {testimonial.name.charAt(0)}
          </div>
        )}

        <div>
          <h4 className="font-semibold text-[var(--color-text)]">{testimonial.name}</h4>
          <p className="text-sm text-[var(--color-text-muted)]">
            {testimonial.designation}
            {testimonial.designation && testimonial.company && ' • '}
            {testimonial.company}
          </p>
        </div>
      </div>
    </article>
  )
}
