'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Clock, MapPin, ArrowRight } from 'lucide-react'
import { CONTACT, OPENING_HOURS } from '@/lib/constants'
import { FadeIn } from '@/components/shared/FadeIn'

export function OpeningHours() {
  const today = new Date().toLocaleDateString('de-DE', { weekday: 'long' })
  const addressString = `${CONTACT.address.street}, ${CONTACT.address.zip} ${CONTACT.address.city}`

  return (
    <section className="py-24 md:py-36 bg-[var(--color-dark)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[var(--primary-blue)]/5 blur-[120px] -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Opening Hours & Location integrated */}
          <FadeIn direction="left" className="lg:col-span-7 h-full">
            <div className="bg-[var(--color-dark-surface)] p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl h-full flex flex-col">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--primary-blue)]/10 flex items-center justify-center text-[var(--primary-blue)] border border-[var(--primary-blue)]/20">
                    <Clock size={24} />
                  </div>
                  <div>
                    <span className="text-[var(--primary-blue)] text-[10px] font-bold tracking-[0.2em] uppercase">
                      Verfügbarkeit
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-light text-white mt-1">
                      Öffnungszeiten
                    </h2>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <MapPin size={18} className="text-[var(--primary-blue)] mt-0.5" />
                  <div>
                    <p className="text-white text-sm font-medium">{CONTACT.address.street}</p>
                    <p className="text-white/40 text-xs">{CONTACT.address.zip} {CONTACT.address.city}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 flex-grow">
                {(() => {
                  const sortedHours = [...OPENING_HOURS].sort((a, b) => {
                    if (a.day === today) return -1
                    if (b.day === today) return 1
                    return 0
                  })
                  return (
                    <AnimatePresence mode="popLayout">
                      {sortedHours.map((item) => {
                        const isToday = item.day === today
                        return (
                          <motion.div
                            layout
                            key={item.day}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              layout: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
                              opacity: { duration: 0.4 }
                            }}
                            className={`flex justify-between items-center py-4 px-6 rounded-2xl transition-all duration-500 ${isToday
                                ? 'bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-blue-light)] text-[var(--color-dark)] scale-[1.02] shadow-[0_0_30px_rgba(0,174,239,0.25)] z-10 relative'
                                : 'bg-[var(--color-dark)] border border-[var(--color-border)] hover:border-[var(--primary-blue)]/30 opacity-70 hover:opacity-100'
                              }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`font-semibold ${isToday ? 'text-inherit font-bold' : 'text-white/90'}`}>
                                {item.day}
                              </span>
                              {isToday && (
                                <span className="text-[9px] px-2.5 py-1 rounded-full bg-black/15 font-bold uppercase tracking-wider">
                                  Heute
                                </span>
                              )}
                            </div>
                            <span className={`font-mono text-sm ${isToday ? 'text-inherit font-bold' : 'text-[var(--color-text-subtle)]'}`}>
                              {item.hours}
                            </span>
                          </motion.div>
                        )
                      })}
                    </AnimatePresence>
                  )
                })()}
              </div>

              <p className="mt-10 text-[10px] text-[var(--color-text-subtle)] text-center leading-relaxed">
                * Termine außerhalb der Öffnungszeiten sind nach individueller Absprache jederzeit möglich.
              </p>
            </div>
          </FadeIn>

          {/* Right: Map */}
          <FadeIn delay={0.2} className="lg:col-span-5 h-full">
            <div className="h-full flex flex-col">
              {/* Map container */}
              <div className="group relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-black shadow-2xl flex-grow min-h-[400px]">
                {/* The Map itself */}
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(addressString)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2) opacity(0.8)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Standort"
                  className="transition-all duration-1000 group-hover:filter-none group-hover:opacity-100 group-hover:scale-105"
                />

                {/* Simplified Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressString)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-[var(--color-dark-surface)]/90 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-2xl hover:bg-[var(--primary-blue)] hover:text-[var(--color-dark)] group/btn transition-all duration-300"
                  >
                    <span className="text-xs font-bold tracking-widest uppercase">Route planen</span>
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
