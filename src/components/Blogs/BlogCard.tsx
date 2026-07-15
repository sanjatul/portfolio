import Image from 'next/image'
import Link from 'next/link'
import { Calendar } from 'lucide-react'
import { Blog } from '@/payload-types'

type Props = {
  blog: Blog
}

export default function BlogCard({ blog }: Props) {
  const imageUrl =
    blog.image && typeof blog.image !== 'string' ? blog.image.url : undefined

  return (
    <Link href={`/Blogs/${blog.slug}`} className="card card-interactive group">
      {imageUrl && (
        <div className="relative h-48 w-full overflow-hidden rounded-lg bg-[var(--color-surface)]">
          <Image
            src={imageUrl}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}

      <div className="mt-4">
        <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
          <Calendar size={14} />
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>

        <h3 className="mt-2 card-title">{blog.title}</h3>

        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          {blog.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {blog.relatedTags?.map((tag) => {
            if (typeof tag === 'string') return null
            return (
              <span key={tag.id} className="badge text-xs">
                #{tag.title}
              </span>
            )
          })}
        </div>
      </div>
    </Link>
  )
}
