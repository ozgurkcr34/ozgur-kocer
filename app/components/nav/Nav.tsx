'use client'

import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Work',    href: '#forge' },
  { label: 'Craft',   href: '#studio' },
  { label: 'About',   href: '#identity' },
  { label: 'Connect', href: '#connection' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'nav-scrolled' : ''
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 lg:px-20 py-6 flex items-center justify-between">
        {/* Monogram */}
        <a
          href="#intro"
          className="font-display font-black text-xl text-parchment hover:text-cobalt transition-colors duration-300 tracking-tight"
          aria-label="Back to top"
        >
          ÖK
        </a>

        {/* Navigation links */}
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-[11px] text-parchment-dim tracking-widest uppercase hover:text-cobalt transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
