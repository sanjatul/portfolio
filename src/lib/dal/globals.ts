import { getPayloadClient, type PayloadInstance } from '../payload'
import type { ServiceResult } from './base'

export interface Hero {
  content: {
    greeting: string
    name: string
    designation: string
    description: string
  }
  profile: {
    profileImage?: {
      id: string
      url: string
      alt: string
    }
  }
  primaryButton: {
    text: string
    link: string
  }
  secondaryButton: {
    text: string
    resume?: {
      id: string
      url: string
      alt: string
    }
  }
}

export interface SiteSettings {
  siteName: string
  logo?: {
    id: string
    url: string
    alt: string
  }
  seo: {
    metaTitle?: string
    metaDescription?: string
    ogImage?: {
      id: string
      url: string
      alt: string
    }
    twitterHandle?: string
  }
  navLinks: Array<{
    label: string
    href: string
    openInNewTab: boolean
  }>
  socialLinks: {
    github?: string
    linkedin?: string
    twitter?: string
    email?: string
  }
  footerText: string
}

export interface AboutMe {
  headline: string
  description: any
  shortBio: string
  profileImage?: {
    id: string
    url: string
    alt: string
  }
  personalInfo: {
    location?: string
    experience?: string
    availability?: 'available' | 'open' | 'unavailable'
    email?: string
  }
  highlights: Array<{
    value: string
    label: string
    icon?: string
  }>
}

export interface Contact {
  headline: string
  description?: string
  contactInfo: {
    email: string
    phone?: string
    location?: string
    availability?: string
  }
  socialLinks: Array<{
    platform: string
    url: string
    icon?: string
  }>
  formSettings: {
    enabled: boolean
    submitButtonText: string
    successMessage: string
    webhookUrl?: string
  }
}

export class GlobalsDAL {
  private async getPayload(): Promise<PayloadInstance> {
    return getPayloadClient()
  }

  private async findGlobal(slug: string): Promise<ServiceResult<any>> {
    try {
      const payload = await this.getPayload()
      const doc = await payload.findGlobal({
        slug: slug as any,
        depth: 1,
      })

      return { success: true, data: doc }
    } catch (error) {
      return {
        success: false,
        error: `Failed to fetch global ${slug}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }

  async getHero(): Promise<ServiceResult<Hero>> {
    return this.findGlobal('hero')
  }

  async getSiteSettings(): Promise<ServiceResult<SiteSettings>> {
    return this.findGlobal('site-settings')
  }

  async getAboutMe(): Promise<ServiceResult<AboutMe>> {
    return this.findGlobal('about-me')
  }

  async getContact(): Promise<ServiceResult<Contact>> {
    return this.findGlobal('contact')
  }

  async getAllGlobals(): Promise<ServiceResult<{
    hero: Hero
    siteSettings: SiteSettings
    aboutMe: AboutMe
    contact: Contact
  }>> {
    try {
      const [heroResult, siteSettingsResult, aboutMeResult, contactResult] = await Promise.all([
        this.getHero(),
        this.getSiteSettings(),
        this.getAboutMe(),
        this.getContact(),
      ])

      if (!heroResult.success) return { success: false, error: heroResult.error }
      if (!siteSettingsResult.success) return { success: false, error: siteSettingsResult.error }
      if (!aboutMeResult.success) return { success: false, error: aboutMeResult.error }
      if (!contactResult.success) return { success: false, error: contactResult.error }

      return {
        success: true,
        data: {
          hero: heroResult.data!,
          siteSettings: siteSettingsResult.data!,
          aboutMe: aboutMeResult.data!,
          contact: contactResult.data!,
        },
      }
    } catch (error) {
      return {
        success: false,
        error: `Failed to fetch globals: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }
    }
  }
}

export const globals = new GlobalsDAL()
