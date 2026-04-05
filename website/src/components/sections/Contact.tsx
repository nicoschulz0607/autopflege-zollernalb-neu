'use client'

import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, ArrowRight } from 'lucide-react'
import { CONTACT, OPENING_HOURS } from '@/lib/constants'

const EASE = [0.21, 0.47, 0.32, 0.98] as const

export function Contact() {
  const today = new Date().toLocaleDateString('de-DE', { weekday: 'long' })
  const addressString = `${CONTACT.address.street}, ${CONTACT.address.zip} ${CONTACT.address.city}`

  return (
    <section id="kontakt" className="relative overflow-hidden" style={{ background: 'var(--color-dark)' }}>
      {/* Top hairline */}
      <div className="hidden sm:block absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      {/* Ambient glow */}
      <div
        className="hidden sm:block absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,126,198,0.05) 0%, transparent 70%)' }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-28 lg:pt-40 pb-14 md:pb-20 lg:pb-28">

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-10" style={{ background: 'linear-gradient(to right, rgba(0,126,198,0.7), transparent)' }} />
            <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: 'var(--primary-blue)' }}>
              Kontakt
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] mb-4" style={{ color: 'rgba(255,255,255,0.92)' }}>
            Bereit für den
            <span className="block font-semibold italic" style={{ color: 'var(--primary-blue)' }}>
              perfekten Glanz?
            </span>
          </h2>

          <p className="text-base md:text-lg leading-relaxed mb-8 max-w-xl text-[var(--color-text-muted)]">
            Schreiben Sie uns direkt an — wir melden uns schnell zurück.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${CONTACT.whatsapp}?text=Hallo,%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20Fahrzeugaufbereitung.`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pill group inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-300"
              style={{ background: 'var(--color-dark-surface)', border: '1px solid var(--color-border)' }}
            >
              <MessageCircle size={18} className="cta-icon text-[var(--color-text-muted)] group-hover:text-[var(--color-dark)]" />
              <span className="cta-text text-sm font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-dark)]">WhatsApp</span>
              <ArrowRight size={13} className="cta-arrow opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 group-hover:text-[var(--color-dark)]" />
            </a>

            <a
              href={`tel:${CONTACT.phone}`}
              className="cta-pill group inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-300"
              style={{ background: 'var(--color-dark-surface)', border: '1px solid var(--color-border)' }}
            >
              <Phone size={18} className="cta-icon text-[var(--color-text-muted)] group-hover:text-[var(--color-dark)]" />
              <span className="cta-text text-sm font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-dark)]">Anrufen</span>
              <ArrowRight size={13} className="cta-arrow opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 group-hover:text-[var(--color-dark)]" />
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="cta-pill group inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-300"
              style={{ background: 'var(--color-dark-surface)', border: '1px solid var(--color-border)' }}
            >
              <Mail size={18} className="cta-icon text-[var(--color-text-muted)] group-hover:text-[var(--color-dark)]" />
              <span className="cta-text text-sm font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-dark)]">E-Mail schreiben</span>
              <ArrowRight size={13} className="cta-arrow opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 group-hover:text-[var(--color-dark)]" />
            </a>
          </div>
        </motion.div>

        {/* ── MAP + SIDEBAR ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6 lg:gap-8 items-stretch">

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative rounded-[2rem] overflow-hidden"
            style={{ minHeight: 'clamp(260px, 50vw, 420px)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(addressString)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                border: 0,
                filter: 'grayscale(1) invert(0.88) contrast(1.2) opacity(0.65)',
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Standort"
            />
            {/* Address overlay */}
            <div className="absolute bottom-5 left-5">
              <div
                className="px-5 py-4 rounded-2xl"
                style={{ background: 'rgba(11,15,19,0.9)', backdropFilter: 'blur(12px)', border: '1px solid var(--color-border)' }}
              >
                <p className="font-semibold text-sm mb-0.5 text-white/90">
                  {CONTACT.address.street}
                </p>
                <p className="text-xs mb-3 text-[var(--color-text-subtle)]">
                  {CONTACT.address.zip} {CONTACT.address.city}, Deutschland
                </p>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressString)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
                  style={{ color: 'var(--primary-blue)' }}
                >
                  Route berechnen
                  <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Sidebar: opening hours */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="p-6 md:p-8 rounded-[2rem] flex flex-col"
            style={{ background: 'var(--color-dark-surface)', border: '1px solid var(--color-border)' }}
          >
            <p className="text-xs font-bold tracking-widest uppercase mb-5 text-[var(--color-text-subtle)]">Öffnungszeiten</p>
            <div className="space-y-2 flex-1">
              {OPENING_HOURS.map((item) => {
                const isToday = item.day === today
                return (
                  <div
                    key={item.day}
                    className="flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all duration-300"
                    style={isToday
                      ? { background: 'var(--primary-blue)', color: 'var(--color-dark)' }
                      : { background: 'var(--color-dark)', border: '1px solid var(--color-border)' }
                    }
                  >
                    <span className="text-xs font-medium" style={isToday ? {} : { color: 'var(--color-text-muted)' }}>
                      {item.day}
                      {isToday && (
                        <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded-full bg-black/15 font-bold uppercase tracking-wider">
                          Heute
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-xs font-semibold" style={isToday ? {} : { color: 'var(--color-text-subtle)' }}>
                      {item.hours}
                    </span>
                  </div>
                )
              })}
            </div>
            <p className="mt-5 text-[11px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.18)' }}>
              * Termine außerhalb nach Absprache möglich.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="hidden sm:block absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      <style jsx>{`
        .cta-pill:hover {
          background: var(--primary-blue) !important;
          border-color: var(--primary-blue) !important;
        }
        .cta-pill:hover .cta-icon {
          color: var(--color-dark) !important;
        }
        .cta-pill:hover .cta-text {
          color: var(--color-dark) !important;
        }
        .cta-pill:hover .cta-arrow {
          color: var(--color-dark) !important;
        }
      `}</style>
    </section>
  )
}
