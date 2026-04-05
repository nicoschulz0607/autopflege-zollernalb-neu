'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/constants'

const EASE = [0.21, 0.47, 0.32, 0.98] as const

const featured = TESTIMONIALS[0]
const rest = TESTIMONIALS.slice(1)

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-[var(--primary-blue)] text-[var(--primary-blue)]" />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="bewertungen" className="relative overflow-hidden py-16 md:py-28 lg:py-40" style={{ background: 'var(--color-dark)' }}>
      {/* Top hairline */}
      <div className="hidden sm:block absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      {/* Ambient glow */}
      <div
        className="hidden sm:block absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,126,198,0.05) 0%, transparent 70%)' }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
              Kundenbewertungen
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-white/90">
            Was unsere Kunden
            <span className="block font-semibold italic text-[var(--primary-blue)]">sagen.</span>
          </h2>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 lg:gap-8">

          {/* Featured review */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative p-8 md:p-12 rounded-[2rem] flex flex-col justify-between transition-all duration-300"
            style={{ 
              background: 'var(--color-dark-surface)', 
              border: '1px solid var(--color-border)',
              boxShadow: '0 20px 40px -15px rgba(0,0,0,0.4)'
            }}
          >
            {/* Decorative quote mark */}
            <div
              className="absolute top-4 right-8 font-[family-name:var(--font-display)] leading-none select-none pointer-events-none"
              style={{ fontSize: '10rem', color: 'var(--primary-blue)', opacity: 0.12, lineHeight: 1 }}
              aria-hidden
            >
              „
            </div>

            <div className="relative z-10">
              <Stars count={featured.rating} />
              <blockquote
                className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-light leading-relaxed mt-6 mb-8 text-white/90"
              >
                „{featured.text}"
              </blockquote>
            </div>

            <div className="relative z-10 flex items-center gap-4 pt-6 border-t border-[var(--color-border)]">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                style={{ background: 'rgba(0,126,198,0.15)', color: 'var(--primary-blue)', border: '1px solid rgba(0,126,198,0.3)' }}
              >
                {featured.name[0]}
              </div>
              <div>
                <p className="font-semibold text-sm text-white/90">{featured.name}</p>
                <p className="text-xs text-[var(--color-text-subtle)]">{featured.location}</p>
              </div>
            </div>
          </motion.div>

          {/* Secondary reviews */}
          <div className="flex flex-col gap-4">
            {rest.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.15, ease: EASE }}
                className="p-5 md:p-6 rounded-2xl flex flex-col gap-3 transition-all duration-300"
                style={{ 
                  background: 'var(--color-dark-surface)', 
                  border: '1px solid var(--color-border)',
                  boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)'
                }}
              >
                <Stars count={t.rating} />
                <p className="text-sm leading-relaxed line-clamp-3 text-[var(--color-text-muted)]">
                  „{t.text}"
                </p>
                <div className="flex items-center gap-2 pt-1 border-t border-[var(--color-border)]">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                    style={{ background: 'rgba(0,126,198,0.12)', color: 'var(--primary-blue)' }}
                  >
                    {t.name[0]}
                  </div>
                  <span className="text-xs font-medium text-[var(--color-text-subtle)]">
                    {t.name} · {t.location}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Overall rating badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
          className="flex items-center justify-center gap-3 mt-12"
        >
          <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.4))' }} />
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={13} className="fill-[var(--primary-blue)] text-[var(--primary-blue)]" />
            ))}
          </div>
          <span className="text-sm text-[var(--color-text-subtle)]">
            4,9 von 5 · Basierend auf 80+ Google-Bewertungen
          </span>
          <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(0,126,198,0.4))' }} />
        </motion.div>
      </div>

      {/* Bottom hairline */}
      <div className="hidden sm:block absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />
    </section>
  )
}
