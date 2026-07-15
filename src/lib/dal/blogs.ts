import { BaseDAL, type FindOptions, type ServiceResult } from './base'

export interface Blog {
  id: string
  title: string
  slug: string
  featured: boolean
  displayOrder: number
  image?: {
    id: string
    url: string
    alt: string
  }
  relatedTags: Array<{
    id: string
    title: string
    slug: string
  }>
  shortDescription: string
  fullDescription?: any
  createdAt: string
  updatedAt: string
  _status?: 'draft' | 'published'
}

export class BlogsDAL extends BaseDAL {
  constructor() {
    super('blogs')
  }

  async findAll(options: FindOptions = {}): Promise<ServiceResult<Blog[]>> {
    return this.find({
      limit: options.limit ?? 50,
      sort: options.sort ?? '-createdAt',
      depth: options.depth ?? 2,
      select: options.select,
      where: options.where,
    })
  }

  async findPublished(options: FindOptions = {}): Promise<ServiceResult<Blog[]>> {
    return this.findAll({
      ...options,
      where: {
        ...options.where,
        _status: { equals: 'published' },
      },
    })
  }

  async findBySlug(slug: string): Promise<ServiceResult<Blog | null>> {
    return this.findFirst({ slug: { equals: slug } })
  }

  async findFeatured(): Promise<ServiceResult<Blog[]>> {
    return this.findPublished({
      where: { featured: { equals: true } },
      sort: '-createdAt',
    })
  }

  async findByTag(tagSlug: string): Promise<ServiceResult<Blog[]>> {
    return this.findPublished({
      where: {
        'relatedTags.slug': { equals: tagSlug },
      },
    })
  }

  async paginated(page: number = 1, limit: number = 9): Promise<ServiceResult<Blog[]>> {
    return this.find({
      page,
      limit,
      sort: '-createdAt',
      depth: 2,
    })
  }

  async search(query: string): Promise<ServiceResult<Blog[]>> {
    return this.findPublished({
      where: {
        or: [
          { title: { contains: query } },
          { shortDescription: { contains: query } },
        ],
      },
    })
  }

  async findRecent(count: number = 5): Promise<ServiceResult<Blog[]>> {
    return this.findPublished({
      limit: count,
      sort: '-createdAt',
    })
  }
}

export const blogs = new BlogsDAL()
