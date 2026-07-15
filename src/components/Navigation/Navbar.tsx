import Link from 'next/link'
import { globals } from '@/lib/dal'
import NavLinks from './NavLinks'

export default async function Navbar() {
  const result = await globals.getSiteSettings()
  const settings = result.data

  return (
    <header className="navbar">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-[var(--color-text)]">
          {settings?.siteName || 'Portfolio'}
        </Link>

        <nav>
          <NavLinks links={settings?.navLinks || []} />
        </nav>
      </div>
    </header>
  )
}
