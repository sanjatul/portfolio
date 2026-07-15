import { BaseDAL, type FindOptions, type ServiceResult } from './base'

export interface Skill {
  id: string
  name: string
  level: number
  icon?: {
    id: string
    url: string
    alt: string
  }
  createdAt: string
  updatedAt: string
  _status?: 'draft' | 'published'
}

export class SkillsDAL extends BaseDAL {
  constructor() {
    super('skills')
  }

  async findAll(options: FindOptions = {}): Promise<ServiceResult<Skill[]>> {
    return this.find({
      limit: options.limit ?? 100,
      sort: options.sort ?? 'name',
      depth: options.depth ?? 1,
      select: options.select,
      where: options.where,
    })
  }

  async findByLevel(level: number): Promise<ServiceResult<Skill[]>> {
    return this.findAll({
      where: { level: { equals: level } },
    })
  }

  async findByName(name: string): Promise<ServiceResult<Skill | null>> {
    return this.findFirst({ name: { equals: name } })
  }

  async findExpertSkills(): Promise<ServiceResult<Skill[]>> {
    return this.findAll({
      where: { level: { greater_than_equal: 4 } },
      sort: '-level',
    })
  }
}

export const skills = new SkillsDAL()
