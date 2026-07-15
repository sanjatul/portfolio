import { BaseDAL, type FindOptions, type ServiceResult } from './base'

export interface Project {
  id: string
  title: string
  slug: string
  featured: boolean
  displayOrder: number
  thumbnail: {
    id: string
    url: string
    alt: string
  }
  gallery?: Array<{
    id: string
    url: string
    alt: string
  }>
  shortDescription: string
  fullDescription?: any
  technologies: Array<{
    id: string
    name: string
    level: number
  }>
  githubUrl?: string
  liveUrl?: string
  demoVideo?: string
  createdAt: string
  updatedAt: string
  _status?: 'draft' | 'published'
}

export class ProjectsDAL extends BaseDAL {
  constructor() {
    super('projects')
  }

  async findAll(options: FindOptions = {}): Promise<ServiceResult<Project[]>> {
    return this.find({
      limit: options.limit ?? 50,
      sort: options.sort ?? 'displayOrder',
      depth: options.depth ?? 2,
      select: options.select,
      where: options.where,
    })
  }

  async findPublished(options: FindOptions = {}): Promise<ServiceResult<Project[]>> {
    return this.findAll({
      ...options,
      where: {
        ...options.where,
        _status: { equals: 'published' },
      },
    })
  }

  async findBySlug(slug: string): Promise<ServiceResult<Project | null>> {
    return this.findFirst({ slug: { equals: slug } })
  }

  async findFeatured(): Promise<ServiceResult<Project[]>> {
    return this.findPublished({
      where: { featured: { equals: true } },
      sort: 'displayOrder',
    })
  }

  async findByTechnology(technologyName: string): Promise<ServiceResult<Project[]>> {
    return this.findPublished({
      where: {
        'technologies.name': { equals: technologyName },
      },
    })
  }

  async paginated(page: number = 1, limit: number = 9): Promise<ServiceResult<Project[]>> {
    return this.find({
      page,
      limit,
      sort: 'displayOrder',
      depth: 2,
    })
  }

  async search(query: string): Promise<ServiceResult<Project[]>> {
    return this.findPublished({
      where: {
        or: [
          { title: { contains: query } },
          { shortDescription: { contains: query } },
        ],
      },
    })
  }
}

export const projects = new ProjectsDAL()
