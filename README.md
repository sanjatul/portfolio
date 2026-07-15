# Portfolio CMS

A modern portfolio website built with Payload CMS and Next.js, designed to showcase your professional journey, projects, blogs, and certifications.

## Quick Start

### Prerequisites

- Node.js 18+ or pnpm
- MongoDB (local or Atlas)
- Vercel Blob Storage (optional, for media)

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and configure your environment variables
3. Install dependencies: `pnpm install`
4. Start the dev server: `pnpm dev`
5. Open `http://localhost:3000` to access the admin panel

## Project Structure

```
portfolio/
├── src/
│   ├── collections/          # Content collections
│   │   ├── Users.ts          # Admin users (auth enabled)
│   │   ├── Media.ts          # File uploads (images, documents)
│   │   ├── Skills.ts         # Technical skills with proficiency levels
│   │   ├── Experience.ts     # Work experience timeline
│   │   ├── Projects.ts       # Portfolio projects
│   │   ├── Blogs.ts          # Blog posts
│   │   ├── BlogTags.ts       # Blog post tags
│   │   ├── Testimonials.ts   # Client/colleague testimonials
│   │   ├── Certifications.ts # Professional certifications
│   │   └── Publications.ts   # Articles, papers, talks
│   ├── globals/              # Global settings (singleton)
│   │   ├── Hero.ts           # Homepage hero section
│   │   ├── SiteSettings.ts   # Site-wide settings (SEO, nav, footer)
│   │   ├── AboutMe.ts        # About me section content
│   │   └── Contact.ts        # Contact information and form settings
│   ├── lib/                  # Shared utilities and services
│   │   ├── payload.ts        # Payload client instance (cached)
│   │   └── dal/              # Data Access Layer
│   │       ├── index.ts      # DAL exports
│   │       ├── base.ts       # Base DAL with CRUD operations
│   │       ├── skills.ts     # Skills service
│   │       ├── experience.ts # Experience service
│   │       ├── projects.ts   # Projects service
│   │       ├── blogs.ts      # Blogs service
│   │       ├── testimonials.ts # Testimonials service
│   │       ├── certifications.ts # Certifications service
│   │       ├── publications.ts # Publications service
│   │       └── globals.ts    # Global settings service
│   └── payload.config.ts     # Payload CMS configuration
└── README.md
```

## Pages

### Home (`/`)
The main landing page displaying an overview of all sections:
- Hero section with name, designation, and CTA buttons
- About Me section with bio and highlights
- Skills showcase with proficiency levels
- Experience timeline
- Featured projects
- Testimonials carousel
- Certifications and publications highlights
- Contact form

### Blogs (`/Blogs`)
A paginated list of all published blog posts with:
- Featured image
- Title and excerpt
- Tags
- Reading time

### Blog Detail (`/Blog/[Slug]`)
Individual blog post page with:
- Full content with rich text formatting
- Featured image
- Tags and metadata
- Related posts

### Projects (`/Projects`)
A filtered gallery of all projects with:
- Thumbnail images
- Short descriptions
- Technology stack tags
- Featured/filter options

### Project Detail (`/Projects/[Slug]`)
Individual project page with:
- Full description
- Image gallery
- Technology stack
- Live demo and GitHub links

## Collections

### Users
Admin users with authentication enabled. Used for accessing the CMS admin panel.

### Media
File upload collection for images, documents, and other assets. Supports Vercel Blob Storage.

### Skills
Technical skills with proficiency ratings (0-5 scale).
- **Fields:** name, level (0-5), icon
- **Use case:** Display skill bars or badges on the homepage

### Experience
Work history and professional experience.
- **Fields:** company, position, employment type, location, dates, company logo, summary
- **Use case:** Timeline display on the homepage

### Projects
Portfolio projects showcasing your work.
- **Fields:** title, slug, thumbnail, gallery, description, technologies (linked to Skills), GitHub/live URLs
- **Features:** Drafts, live preview, autosave
- **Use case:** Projects listing and detail pages

### Blogs
Blog posts and articles.
- **Fields:** title, slug, image, tags (linked to BlogTags), description, full content
- **Features:** Drafts, live preview, autosave
- **Use case:** Blog listing and detail pages

### BlogTags
Tags for categorizing blog posts.
- **Fields:** title, slug
- **Use case:** Filter and organize blog content

### Testimonials
Client or colleague testimonials and reviews.
- **Fields:** name, designation, company, photo, rating (1-5), message
- **Use case:** Social proof section on homepage

### Certifications
Professional certifications and credentials.
- **Fields:** name, slug, issuer, credential ID/URL, issue/expiration dates, badge, description
- **Features:** Featured flag, display order
- **Use case:** Certifications section and detail pages

### Publications
Published articles, papers, tutorials, and talks.
- **Fields:** title, slug, type (blog/article/paper/tutorial/etc.), publication platform, excerpt, content, thumbnail, links, tags, reading time
- **Features:** Featured flag, display order, multiple publication types
- **Use case:** Publications section and detail pages

## Globals

### Hero
Homepage hero section content.
- **Fields:** greeting, name, designation, description, profile image, CTA buttons, resume upload
- **Use case:** Landing page hero banner

### SiteSettings
Site-wide configuration and settings.
- **Fields:** site name, logo, SEO defaults, navigation links, social links, footer text
- **Use case:** Header, footer, and meta tags across the site

### AboutMe
About section content for the homepage.
- **Fields:** headline, description (rich text), short bio, profile image, personal info, highlights
- **Use case:** About Me section on homepage

### Contact
Contact information and form configuration.
- **Fields:** headline, description, email, phone, location, social links, form settings
- **Use case:** Contact section and contact form

## Data Access Layer (DAL)

The DAL provides a fast, fault-tolerant way to fetch data using Payload's Local API (bypasses HTTP). All services are located in `src/lib/dal/`.

### Why Use DAL?

- **Fast** - Direct database access without HTTP overhead
- **Type Safe** - Full TypeScript support with typed responses
- **Fault Tolerant** - Consistent error handling with `ServiceResult<T>` wrapper
- **Queryable** - Flexible query options for filtering, sorting, pagination

### Import Patterns

```typescript
// Import individual services
import { skills, projects, blogs, globals } from '@/lib/dal'

// Import types
import type { Skill, Project, Blog, Hero } from '@/lib/dal'

// Import base DAL for custom services
import { BaseDAL, type ServiceResult } from '@/lib/dal'
```

### ServiceResult Pattern

All DAL methods return `ServiceResult<T>` for consistent error handling:

```typescript
import { skills } from '@/lib/dal'

const result = await skills.findAll()

if (result.success) {
  console.log(result.data) // Skill[]
} else {
  console.error(result.error) // Error message
}
```

### Basic Usage

#### Collections

```typescript
import { skills, experience, projects, blogs, testimonials, certifications, publications } from '@/lib/dal'

// Skills
const allSkills = await skills.findAll()
const expertSkills = await skills.findExpertSkills()
const reactSkill = await skills.findByName('React')

// Experience
const workHistory = await experience.findTimeline()
const currentJob = await experience.findCurrent()

// Projects
const allProjects = await projects.findAll()
const featuredProjects = await projects.findFeatured()
const projectBySlug = await projects.findBySlug('my-project')
const reactProjects = await projects.findByTechnology('React')
const searchResults = await projects.search('portfolio')

// Blogs
const allBlogs = await blogs.findAll()
const recentBlogs = await blogs.findRecent(5)
const blogBySlug = await blogs.findBySlug('my-blog-post')
const featuredBlogs = await blogs.findFeatured()
const taggedBlogs = await blogs.findByTag('react')

// Testimonials
const allTestimonials = await testimonials.findAll()
const topRated = await testimonials.findTopRated(5)
const companyTestimonials = await testimonials.findByCompany('Google')

// Certifications
const allCerts = await certifications.findAll()
const activeCerts = await certifications.findActive()
const featuredCerts = await certifications.findFeatured()
const certBySlug = await certifications.findBySlug('aws-solutions-architect')

// Publications
const allPubs = await publications.findAll()
const articles = await publications.findByType('article')
const featuredPubs = await publications.findFeatured()
const pubBySlug = await publications.findBySlug('my-article')
const taggedPubs = await publications.findByTag('javascript')
```

#### Globals

```typescript
import { globals } from '@/lib/dal'

const hero = await globals.getHero()
const siteSettings = await globals.getSiteSettings()
const aboutMe = await globals.getAboutMe()
const contact = await globals.getContact()

// Fetch all globals in parallel
const allGlobals = await globals.getAllGlobals()
```

### Query Options

All `findAll()` methods accept `FindOptions`:

```typescript
import { projects } from '@/lib/dal'

// Pagination
const page1 = await projects.paginated(1, 9) // Page 1, 9 items per page

// Custom sorting
const sorted = await projects.findAll({
  sort: '-createdAt', // Newest first
  limit: 20,
})

// Filtering with Where clauses
import type { Where } from 'payload'

const where: Where = {
  featured: { equals: true },
  _status: { equals: 'published' },
}

const filtered = await projects.findAll({ where })

// Field selection
const light = await projects.findAll({
  select: {
    title: true,
    slug: true,
    shortDescription: true,
  },
})

// Deep population
const deep = await projects.findAll({
  depth: 3, // Populate relationships 3 levels deep
})
```

### Combining Filters

```typescript
import { blogs } from '@/lib/dal'

// Get featured blogs with specific fields
const featured = await blogs.findPublished({
  where: { featured: { equals: true } },
  select: {
    title: true,
    slug: true,
    image: true,
    shortDescription: true,
  },
  limit: 5,
})
```

### Fault-Tolerant Patterns

```typescript
import { projects } from '@/lib/dal'

// Always check success
const result = await projects.findBySlug('my-project')

if (!result.success) {
  // Handle error gracefully
  console.error(result.error)
  return notFound()
}

// result.data is now typed as Project | null
if (!result.data) {
  return notFound()
}

// Use the data
return <ProjectPage project={result.data} />
```

### Custom DAL Service

Extend `BaseDAL` to create custom services:

```typescript
import { BaseDAL, type ServiceResult } from '@/lib/dal'

export class CustomDAL extends BaseDAL {
  constructor() {
    super('your-collection-slug')
  }

  async findCustom() {
    return this.find({
      where: { status: { equals: 'active' } },
      sort: '-createdAt',
    })
  }

  async findByIdWithRelations(id: string) {
    return this.findByID(id, { depth: 3 })
  }
}

export const custom = new CustomDAL()
```

### Performance Tips

1. **Use `select`** - Only fetch fields you need
2. **Limit `depth`** - Set `depth: 0` if you only need IDs
3. **Cache globals** - Payload client is cached; globals are singletons
4. **Parallel requests** - Use `Promise.all()` for independent queries

```typescript
// Good: Parallel fetching
const [heroResult, projectsResult, blogsResult] = await Promise.all([
  globals.getHero(),
  projects.findFeatured(),
  blogs.findRecent(3),
])

// Bad: Sequential fetching (slower)
const hero = await globals.getHero()
const featuredProjects = await projects.findFeatured()
const recentBlogs = await blogs.findRecent(3)
```

## API Endpoints

### REST API
- `GET /api/skills` - List all skills
- `GET /api/skills/:id` - Get skill by ID
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get project by ID
- `GET /api/blogs` - List all blog posts
- `GET /api/blogs/:id` - Get blog post by ID
- `GET /api/experience` - List all experience
- `GET /api/testimonials` - List all testimonials
- `GET /api/certifications` - List all certifications
- `GET /api/publications` - List all publications
- `GET /api/globals/hero` - Get hero content
- `GET /api/globals/site-settings` - Get site settings
- `GET /api/globals/about-me` - Get about me content
- `GET /api/globals/contact` - Get contact information

### GraphQL
Access the GraphQL playground at `/api/graphql` to explore the schema and run queries.

## Environment Variables

```env
# Database
DATABASE_URL=mongodb://localhost:27017/portfolio

# Payload
PAYLOAD_SECRET=your-secret-key

# Vercel Blob Storage (optional)
BLOB_READ_WRITE_TOKEN=your-vercel-blob-token
```

## Features

- **Drafts & Publishing** - All collections support draft/publish workflow
- **Live Preview** - Projects and Blogs support live preview
- **Autosave** - Projects and Blogs autosave every second
- **Media Upload** - Vercel Blob Storage integration for file uploads
- **SEO** - Default SEO settings with per-page overrides
- **Responsive Design** - Mobile-first approach
- **Type Safety** - Full TypeScript support with auto-generated types

## Tech Stack

- **CMS:** Payload CMS 3.x
- **Framework:** Next.js 14+
- **Database:** MongoDB
- **Storage:** Vercel Blob Storage
- **Styling:** Tailwind CSS (recommended)
- **Language:** TypeScript

## Development

### Generate Types
After making changes to collections or globals, regenerate types:
```bash
pnpm generate:types
```

### Adding New DAL Methods

To add custom methods to any DAL service, extend the base class:

```typescript
// src/lib/dal/my-service.ts
import { BaseDAL, type ServiceResult } from './base'

export class MyServiceDAL extends BaseDAL {
  constructor() {
    super('my-collection')
  }

  async findSpecial(): Promise<ServiceResult<MyType[]>> {
    return this.find({
      where: { status: { equals: 'special' } },
      sort: '-createdAt',
    })
  }
}

export const myService = new MyServiceDAL()
```

Then export from `src/lib/dal/index.ts`.

### Build for Production
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

## Deployment

### Vercel
1. Push to GitHub repository
2. Connect to Vercel
3. Configure environment variables
4. Deploy

### Docker
Use the provided `docker-compose.yml` for containerized deployment:
```bash
docker-compose up -d
```

## Resources

- [Payload CMS Docs](https://payloadcms.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Payload Discord](https://discord.com/invite/payload)

## License

MIT
