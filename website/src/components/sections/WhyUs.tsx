'use client'

import { motion } from 'framer-motion'
import { MapPin, Wrench, Heart } from 'lucide-react'

const EASE = [0.21, 0.47, 0.32, 0.98] as const

const WHY_US = [
  {
    number: '01',
    icon: MapPin,
    title: 'Regional & zuverlässig',
    description:
      'Wir sind fest im Zollernalbkreis verwurzelt. Kurze Wege, persönlicher Kontakt — wir kennen die Bedürfnisse unserer Kunden.',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'Professionelle Ausrüstung',
    description:
      'Wir arbeiten ausschließlich mit professionellen Produkten und Maschinen — für Ergebnisse, die sich sehen lassen.',
  },
  {
    number: '03',
    icon: Heart,
    title: 'Mit Leidenschaft',
    description:
      'Autopflege ist für uns mehr als ein Job. Jedes Fahrzeug behandeln wir so, als wäre es unser eigenes.',
  },
]

export function WhyUs() {
  return (
    <section className="relative overflow-hidden py-16 md:py-28 lg:py-40" style={{ background: 'var(--color-dark)' }}>
      {/* Top hairline */}
      <div className="hidden sm:block absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      {/* Ambient glow */}
      <div
        className="hidden sm:block absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,126,198,0.06) 0%, transparent 70%)' }}
        aria-hidden
      />

      {/* Decorative watermark */}
      <div
        className="absolute bottom-0 right-0 font-[family-name:var(--font-display)] leading-none select-none pointer-events-none overflow-hidden"
        style={{
          fontSize: 'clamp(160px, 20vw, 280px)',
          color: 'var(--primary-blue)',
          opacity: 0.025,
          transform: 'translateX(15%) translateY(20%)',
        }}
        aria-hidden
      >
        QUALITÄT
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24 items-start">

          {/* Left: Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:sticky lg:top-32"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-10" style={{ background: 'linear-gradient(to right, rgba(0,126,198,0.7), transparent)' }} />
              <span
                className="text-xs font-bold tracking-[0.25em] uppercase"
                style={{ color: 'var(--primary-blue)' }}
              >
                Warum wir
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] mb-6 text-white/90">
              Mehr als nur
              <span className="block font-semibold italic text-[var(--primary-blue)]">
                sauber.
              </span>
            </h2>

            {/* Gold rule */}
            <div className="w-10 h-px mb-6" style={{ background: 'var(--primary-blue)' }} />

            {/* Subtext */}
            <p className="text-base md:text-lg leading-relaxed max-w-sm text-[var(--color-text-muted)]">
              Wir glauben, dass ein gepflegtes Fahrzeug mehr ist als Optik —
              es ist ein Ausdruck von Wertschätzung.
            </p>
          </motion.div>

          {/* Right: Numbered editorial list */}
          <div>
            {WHY_US.map((item, i) => {
              const Icon = item.icon
              return (
              <div key={item.number}>
                {/* Divider line — draws in from left */}
                <motion.div
                  className="h-px w-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: i * 0.15 + 0.1, ease: EASE }}
                  style={{
                    background: 'linear-gradient(to right, rgba(0,126,198,0.45), rgba(0,126,198,0.08))',
                    transformOrigin: 'left',
                  }}
                />

                {/* Row */}
                <div className="why-row grid grid-cols-[64px_1fr] md:grid-cols-[80px_1fr] lg:grid-cols-[100px_1fr] gap-5 md:gap-8 lg:gap-10 py-8 md:py-12 px-3 md:px-0 rounded-xl md:rounded-none">
                  {/* Number */}
                  <motion.div
                    className="flex flex-col items-center pt-1"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, delay: i * 0.15 + 0.25, ease: EASE }}
                  >
                    <span
                      className="why-number font-[family-name:var(--font-display)] font-light leading-none"
                      style={{ color: 'var(--primary-blue)', opacity: 0.4, fontSize: 'clamp(2.5rem, 5vw, 6rem)' }}
                    >
                      {item.number}
                    </span>
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, delay: i * 0.15 + 0.35, ease: EASE }}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      {/* Premium Icon Container */}
                      <div 
                        className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center backdrop-blur-sm"
                        style={{
                           background: 'linear-gradient(135deg, rgba(0,126,198,0.12) 0%, rgba(0,126,198,0.02) 100%)',
                           border: '1px solid rgba(0,126,198,0.2)',
                           boxShadow: 'inset 0 0 20px rgba(0,126,198,0.05), 0 8px 16px rgba(0,0,0,0.2)'
                        }}
                      >
                         <Icon className="w-5 h-5 md:w-6 md:h-6" style={{ color: 'var(--primary-blue)' }} strokeWidth={1.5} />
                      </div>
                      
                      <h3 className="font-[family-name:var(--font-display)] text-xl md:text-3xl font-semibold leading-tight text-white/90">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm md:text-base leading-relaxed max-w-md text-[var(--color-text-muted)]">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            )})}

            {/* Closing divider */}
            <motion.div
              className="h-px w-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
              style={{
                background: 'linear-gradient(to right, rgba(0,126,198,0.45), rgba(0,126,198,0.08))',
                transformOrigin: 'left',
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="hidden sm:block absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      <style jsx>{`
        .why-row {
          transition: background 0.3s ease;
          cursor: default;
        }
        .why-row:hover {
          background: rgba(0, 126, 198, 0.03);
        }
        .why-row:hover .why-number {
          opacity: 1 !important;
          color: var(--primary-blue-light) !important;
          transition: opacity 0.3s ease, color 0.3s ease;
        }
      `}</style>
    </section>
  )
}
