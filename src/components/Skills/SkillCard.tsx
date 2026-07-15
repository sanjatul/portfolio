import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Media, Skill } from '@/payload-types'

type Props = {
  skill: Skill
}

export default function SkillCard({ skill }: Props) {
  const icon = skill.icon && typeof skill.icon !== 'string' ? (skill.icon as Media) : null

  return (
    <article className="card card-interactive">
      <div className="flex items-center gap-4">
        {icon?.url ? (
          <Image
            src={icon.url}
            alt={icon.alt || skill.name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-lg object-contain"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-primary-subtle)] text-lg font-bold text-[var(--color-primary)]">
            {skill.name.charAt(0)}
          </div>
        )}

        <div className="flex-1">
          <h3 className="font-semibold text-[var(--color-text)]">{skill.name}</h3>
          <div className="mt-1 flex gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`h-3 w-3 ${
                  index < (skill.level ?? 0)
                    ? 'fill-[var(--color-primary)] text-[var(--color-primary)]'
                    : 'fill-[var(--color-border)] text-[var(--color-border)]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
