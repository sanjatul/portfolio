# Portfolio CMS — Claude Code Guide

## Project Overview

A modern portfolio website built with **Payload CMS 3.x** and **Next.js**. Uses MongoDB for data, Vercel Blob Storage for media, and Tailwind CSS v4 for styling.

**Tech Stack:**
- CMS: Payload CMS 3.x (MongoDB adapter)
- Framework: Next.js 14+ (App Router)
- Styling: Tailwind CSS v4 (CSS-first config)
- Language: TypeScript
- Storage: Vercel Blob Storage

---

## File Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── (frontend)/          # Portfolio frontend
│   │   │   ├── layout.tsx       # Root layout (imports styles.css, fonts)
│   │   │   ├── page.tsx         # Homepage
│   │   │   ├── styles.css       # ← STYLE GUIDE lives here
│   │   │   ├── blogs/           # /Blogs route
│   │   │   └── projects/        # /Projects route
│   │   └── (payload)/           # CMS admin panel
│   │       ├── layout.tsx       # Payload admin layout
│   │       └── custom.scss      # Admin panel styles (DO NOT MODIFY)
│   ├── collections/             # CMS collections (10 total)
│   │   ├── Users.ts             # Admin auth
│   │   ├── Media.ts             # File uploads
│   │   ├── Skills.ts            # Technical skills
│   │   ├── Experience.ts        # Work history
│   │   ├── Projects.ts          # Portfolio projects
│   │   ├── Blogs.ts             # Blog posts
│   │   ├── BlogTags.ts          # Blog categories
│   │   ├── Testimonials.ts      # Client reviews
│   │   ├── Certifications.ts    # Credentials
│   │   └── Publications.ts      # Articles, papers
│   ├── globals/                 # Singleton settings (4 total)
│   │   ├── Hero.ts              # Homepage hero
│   │   ├── SiteSettings.ts      # Site-wide config
│   │   ├── AboutMe.ts           # About section
│   │   └── Contact.ts           # Contact info
│   ├── components/              # React components
│   │   ├── Navigation/          # Navbar, NavLinks
│   │   ├── Hero/                # HeroSection
│   │   ├── Projects/            # ProjectCard, ProjectList
│   │   ├── Blogs/               # BlogCard, BlogList
│   │   ├── Skills/              # SkillCard, SkillList
│   │   ├── Experiences/         # ExperienceCard, ExperienceList
│   │   ├── Testimonials/        # TestimonialCard, TestimonialList
│   │   └── common/              # Pagination, SearchBar, etc.
│   ├── lib/                     # Utilities
│   │   ├── payload.ts           # Cached Payload client
│   │   ├── queries.ts           # Legacy queries (uses DAL)
│   │   ├── helper.ts            # Helper functions
│   │   └── dal/                 # Data Access Layer
│   │       ├── index.ts         # DAL exports
│   │       ├── base.ts          # Base DAL class
│   │       ├── skills.ts        # Skills service
│   │       ├── experience.ts    # Experience service
│   │       ├── projects.ts      # Projects service
│   │       ├── blogs.ts         # Blogs service
│   │       ├── testimonials.ts  # Testimonials service
│   │       ├── certifications.ts # Certifications service
│   │       ├── publications.ts  # Publications service
│   │       └── globals.ts       # Globals service
│   └── payload.config.ts        # Payload configuration
├── CLAUDE.md                    # This file
└── README.md                    # Project documentation
```

---

## Style Guide Reference

**Location:** `src/app/(frontend)/styles.css`

### Color Tokens (Dark Mode Default)

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | `#0a0a0a` | Page background |
| `--color-surface` | `#111111` | Card backgrounds |
| `--color-surface-elevated` | `#1a1a1a` | Elevated elements |
| `--color-border` | `#1f1f1f` | Subtle borders |
| `--color-border-strong` | `#333333` | Emphasized borders |
| `--color-text` | `#f5f5f5` | Primary text |
| `--color-text-secondary` | `#a0a0a0` | Secondary text |
| `--color-text-muted` | `#737373` | Muted text |
| `--color-primary` | `#6b8cba` | Muted blue |
| `--color-primary-hover` | `#8ba8d0` | Blue hover |
| `--color-accent` | `#7eadd4` | Sky blue accent |

### Light Mode

Toggle with `data-theme="light"` on `<html>`:
```html
<html data-theme="light">
```

Or use system preference (auto-detects `prefers-color-scheme`).

### Component Classes

| Class | Description |
|-------|-------------|
| `.container` | Centered max-width container |
| `.section` | Page section with padding |
| `.card` | Base card with border |
| `.card-featured` | Featured card with blue border/glow |
| `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost` | Button variants |
| `.badge`, `.badge-primary`, `.badge-accent` | Tag/pill badges |
| `.input`, `.textarea` | Form inputs |
| `.link` | Link with animated underline |
| `.text-gradient` | Blue-to-sky gradient text |
| `.glow`, `.glow-sm`, `.glow-lg` | Blue glow effects |
| `.divider` | Horizontal rule |

### Animations

| Class | Effect |
|-------|--------|
| `.animate-fadeIn` | Fade in |
| `.animate-fadeInUp` | Fade in from below |
| `.animate-slideInLeft` | Slide in from left |
| `.animate-pulse-glow` | Pulsing blue glow |

---

## Data Access Layer (DAL)

**Location:** `src/lib/dal/`

### Usage

```typescript
import { skills, projects, blogs, globals } from '@/lib/dal'

// Fetch all
const result = await skills.findAll()

// With filters
const featured = await projects.findFeatured()

// By slug
const blog = await blogs.findBySlug('my-post')

// Globals
const hero = await globals.getHero()
```

### ServiceResult Pattern

All methods return `{ success: boolean, data?: T, error?: string }`:

```typescript
const result = await skills.findAll()
if (result.success) {
  console.log(result.data) // Skill[]
} else {
  console.error(result.error)
}
```

### Available Services

| Service | Methods |
|---------|---------|
| `skills` | `findAll`, `findByLevel`, `findByName`, `findExpertSkills` |
| `experience` | `findAll`, `findCurrent`, `findByCompany`, `findTimeline` |
| `projects` | `findAll`, `findPublished`, `findBySlug`, `findFeatured`, `findByTechnology`, `paginated`, `search` |
| `blogs` | `findAll`, `findPublished`, `findBySlug`, `findFeatured`, `findByTag`, `paginated`, `search`, `findRecent` |
| `testimonials` | `findAll`, `findFeatured`, `findByCompany`, `findTopRated` |
| `certifications` | `findAll`, `findBySlug`, `findFeatured`, `findActive`, `findByIssuer` |
| `publications` | `findAll`, `findBySlug`, `findByType`, `findFeatured`, `findByTag`, `findRecent`, `search` |
| `globals` | `getHero`, `getSiteSettings`, `getAboutMe`, `getContact`, `getAllGlobals` |

---

## Collections & Globals

### Collections (10)

| Collection | Slug | Purpose |
|------------|------|---------|
| Users | `users` | Admin authentication |
| Media | `media` | File uploads (Vercel Blob) |
| Skills | `skills` | Technical skills (name, level 0-5, icon) |
| Experience | `experience` | Work history (company, position, dates) |
| Projects | `projects` | Portfolio items (title, slug, description, tech) |
| Blogs | `blogs` | Blog posts (title, slug, content, tags) |
| BlogTags | `blogTags` | Blog categories |
| Testimonials | `testimonials` | Client reviews (name, rating, message) |
| Certifications | `certifications` | Credentials (issuer, dates, badge) |
| Publications | `publications` | Articles/papers (type, content, links) |

### Globals (4)

| Global | Slug | Purpose |
|--------|------|---------|
| Hero | `hero` | Homepage hero section |
| SiteSettings | `site-settings` | Site name, SEO, nav, social links |
| AboutMe | `about-me` | Bio, highlights, personal info |
| Contact | `contact` | Contact info, form settings |

---

## Development Rules

### DO

1. **Use the DAL** for all data fetching (fast, type-safe, fault-tolerant)
2. **Use CSS variables** from the style guide (never hardcode colors)
3. **Use component classes** (`.card`, `.btn-primary`, `.badge`, etc.)
4. **Check `result.success`** before using DAL data
5. **Run `pnpm generate:types`** after changing collections/globals
6. **Use `depth` parameter** to control relationship population

### DON'T

1. **Don't modify** `src/app/(payload)/custom.scss` (admin panel styles)
2. **Don't hardcode** colors like `text-white` or `bg-black` — use CSS variables
3. **Don't use** `any` type in components — use generated types from `payload-types.ts`
4. **Don't fetch** directly with `payload.find()` — use DAL services instead
5. **Don't add** comments unless specifically requested
6. **Don't commit** without checking `git status` and `git diff`

### Component Patterns

```typescript
// Component structure
import type { Skill } from '@/payload-types'

interface SkillCardProps {
  skill: Skill
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <div className="card card-interactive">
      <h3 className="card-title">{skill.name}</h3>
      <p className="card-description">Level {skill.level}</p>
    </div>
  )
}
```

### Page Patterns

```typescript
// Server component with DAL
import { skills } from '@/lib/dal'

export default async function SkillsPage() {
  const result = await skills.findAll()
  
  if (!result.success) {
    return <div>Error loading skills</div>
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">Skills</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {result.data.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

## Payload CMS References

- SKILL.md: `.claude/skills/payload/SKILL.md`
- Reference docs: `.claude/skills/payload/reference/`
- Official docs: https://payloadcms.com/docs
- Payload config: `src/payload.config.ts`
