import Link from 'next/link'
import BlogCard from './BlogCard'
import { blogs } from '@/lib/dal'

export default async function FeaturedBlogList() {
  const result = await blogs.findFeatured()

  if (!result.success || !result.data || result.data.length === 0) {
    return null
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Blogs</h2>
          <p className="section-subtitle">
            A selection of articles sharing my insights and experiences in software development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.data.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/Blogs" className="btn btn-secondary">
            View All Blogs →
          </Link>
        </div>
      </div>
    </section>
  )
}
