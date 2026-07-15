import { cache } from 'react'
import { draftMode } from 'next/headers'
import type {
  Testimonial,
  Skill,
  Project,
  Blog,
  Experience,
  Hero,
  SiteSetting,
} from '@/payload-types'
import {
  skills as skillsDAL,
  experience as experienceDAL,
  projects as projectsDAL,
  blogs as blogsDAL,
  testimonials as testimonialsDAL,
  globals as globalsDAL,
  type ServiceResult,
} from '@/lib/dal'

// ---------------------------------------------------------------------------
// Error handling wrapper for backward compatibility
// ---------------------------------------------------------------------------

async function safeQuery<T>(
  label: string,
  fallback: T,
  fn: () => Promise<ServiceResult<T>>,
): Promise<T> {
  const result = await fn()
  if (result.success) {
    return result.data ?? fallback
  }
  console.error(`[payload] Failed to fetch "${label}":`, result.error)
  return fallback
}

function emptyArray<T>(): T[] {
  return []
}

// ---------------------------------------------------------------------------
// Collections — simple "get all" queries
// ---------------------------------------------------------------------------

export const getTestimonials = cache((): Promise<Testimonial[]> => {
  return safeQuery('testimonials', emptyArray<Testimonial>(), () =>
    testimonialsDAL.findAll({ sort: 'displayOrder', depth: 1 }),
  )
})

export const getSkills = cache((): Promise<Skill[]> => {
  return safeQuery('skills', emptyArray<Skill>(), () =>
    skillsDAL.findAll({ sort: 'name', depth: 1 }),
  )
})

export const getFeaturedProjects = cache((): Promise<Project[]> => {
  return safeQuery('featured projects', emptyArray<Project>(), () =>
    projectsDAL.findFeatured(),
  )
})

export const getAllProjects = cache((): Promise<Project[]> => {
  return safeQuery('all projects', emptyArray<Project>(), () =>
    projectsDAL.findAll({ sort: 'displayOrder', depth: 1 }),
  )
})

export const getFeaturedBlogs = cache((): Promise<Blog[]> => {
  return safeQuery('featured blogs', emptyArray<Blog>(), () =>
    blogsDAL.findFeatured(),
  )
})

export const getExperiences = cache((): Promise<Experience[]> => {
  return safeQuery('experiences', emptyArray<Experience>(), () =>
    experienceDAL.findAll({ sort: 'displayOrder', depth: 1 }),
  )
})

// ---------------------------------------------------------------------------
// Blogs — search + pagination
// ---------------------------------------------------------------------------

export const getAllBlogs = cache((q?: string, page?: number): Promise<Blog[]> => {
  return safeQuery('blogs (search)', emptyArray<Blog>(), async () => {
    if (q) {
      return blogsDAL.search(q)
    }
    return blogsDAL.paginated(page ?? 1, 6)
  })
})

// ---------------------------------------------------------------------------
// Slugs + single-doc lookups
// ---------------------------------------------------------------------------

export const getAllProjectSlugs = cache((): Promise<string[]> => {
  return safeQuery('project slugs', [], async () => {
    const result = await projectsDAL.findAll({
      select: { slug: true },
      limit: 0,
    })
    if (!result.success) return []
    return result.data
      ?.map((doc: any) => doc.slug)
      .filter((slug): slug is string => Boolean(slug)) ?? []
  })
})

export const getProjectBySlug = cache((slug: string): Promise<Project | null> => {
  return safeQuery(`project by slug "${slug}"`, null, async () => {
    const { isEnabled: isDraftMode } = await draftMode()
    const result = await projectsDAL.findBySlug(slug)
    if (!result.success) return null
    return result.data
  })
})

export const getAllBlogsSlugs = cache((): Promise<string[]> => {
  return safeQuery('blog slugs', [], async () => {
    const result = await blogsDAL.findAll({
      select: { slug: true },
      limit: 0,
    })
    if (!result.success) return []
    return result.data
      ?.map((doc: any) => doc.slug)
      .filter((slug): slug is string => Boolean(slug)) ?? []
  })
})

export const getBlogBySlug = cache((slug: string): Promise<Blog | null> => {
  return safeQuery(`blog by slug "${slug}"`, null, async () => {
    const { isEnabled: isDraftMode } = await draftMode()
    const result = await blogsDAL.findBySlug(slug)
    if (!result.success) return null
    return result.data
  })
})

// ---------------------------------------------------------------------------
// Globals
// ---------------------------------------------------------------------------

export const getHero = cache((): Promise<Hero | null> => {
  return safeQuery('hero global', null, () => globalsDAL.getHero())
})

export const getSiteSettings = cache((): Promise<SiteSetting | null> => {
  return safeQuery('site-settings global', null, () => globalsDAL.getSiteSettings())
})

export const getAboutMe = cache((): Promise<any | null> => {
  return safeQuery('about-me global', null, () => globalsDAL.getAboutMe())
})

export const getContact = cache((): Promise<any | null> => {
  return safeQuery('contact global', null, () => globalsDAL.getContact())
})
