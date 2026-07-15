'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

type NavLink = {
  label: string
  href: string
  openInNewTab?: boolean | null
  id?: string | null
}

export default function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <ul className="hidden items-center gap-6 md:flex">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              target={link.openInNewTab ? '_blank' : undefined}
              rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
              className={`text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${
                pathname === link.href
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-text-secondary)]'
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-ghost btn-icon md:hidden"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <div className="absolute left-0 top-16 w-full border-b border-[var(--color-border)] bg-[var(--color-bg)] md:hidden">
          <ul className="container flex flex-col py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target={link.openInNewTab ? '_blank' : undefined}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${
                    pathname === link.href
                      ? 'text-[var(--color-primary)]'
                      : 'text-[var(--color-text-secondary)]'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
