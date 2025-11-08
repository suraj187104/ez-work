import { useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#our-story', label: 'Our Story' },
  { href: '#highlight-reel', label: 'Highlights' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
  <header className="sticky top-0 z-40 border-b border-peach-200 bg-peach-50/80 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-peach-200 text-brand-brown transition hover:bg-peach-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
          <a href="#top" className="flex items-center gap-1 text-xl font-semibold tracking-wide text-brand-brown">
            <span className="text-2xl font-bold text-brand-orange">V</span>
            Films
          </a>
        </div>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-brown/80 transition hover:text-brand-orange"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full bg-brand-orange px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-brand-orange/90 md:inline-flex"
        >
          Get in Touch
        </a>
      </nav>

      {isOpen && (
        <div className="md:hidden">
          <div className="space-y-2 border-t border-peach-200 bg-peach-50 px-4 pb-6 pt-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-base font-medium text-brand-brown transition hover:bg-peach-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex w-full justify-center rounded-full bg-brand-orange px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-brand-orange/90"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
