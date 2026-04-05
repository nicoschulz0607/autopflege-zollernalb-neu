'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_NAME } from '@/lib/constants'
import Image from 'next/image'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 border-b ${
        scrolled
          ? 'bg-[var(--color-bg)]/95 backdrop-blur-md border-[var(--color-border-dark)]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-28">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-blue)] rounded"
          >
            <Image 
              src="/logo-white.png" 
              alt="Autopflege Zollernalb Logo" 
              width={300} 
              height={80} 
              className="h-20 md:h-28 w-auto object-contain"
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--primary-blue-light)] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-blue)] rounded"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#buchen"
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-[var(--primary-blue)] text-[#0A0A0A] text-sm font-semibold rounded-lg hover:bg-[var(--primary-blue-light)] transition-colors duration-150 touch-action-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            Termin buchen
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-blue)] rounded"
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu — Fullscreen Overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-[var(--color-bg)] flex flex-col px-6 pt-24 pb-12">
          <nav className="flex flex-col gap-2 flex-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-[var(--color-text-muted)] text-2xl font-light py-4 border-b border-[var(--color-border)] flex items-center hover:text-[var(--primary-blue-light)] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#buchen"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center px-5 py-4 bg-[var(--primary-blue)] text-[#0A0A0A] text-base font-semibold rounded-lg hover:bg-[var(--primary-blue-light)] transition-colors duration-150"
          >
            Termin buchen
          </a>
        </div>
      )}
    </nav>
  )
}
