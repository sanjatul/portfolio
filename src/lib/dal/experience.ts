import { BaseDAL, type FindOptions, type ServiceResult } from './base'

export interface Experience {
  id: string
  company: string
  position: string
  employmentType: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance'
  location?: string
  isCurrent: boolean
  startDate: string
  endDate?: string
  companyLogo?: {
    id: string
    url: string
    alt: string
  }
  summary?: string
  companyWebsite?: string
  displayOrder: number
  createdAt: string
  updatedAt: string
  _status?: 'draft' | 'published'
}

export class ExperienceDAL extends BaseDAL {
  constructor() {
    super('experience')
  }

  async findAll(options: FindOptions = {}): Promise<ServiceResult<Experience[]>> {
    return this.find({
      limit: options.limit ?? 100,
      sort: options.sort ?? 'displayOrder',
      depth: options.depth ?? 1,
      select: options.select,
      where: options.where,
    })
  }

  async findCurrent(): Promise<ServiceResult<Experience[]>> {
    return this.findAll({
      where: { isCurrent: { equals: true } },
    })
  }

  async findByCompany(company: string): Promise<ServiceResult<Experience[]>> {
    return this.findAll({
      where: { company: { contains: company } },
    })
  }

  async findTimeline(): Promise<ServiceResult<Experience[]>> {
    return this.findAll({
      sort: '-startDate',
    })
  }
}

export const experience = new ExperienceDAL()
