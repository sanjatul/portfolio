import { BaseDAL, type FindOptions, type ServiceResult } from './base'

export interface Certification {
  id: string
  name: string
  slug: string
  issuer: string
  credentialId?: string
  credentialUrl?: string
  issueDate: string
  expirationDate?: string
  doesNotExpire: boolean
  badge?: {
    id: string
    url: string
    alt: string
  }
  displayOrder: number
  featured: boolean
  description?: string
  createdAt: string
  updatedAt: string
  _status?: 'draft' | 'published'
}

export class CertificationsDAL extends BaseDAL {
  constructor() {
    super('certifications')
  }

  async findAll(options: FindOptions = {}): Promise<ServiceResult<Certification[]>> {
    return this.find({
      limit: options.limit ?? 100,
      sort: options.sort ?? 'displayOrder',
      depth: options.depth ?? 1,
      select: options.select,
      where: options.where,
    })
  }

  async findBySlug(slug: string): Promise<ServiceResult<Certification | null>> {
    return this.findFirst({ slug: { equals: slug } })
  }

  async findFeatured(): Promise<ServiceResult<Certification[]>> {
    return this.findAll({
      where: { featured: { equals: true } },
      sort: 'displayOrder',
    })
  }

  async findActive(): Promise<ServiceResult<Certification[]>> {
    const now = new Date().toISOString()
    return this.findAll({
      where: {
        or: [
          { doesNotExpire: { equals: true } },
          { expirationDate: { greater_than: now } },
          { expirationDate: { exists: false } },
        ],
      },
    })
  }

  async findByIssuer(issuer: string): Promise<ServiceResult<Certification[]>> {
    return this.findAll({
      where: { issuer: { contains: issuer } },
    })
  }
}

export const certifications = new CertificationsDAL()
