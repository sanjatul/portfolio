import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Skills } from './collections/Skills'
import { Experience } from './collections/Experience'
import { Testimonials } from './collections/Testimonials'
import { Projects } from './collections/Projects'
import { Blogs } from './collections/Blogs'
import { BlogTags } from './collections/BlogTags'
import { Certifications } from './collections/Certifications'
import { Publications } from './collections/Publications'
import { Hero } from './globals/Hero'
import { SiteSettings } from './globals/SiteSettings'
import { AboutMe } from './globals/AboutMe'
import { Contact } from './globals/Contact'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Skills,
    Experience,
    Testimonials,
    Projects,
    Blogs,
    BlogTags,
    Certifications,
    Publications,
  ],
  globals: [Hero, SiteSettings, AboutMe, Contact],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN!,
    }),
  ],
})
