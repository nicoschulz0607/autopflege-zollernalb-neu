import { ChevronDown } from 'lucide-react'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[var(--color-dark)] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Desktop image */}
        <Image
          src="/hero-bg.png"
          alt="Exklusive Fahrzeugaufbereitung - Detailansicht eines glänzenden Autos"
          fill
          priority
          className="object-cover object-center hidden sm:block"
          quality={90}
        />
        {/* Mobile image */}
        <Image
          src="/hero-bg-mobile.png"
          alt="Exklusive Fahrzeugaufbereitung - Detailansicht eines glänzenden Autos"
          fill
          priority
          className="object-cover object-center block sm:hidden"
          quality={90}
        />
        {/* Dark Elegant Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-dark)] via-[var(--color-dark)]/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)] via-transparent to-transparent opacity-50"
          aria-hidden="true"
        />
      </div>

      {/* Gold accent line top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--primary-blue)] to-transparent z-10"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-28 sm:py-32 sm:pt-40">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-10 bg-[var(--primary-blue)]" aria-hidden="true" />
            <span className="text-[var(--primary-blue)] text-sm font-medium tracking-widest uppercase">
              Zollernalbkreis · Seit 2024
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] mb-6 tracking-tight uppercase">
            WASH & <br />
            <span className="text-[var(--primary-blue-light)]">DETAILING</span>
          </h1>

          {/* Subline */}
          <p className="text-lg md:text-xl text-[var(--color-text-muted)] max-w-xl mb-10 leading-relaxed drop-shadow-sm">
            Professionelle Fahrzeugaufbereitung mit Liebe zum Detail — für Privatfahrzeuge
            im Raum Balingen, Albstadt und Hechingen.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#buchen"
              className="inline-flex items-center justify-center px-8 py-4 bg-[var(--primary-blue)] text-[#0A0A0A] font-semibold rounded-lg hover:bg-[var(--primary-blue-light)] transition-all duration-300 transform hover:-translate-y-1 touch-action-manipulation shadow-lg shadow-[var(--primary-blue)]/20 shadow-[var(--primary-blue)]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              Jetzt Termin buchen
            </a>
            <a
              href="#leistungen"
              className="inline-flex items-center justify-center px-8 py-4 border border-[var(--color-border)] text-white backdrop-blur-sm bg-[var(--color-dark-surface)]/40 font-medium rounded-lg hover:border-[var(--primary-blue)] hover:text-[var(--primary-blue-light)] hover:bg-[var(--primary-blue)]/5 transition-all duration-300 transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-blue)]"
            >
              Leistungen ansehen
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#leistungen"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-[var(--primary-blue)] transition-colors duration-150 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-blue)] rounded"
        aria-label="Nach unten scrollen"
      >
        <ChevronDown size={28} className="animate-bounce" />
      </a>

      {/* Bottom gold line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--primary-blue)]/40 to-transparent z-10"
      />
    </section>
  )
}
