'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Sparkles, Droplets, Shield, Star, Car, Eye, ChevronRight, Check } from 'lucide-react'
import { SITE_NAME } from '@/lib/constants'

/* ─── Service data with images ─── */
const iconMap = { Sparkles, Droplets, Shield, Star, Car, Eye }

interface ServiceItem {
  icon: keyof typeof iconMap
  name: string
  description: string
  price: string
  image: string
  highlights: string[]
  featured?: boolean
}

const SERVICES: ServiceItem[] = [
  {
    icon: 'Car',
    name: 'Komplett-Aufbereitung',
    description: 'Das Rundum-Sorglos-Paket: Innen- und Außenreinigung, Politur und Versiegelung in einem — Ihr Fahrzeug wie neu.',
    price: 'ab 299 €',
    image: '/service-komplett.png',
    highlights: ['Innen & Außen', 'Politur & Versiegelung', 'Rundum-Sorglos'],
    featured: true,
  },
  {
    icon: 'Star',
    name: 'Keramikversiegelung',
    description: 'Langanhaltender Schutz durch professionelle Keramikbeschichtung. Abstoßungseffekt, UV-Schutz, bis zu 3 Jahre Haltbarkeit.',
    price: 'ab 349 €',
    image: '/service-keramik.png',
    highlights: ['Bis zu 3 Jahre Schutz', 'UV-Schutz', 'Lotus-Effekt'],
    featured: true,
  },
  {
    icon: 'Sparkles',
    name: 'Innenreinigung',
    description: 'Gründliche Reinigung des gesamten Fahrzeuginnenraums — Staubsaugen, Ausdampfen, Lederreinigung und Desinfizierung.',
    price: 'ab 89 €',
    image: '/service-innen.png',
    highlights: ['Staubsaugen & Ausdampfen', 'Lederpflege', 'Desinfektion'],
  },
  {
    icon: 'Droplets',
    name: 'Außenwäsche Premium',
    description: 'Handwäsche mit hochwertigem Shampoo, Felgenreinigung, Reifenpflege und Trocknung ohne Kratzer.',
    price: 'ab 49 €',
    image: '/service-aussen.png',
    highlights: ['Schonende Handwäsche', 'Felgenpflege', 'Kratzerfreie Trocknung'],
  },
  {
    icon: 'Shield',
    name: 'Politur & Lackpflege',
    description: 'Maschinenpolitur zum Entfernen von Kratzern, Schlieren und Oxidationen — für einen spiegelglatten Lack.',
    price: 'ab 199 €',
    image: '/service-politur.png',
    highlights: ['Maschinenpolitur', 'Kratzerentfernung', 'Hochglanzfinish'],
  },
  {
    icon: 'Eye',
    name: 'Scheibenversiegelung',
    description: 'Hydrophobe Beschichtung aller Scheiben für bessere Sicht bei Regen und einfaches Reinigen.',
    price: 'ab 59 €',
    image: '/service-scheiben.png',
    highlights: ['Hydrophob-Beschichtung', 'Bessere Sicht', 'Leichte Reinigung'],
  },
]

/* ─── Featured (large) card ─── */
function FeaturedCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = iconMap[service.icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative"
    >
      <div className="featured-card relative rounded-2xl overflow-hidden h-full min-h-[420px] md:min-h-[520px] lg:min-h-[460px]"
        style={{ border: '1px solid rgba(0,126,198,0.2)' }}
      >
        {/* Background image */}
        <Image
          src={service.image}
          alt={`${service.name} — ${SITE_NAME}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

        {/* "Beliebt" badge */}
        {service.name === 'Komplett-Aufbereitung' && (
          <div
            className="absolute top-5 right-5 z-10 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase"
            style={{
              background: 'linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light))',
              color: 'var(--color-dark)',
            }}
          >
            Beliebt
          </div>
        )}

        {/* Content — anchored to bottom */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
          {/* Icon + Name */}
          <div className="flex items-center gap-3 mb-3">
            <div
              className="featured-icon w-10 h-10 rounded-lg flex items-center justify-center shrink-0 backdrop-blur-sm"
              style={{
                background: 'rgba(0,126,198,0.15)',
                color: 'var(--primary-blue)',
                border: '1px solid rgba(0,126,198,0.2)',
              }}
            >
              <Icon size={18} strokeWidth={1.5} />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-semibold text-white min-w-0 break-words" style={{ hyphens: 'auto' }}>
              {service.name}
            </h3>
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed mb-5 max-w-md text-[var(--color-text-muted)]">
            {service.description}
          </p>

          {/* Highlights */}
          <div className="flex flex-wrap gap-2 mb-5">
            {service.highlights.map((h) => (
              <span
                key={h}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs backdrop-blur-sm"
                style={{
                  background: 'rgba(0,126,198,0.1)',
                  color: 'var(--color-text-muted)',
                  border: '1px solid rgba(0,126,198,0.15)',
                }}
              >
                <Check size={11} style={{ color: 'var(--primary-blue)' }} strokeWidth={3} />
                {h}
              </span>
            ))}
          </div>

          {/* Price + CTA */}
          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-display)] text-2xl font-bold" style={{ color: 'var(--primary-blue)' }}>
              {service.price}
            </span>
            <a
              href="#buchen"
              className="featured-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: 'linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light))',
                color: 'var(--color-dark)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
            >
              Jetzt buchen
              <ChevronRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Compact card ─── */
function CompactCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = iconMap[service.icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.07, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative"
    >
      <div
        className="compact-card relative rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300"
        style={{
          background: 'var(--color-dark-surface)',
          border: '1px solid var(--color-border)',
        }}
      >
        {/* Image strip at top */}
        <div className="relative h-36 md:h-40 overflow-hidden shrink-0">
          <Image
            src={service.image}
            alt={`${service.name} — ${SITE_NAME}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5 md:p-6 flex flex-col flex-1">
          {/* Icon + Name */}
          <div className="flex items-center gap-3 mb-3">
            <div
              className="compact-icon w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{
                background: 'rgba(0,126,198,0.1)',
                color: 'var(--primary-blue)',
              }}
            >
              <Icon size={17} strokeWidth={1.5} />
            </div>
            <h3
              className="font-[family-name:var(--font-display)] text-lg font-semibold text-white/90"
            >
              {service.name}
            </h3>
          </div>

          {/* Highlights as inline pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {service.highlights.map((h) => (
              <span
                key={h}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px]"
                style={{
                  background: 'rgba(0,126,198,0.07)',
                  color: 'var(--color-text-subtle)',
                  border: '1px solid rgba(0,126,198,0.08)',
                }}
              >
                <Check size={10} style={{ color: 'var(--primary-blue)' }} strokeWidth={3} />
                {h}
              </span>
            ))}
          </div>

          {/* Price + CTA */}
          <div className="mt-auto flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
            <span className="font-[family-name:var(--font-display)] text-xl font-bold" style={{ color: 'var(--primary-blue)' }}>
              {service.price}
            </span>
            <a
              href="#buchen"
              className="compact-cta inline-flex items-center gap-1.5 text-sm font-medium rounded-lg px-4 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                color: 'var(--color-text-subtle)',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--color-border)',
              }}
            >
              Buchen
              <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Main section ─── */
export function Services() {
  const featured = SERVICES.filter((s) => s.featured)
  const compact = SERVICES.filter((s) => !s.featured)

  return (
    <section id="leistungen" className="relative py-14 md:py-24 lg:py-36 overflow-hidden">
      {/* Top hairline */}
      <div className="hidden sm:block absolute top-0 left-0 right-0 h-px z-10" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      {/* Dark background */}
      <div className="absolute inset-0 bg-[var(--color-dark)]" />

      {/* Ambient glow */}
      <div className="hidden sm:block absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[128px] opacity-10" style={{ background: 'var(--primary-blue)' }} />
      <div className="hidden sm:block absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-[128px] opacity-[0.06]" style={{ background: 'var(--primary-blue-light)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(to right, transparent, var(--primary-blue))' }} />
            <span className="text-xs font-medium tracking-[0.25em] uppercase" style={{ color: 'var(--primary-blue)' }}>
              Unsere Leistungen
            </span>
            <div className="h-px flex-1 max-w-16" style={{ background: 'linear-gradient(to left, transparent, var(--primary-blue))' }} />
          </div>

          <div className="max-w-2xl">
            <h2
              className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.1] mb-6 text-white"
            >
              Perfektion
              <span className="block" style={{ color: 'var(--primary-blue)' }}>bis ins Detail.</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-[var(--color-text-muted)]">
              Jeder Service wird mit höchster Sorgfalt und professionellen
              Produkten durchgeführt — für Ergebnisse, die begeistern.
            </p>
          </div>
        </motion.div>

        {/* ── Featured row — 2 large cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mb-4 md:mb-5">
          {featured.map((s, i) => (
            <FeaturedCard key={s.name} service={s} index={i} />
          ))}
        </div>

        {/* ── Compact row — 4 smaller cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {compact.map((s, i) => (
            <CompactCard key={s.name} service={s} index={i} />
          ))}
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="text-sm text-[var(--color-text-subtle)]">
            Alle Preise inklusive MwSt. · Individuelle Angebote auf Anfrage
          </p>
          <a
            href="#buchen"
            className="bottom-cta group inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              background: 'linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light))',
              color: 'var(--color-dark)',
            }}
          >
            Alle Leistungen entdecken
            <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>

      {/* Hover styles — pure CSS, zero layout shifts */}
      <style jsx>{`
        .featured-card {
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .group:hover .featured-card {
          border-color: rgba(0, 126, 198, 0.4) !important;
          box-shadow: 0 12px 48px rgba(0, 126, 198, 0.12);
        }
        .featured-cta {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .group:hover .featured-cta {
          transform: scale(1.03);
          box-shadow: 0 4px 20px rgba(0, 126, 198, 0.3);
        }
        .featured-icon {
          transition: background 0.3s ease;
        }
        .group:hover .featured-icon {
          background: rgba(0, 126, 198, 0.25) !important;
        }

        .compact-card {
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }
        .group:hover .compact-card {
          border-color: rgba(0, 126, 198, 0.25) !important;
          box-shadow: 0 8px 32px rgba(0, 126, 198, 0.08);
          transform: translateY(-2px);
        }
        .compact-icon {
          transition: background 0.3s ease, color 0.3s ease;
        }
        .group:hover .compact-icon {
          background: linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light)) !important;
          color: var(--color-dark) !important;
        }
        .compact-cta {
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .group:hover .compact-cta {
          color: var(--color-dark) !important;
          background: linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light)) !important;
          border-color: transparent !important;
        }

        .bottom-cta {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .bottom-cta:hover {
          transform: scale(1.03);
          box-shadow: 0 8px 30px rgba(0, 126, 198, 0.3);
        }
      `}</style>
    </section>
  )
}
