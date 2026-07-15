import { getPayloadClient, type PayloadInstance } from '../payload'

export interface ServiceResult<T> {
  success: boolean
  data?: T
  error?: string
}

export interface FindOptions {
  limit?: number
  page?: number
  sort?: string | string[]
  depth?: number
  where?: Record<string, any>
  select?: Record<string, boolean>
}

export class BaseDAL {
  protected collectionSlug: string

  constructor(collectionSlug: string) {
    this.collectionSlug = collectionSlug
  }

  protected async getPayload(): Promise<PayloadInstance> {
    return getPayloadClient()
  }

  async find(options: FindOptions = {}): Promise<ServiceResult<any[]>> {
    try {
      const payload = await this.getPayload()
      const result = await payload.find({
        collection: this.collectionSlug as any,
        limit: options.limit ?? 10,
        page: options.page ?? 1,
        sort: options.sort ?? '-createdAt',
        depth: options.depth ?? 1,
        where: options.where,
        select: options.select as any,
      })

      return { success: true, data: result.docs }
    } catch (error) {
      return {
        success: false,
        error: `Failed to fetch ${this.collectionSlug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }

  async findByID(id: string, depth: number = 1): Promise<ServiceResult<any>> {
    try {
      const payload = await this.getPayload()
      const doc = await payload.findByID({
        collection: this.collectionSlug as any,
        id,
        depth,
      })

      return { success: true, data: doc }
    } catch (error) {
      return {
        success: false,
        error: `Failed to fetch ${this.collectionSlug} by ID: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }

  async findFirst(where: Record<string, any>, depth: number = 1): Promise<ServiceResult<any>> {
    try {
      const payload = await this.getPayload()
      const result = await payload.find({
        collection: this.collectionSlug as any,
        where,
        limit: 1,
        depth,
      })

      if (result.docs.length === 0) {
        return { success: true, data: null }
      }

      return { success: true, data: result.docs[0] }
    } catch (error) {
      return {
        success: false,
        error: `Failed to find ${this.collectionSlug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }

  async count(where?: Record<string, any>): Promise<ServiceResult<number>> {
    try {
      const payload = await this.getPayload()
      const result = await payload.count({
        collection: this.collectionSlug as any,
        where,
      })

      return { success: true, data: result.totalDocs }
    } catch (error) {
      return {
        success: false,
        error: `Failed to count ${this.collectionSlug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }

  async create(data: Record<string, any>): Promise<ServiceResult<any>> {
    try {
      const payload = await this.getPayload()
      const doc = await payload.create({
        collection: this.collectionSlug as any,
        data,
      })

      return { success: true, data: doc }
    } catch (error) {
      return {
        success: false,
        error: `Failed to create ${this.collectionSlug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }

  async update(id: string, data: Record<string, any>): Promise<ServiceResult<any>> {
    try {
      const payload = await this.getPayload()
      const doc = await payload.update({
        collection: this.collectionSlug as any,
        id,
        data,
      })

      return { success: true, data: doc }
    } catch (error) {
      return {
        success: false,
        error: `Failed to update ${this.collectionSlug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }

  async delete(id: string): Promise<ServiceResult<any>> {
    try {
      const payload = await this.getPayload()
      const doc = await payload.delete({
        collection: this.collectionSlug as any,
        id,
      })

      return { success: true, data: doc }
    } catch (error) {
      return {
        success: false,
        error: `Failed to delete ${this.collectionSlug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }
}
