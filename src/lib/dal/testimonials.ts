import { BaseDAL, type FindOptions, type ServiceResult } from './base'

export interface Testimonial {
  id: string
  name: string
  designation: string
  company?: string
  rating: number
  displayOrder: number
  photo?: {
    id: string
    url: string
    alt: string
  }
  message: string
  createdAt: string
  updatedAt: string
  _status?: 'draft' | 'published'
}

export class TestimonialsDAL extends BaseDAL {
  constructor() {
    super('testimonials')
  }

  async findAll(options: FindOptions = {}): Promise<ServiceResult<Testimonial[]>> {
    return this.find({
      limit: options.limit ?? 100,
      sort: options.sort ?? 'displayOrder',
      depth: options.depth ?? 1,
      select: options.select,
      where: options.where,
    })
  }

  async findFeatured(): Promise<ServiceResult<Testimonial[]>> {
    return this.findAll({
      where: { rating: { greater_than_equal: 4 } },
      sort: '-rating',
    })
  }

  async findByCompany(company: string): Promise<ServiceResult<Testimonial[]>> {
    return this.findAll({
      where: { company: { contains: company } },
    })
  }

  async findTopRated(limit: number = 5): Promise<ServiceResult<Testimonial[]>> {
    return this.findAll({
      limit,
      sort: '-rating',
    })
  }
}

export const testimonials = new TestimonialsDAL()
