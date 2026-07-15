import { BaseDAL, type FindOptions, type ServiceResult } from './base'

export type PublicationType =
  | 'blog'
  | 'article'
  | 'paper'
  | 'tutorial'
  | 'case-study'
  | 'video'
  | 'podcast'
  | 'talk'
  | 'other'

export interface Publication {
  id: string
  title: string
  slug: string
  type: PublicationType
  publicationName?: string
  excerpt: string
  content?: any
  thumbnail?: {
    id: string
    url: string
    alt: string
  }
  links?: {
    originalUrl?: string
    pdfUrl?: string
  }
  publicationDate: string
  readingTime?: string
  tags?: Array<{ tag: string }>
  displayOrder: number
  featured: boolean
  createdAt: string
  updatedAt: string
  _status?: 'draft' | 'published'
}

export class PublicationsDAL extends BaseDAL {
  constructor() {
    super('publications')
  }

  async findAll(options: FindOptions = {}): Promise<ServiceResult<Publication[]>> {
    return this.find({
      limit: options.limit ?? 100,
      sort: options.sort ?? '-publicationDate',
      depth: options.depth ?? 1,
      select: options.select,
      where: options.where,
    })
  }

  async findBySlug(slug: string): Promise<ServiceResult<Publication | null>> {
    return this.findFirst({ slug: { equals: slug } })
  }

  async findByType(type: PublicationType): Promise<ServiceResult<Publication[]>> {
    return this.findAll({
      where: { type: { equals: type } },
    })
  }

  async findFeatured(): Promise<ServiceResult<Publication[]>> {
    return this.findAll({
      where: { featured: { equals: true } },
      sort: '-publicationDate',
    })
  }

  async findByTag(tag: string): Promise<ServiceResult<Publication[]>> {
    return this.findAll({
      where: {
        'tags.tag': { equals: tag },
      },
    })
  }

  async findRecent(count: number = 5): Promise<ServiceResult<Publication[]>> {
    return this.findAll({
      limit: count,
      sort: '-publicationDate',
    })
  }

  async search(query: string): Promise<ServiceResult<Publication[]>> {
    return this.findAll({
      where: {
        or: [
          { title: { contains: query } },
          { excerpt: { contains: query } },
        ],
      },
    })
  }
}

export const publications = new PublicationsDAL()
