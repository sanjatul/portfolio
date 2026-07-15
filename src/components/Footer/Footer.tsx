import Link from 'next/link'
import { globals } from '@/lib/dal'

export default async function Footer() {
  const result = await globals.getSiteSettings()
  const settings = result.data

  const year = new Date().getFullYear()
  const footerText = settings?.footerText?.replace('{year}', year.toString())

  return (
    <footer className="footer">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-center text-sm text-[var(--color-text-muted)] md:text-left">
          {footerText || `© ${year} All rights reserved.`}
        </p>

        <nav aria-label="Social links">
          <ul className="flex flex-wrap items-center justify-center gap-4">
            {settings?.socialLinks?.github && (
              <li>
                <Link
                  href={settings.socialLinks.github}
                  className="link text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </Link>
              </li>
            )}

            {settings?.socialLinks?.linkedin && (
              <li>
                <Link
                  href={settings.socialLinks.linkedin}
                  className="link text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </Link>
              </li>
            )}

            {settings?.socialLinks?.twitter && (
              <li>
                <Link
                  href={settings.socialLinks.twitter}
                  className="link text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  X
                </Link>
              </li>
            )}

            {settings?.socialLinks?.email && (
              <li>
                <Link
                  href={`mailto:${settings.socialLinks.email}`}
                  className="link text-sm"
                >
                  Email
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
