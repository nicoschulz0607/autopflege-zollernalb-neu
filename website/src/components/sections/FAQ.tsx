'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FAQSchema } from '@/components/JsonLd'

const EASE = [0.21, 0.47, 0.32, 0.98] as const

const faqs = [
  {
    q: 'Was kostet eine Fahrzeugaufbereitung?',
    a: 'Unsere Preise beginnen bei 49 € für eine Außenwäsche Premium und gehen bis zu 349 € für eine Keramikversiegelung. Die Komplett-Aufbereitung beginnt ab 299 €. Alle Preise sind inkl. MwSt.',
  },
  {
    q: 'Wie lange dauert eine Aufbereitung?',
    a: 'Je nach Leistung dauert eine Aufbereitung zwischen 1 und 6 Stunden. Eine einfache Innenreinigung ca. 1–2 Stunden, eine Komplett-Aufbereitung mit Politur 4–6 Stunden.',
  },
  {
    q: 'Muss ich einen Termin vereinbaren?',
    a: 'Ja — wir empfehlen eine Terminbuchung über unseren Online-Kalender oder telefonisch. So können wir garantieren, dass ausreichend Zeit für Ihr Fahrzeug eingeplant ist.',
  },
  {
    q: 'Welche Fahrzeuge bereiten Sie auf?',
    a: 'Wir bereiten alle gängigen Pkw und Kleintransporter auf — vom Kleinwagen bis zur Limousine. Für Oldtimer und Fahrzeuge mit besonderem Lack sprechen Sie uns bitte vorab an.',
  },
  {
    q: 'Wie lange hält eine Keramikversiegelung?',
    a: 'Eine professionell aufgetragene Keramikversiegelung hält bei guter Pflege 2–3 Jahre. Sie schützt vor UV-Strahlung, Schmutz und Kratzer im Alltag.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="relative overflow-hidden py-16 md:py-28 lg:py-40" style={{ background: 'var(--color-dark)' }}>
      <FAQSchema />

      {/* Top hairline */}
      <div className="hidden sm:block absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header — left aligned */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-10" style={{ background: 'linear-gradient(to right, rgba(0,126,198,0.7), transparent)' }} />
            <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--primary-blue)' }}>
              FAQ
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-white/90">
            Häufige
            <span className="block font-semibold italic text-[var(--primary-blue)]">Fragen.</span>
          </h2>
        </motion.div>

        {/* FAQ items */}
        <div className="border-t border-[var(--color-border)]">
          {faqs.map((faq, i) => (
            <div
              key={i}
              onClick={() => setOpen(open === i ? null : i)}
              className="cursor-pointer border-b border-[var(--color-border)]"
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.2, ease: EASE }}
                className="grid grid-cols-[56px_1fr] md:grid-cols-[72px_1fr] gap-4 md:gap-6"
              >
                {/* Number */}
                <div
                  className="pt-6 md:pt-8 font-[family-name:var(--font-display)] text-xl md:text-2xl font-light leading-none"
                  style={{ color: 'var(--primary-blue)', opacity: 0.55 }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Question + Answer */}
                <div className="py-6 md:py-8">
                  <div className="w-full flex items-start justify-between gap-6">
                    <span
                      className="font-[family-name:var(--font-display)] text-lg md:text-xl font-medium leading-snug text-white/90"
                    >
                      {faq.q}
                    </span>
                    <span
                      className="shrink-0 mt-1 text-lg leading-none transition-transform duration-300 select-none"
                      style={{
                        color: 'rgba(0,126,198,0.7)',
                        transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                      }}
                    >
                      +
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p
                          className="text-base leading-relaxed max-w-2xl mt-4 pb-2 text-[var(--color-text-muted)]"
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="hidden sm:block absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />
    </section>
  )
}
