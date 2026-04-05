'use client'

import { FadeIn } from '@/components/shared/FadeIn'
import { BookingWidget } from './BookingWidget'

export function Booking() {
  return (
    <section id="buchen" className="py-12 md:py-20 lg:min-h-screen lg:flex lg:items-center bg-[var(--color-dark)] relative overflow-hidden">
      {/* Gold accent top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--primary-blue)]/40 to-transparent"
      />

      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-[var(--primary-blue)]" aria-hidden="true" />
              <span className="text-[var(--primary-blue)] text-sm font-medium tracking-widest uppercase">
                Online buchen
              </span>
              <div className="h-px w-8 bg-[var(--primary-blue)]" aria-hidden="true" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-light text-white mb-4">
              Wählen Sie Ihren Termin
            </h2>
            <p className="text-white/50 max-w-md mx-auto leading-relaxed">
              Buchen Sie bequem online — in wenigen Klicks zum Wunschtermin.
              Wir bestätigen per Telefon.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative z-10">
            <BookingWidget />
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-center text-sm text-white/30 mt-6">
            Kein passender Termin?{' '}
            <a
              href="tel:+4974330000000"
              className="text-[var(--primary-blue)] hover:text-[var(--primary-blue-light)] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-blue)] rounded"
            >
              Rufen Sie uns an
            </a>{' '}
            — wir finden gemeinsam eine Lösung.
          </p>
        </FadeIn>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--primary-blue)]/40 to-transparent"
      />
    </section>
  )
}
