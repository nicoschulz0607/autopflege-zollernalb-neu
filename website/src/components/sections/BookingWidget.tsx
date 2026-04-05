'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Droplets,
  Shield,
  Star,
  Car,
  Eye,
  ChevronRight,
  ChevronLeft,
  Check,
  Clock,
  ArrowLeft,
  Calendar as CalendarIcon,
  User,
  Phone,
  Mail,
  Info
} from 'lucide-react'
import { useAvailability } from '@/hooks/useAvailability'
import { useBooking } from '@/hooks/useBooking'
import { SITE_NAME } from '@/lib/constants'

/* ─── Service data synced with Services.tsx & constants.ts ─── */
const iconMap = { Sparkles, Droplets, Shield, Star, Car, Eye }

const SERVICES = [
  {
    icon: 'Car',
    name: 'Komplett-Aufbereitung',
    desc: 'Das Rundum-Sorglos-Paket: Innen- und Außenreinigung, Politur und Versiegelung.',
    duration: 360,
    price: 299,
    category: 'Premium'
  },
  {
    icon: 'Star',
    name: 'Keramikversiegelung',
    desc: 'Langanhaltender Schutz durch professionelle Keramikbeschichtung. UV-Schutz, Lotus-Effekt.',
    duration: 480,
    price: 349,
    category: 'Schutz'
  },
  {
    icon: 'Sparkles',
    name: 'Innenreinigung',
    desc: 'Gründliche Reinigung: Staubsaugen, Ausdampfen, Lederpflege und Desinfektion.',
    duration: 120,
    price: 89,
    category: 'Interieur'
  },
  {
    icon: 'Droplets',
    name: 'Außenwäsche Premium',
    desc: 'Schonende Handwäsche, Felgenpflege und kratzerfreie Trocknung.',
    duration: 60,
    price: 49,
    category: 'Exterieur'
  },
  {
    icon: 'Shield',
    name: 'Politur & Lackpflege',
    desc: 'Maschinenpolitur zur Kratzerentfernung für einen spiegelglatten Lack.',
    duration: 240,
    price: 199,
    category: 'Lack'
  },
  {
    icon: 'Eye',
    name: 'Scheibenversiegelung',
    desc: 'Hydrophobe Beschichtung aller Scheiben für bessere Sicht bei Regen.',
    duration: 45,
    price: 59,
    category: 'Spezial'
  }
]

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
const DAY_NAMES_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']

interface Service {
  icon: string
  name: string
  desc: string
  duration: number
  price: number
  category: string
}

function formatDate(date: Date) {
  const dayName = DAY_NAMES_SHORT[date.getDay()]
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const y = date.getFullYear()
  return `${dayName}., ${d}.${m}.${y}`
}

function formatDateISO(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function durationLabel(minutes: number) {
  if (minutes < 60) return `${minutes} Min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}min` : `${h}h`
}

export function BookingWidget() {
  const [step, setStep] = useState(1)
  const [service, setService] = useState<Service | null>(null)
  const [date, setDate] = useState<Date | null>(null)
  const [timeSlot, setTimeSlot] = useState<{ start: string; end: string } | null>(null)
  const [calYear, setCalYear] = useState(new Date().getFullYear())
  const [calMonth, setCalMonth] = useState(new Date().getMonth())

  // Form fields
  const [fname, setFname] = useState('')
  const [lname, setLname] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [car, setCar] = useState('')
  const [carcolor, setCarcolor] = useState('')
  const [notes, setNotes] = useState('')

  const { loading, error: availError, fetchRange, isMonthLoaded, getFreeSlotsForDate } = useAvailability()
  const { submitBooking, submitting, submitted, error: bookError, reset } = useBooking()

  const freeSlots = useMemo(() => {
    if (!date || !service) return []
    return getFreeSlotsForDate(date, service.duration)
  }, [date, service, getFreeSlotsForDate])

  const today = new Date()
  const firstDay = new Date(calYear, calMonth, 1).getDay()
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate()
  const offset = firstDay === 0 ? 6 : firstDay - 1

  async function changeMonth(dir: number) {
    let m = calMonth + dir
    let y = calYear
    if (m > 11) { m = 0; y++ }
    if (m < 0) { m = 11; y-- }
    setCalMonth(m)
    setCalYear(y)

    // Lazy Loading falls Monat noch nicht geladen
    if (!isMonthLoaded(y, m)) {
      const s = new Date(y, m, 1)
      const e = new Date(y, m + 1, 0)
      await fetchRange(s, e)
    }
  }

  function handleSelectDate(d: Date) {
    setDate(d)
    setTimeSlot(null)
  }

  const handleProceedToStep2 = async () => {
    if (!service) return
    const start = new Date()
    start.setDate(start.getDate() + 1)

    const end = new Date()
    end.setMonth(end.getMonth() + 2)
    end.setMonth(end.getMonth() + 1, 0) // letzter Tag übernächster Monat

    if (!isMonthLoaded(start.getFullYear(), start.getMonth()) ||
      !isMonthLoaded(end.getFullYear(), end.getMonth())) {
      const ok = await fetchRange(start, end)
      if (!ok) return
    }
    setStep(2)
  }

  const handleSubmit = async () => {
    if (!service || !date || !timeSlot) return
    const success = await submitBooking({
      service: service.name,
      serviceDuration: durationLabel(service.duration),
      date: formatDateISO(date),
      dateFormatted: formatDate(date),
      timeStart: timeSlot.start,
      timeEnd: timeSlot.end,
      customerName: `${fname} ${lname}`,
      customerEmail: email,
      customerPhone: phone,
      message: `${car} (${carcolor}) ${notes}`.trim(),
    })
    if (success) setStep(4)
  }

  const resetBooking = () => {
    setStep(1); setService(null); setDate(null); setTimeSlot(null)
    setFname(''); setLname(''); setPhone(''); setEmail('')
    setCar(''); setCarcolor(''); setNotes('')
    reset()
  }

  const formValid = fname.trim() && lname.trim() && phone.trim() && car.trim()

  return (
    <div className="w-full mx-auto">
      <div
        className="relative overflow-hidden rounded-3xl border shadow-2xl"
        style={{
          background: 'var(--color-dark-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
        }}
      >
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[100px] opacity-10 pointer-events-none" style={{ background: 'var(--primary-blue)' }} />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-[100px] opacity-10 pointer-events-none" style={{ background: 'var(--primary-blue-light)' }} />

        {/* Header / Steps Indicator */}
        <div className="relative flex border-b border-[var(--color-border)] bg-[var(--primary-blue)]/[0.02] backdrop-blur-xl">
          {[
            { n: 1, label: 'Service', icon: Sparkles },
            { n: 2, label: 'Termin', icon: CalendarIcon },
            { n: 3, label: 'Daten', icon: User },
            { n: 4, label: 'Fertig', icon: Check },
          ].map(({ n, label, icon: StepIcon }) => (
            <div
              key={n}
              className="flex-1 flex flex-col items-center gap-2 py-3 md:py-4 transition-all border-r border-[var(--color-border)] last:border-r-0"
              style={{
                color: step === n ? 'var(--primary-blue)' : step > n ? 'rgba(139,197,229,0.6)' : 'rgba(139,197,229,0.2)',
                background: step === n ? 'rgba(0,126,198,0.03)' : 'transparent',
              }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                style={{
                  border: `1px solid ${step === n ? 'var(--primary-blue)' : step > n ? 'rgba(0,126,198,0.4)' : 'rgba(255,255,255,0.1)'}`,
                  background: step === n ? 'var(--primary-blue)' : step > n ? 'rgba(0,126,198,0.1)' : 'transparent',
                  color: step === n ? 'var(--color-dark)' : 'inherit',
                  boxShadow: step === n ? '0 0 15px rgba(0,126,198,0.3)' : 'none'
                }}
              >
                {step > n ? '✓' : n}
              </div>
              <span className="text-[10px] md:text-xs font-medium tracking-[0.1em] uppercase hidden sm:block">{label}</span>
            </div>
          ))}
        </div>

        <div className="relative p-6 md:p-8">

          <AnimatePresence mode="wait">
            {/* STEP 1: SERVICE SELECTION */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-5">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-light mb-1 text-white">
                    Wähle dein <span style={{ color: 'var(--primary-blue)' }}>Pflegepaket</span>
                  </h3>
                  <p className="text-[var(--color-text-muted)] text-sm">Alle Pakete inkl. regionaler Qualitätsgarantie.</p>
                </div>

                {/* Mobile: Dropdown */}
                <div className="sm:hidden mb-6">
                  <div className="relative">
                    <select
                      value={service?.name || ''}
                      onChange={e => setService(SERVICES.find(s => s.name === e.target.value) || null)}
                      className="w-full appearance-none pl-4 pr-10 py-4 rounded-xl text-sm border outline-none transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderColor: service ? 'var(--primary-blue)' : 'rgba(255,255,255,0.08)',
                        color: service ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)',
                      }}
                    >
                      <option value="" style={{ background: '#141414', color: 'rgba(255,255,255,0.5)' }}>Leistung auswählen …</option>
                      {SERVICES.map(s => (
                        <option key={s.name} value={s.name} style={{ background: '#141414', color: 'rgba(255,255,255,0.9)' }}>
                          {s.name} · ab {s.price} € ({durationLabel(s.duration)})
                        </option>
                      ))}
                    </select>
                    <ChevronRight size={16} className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none text-[var(--color-text-subtle)]" />
                  </div>
                  {service && (
                    <div className="mt-3 p-4 rounded-xl text-sm border" style={{ background: 'rgba(0,126,198,0.05)', borderColor: 'rgba(0,126,198,0.2)', color: 'rgba(255,255,255,0.5)' }}>
                      {service.desc}
                    </div>
                  )}
                </div>

                {/* Desktop: Card grid */}
                <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                  {SERVICES.map((s) => {
                    const Icon = iconMap[s.icon as keyof typeof iconMap]
                    const isSelected = service?.name === s.name
                    return (
                      <button
                        key={s.name}
                        onClick={() => setService(s)}
                        className="relative flex flex-col p-4 rounded-xl border text-left transition-all"
                        style={{
                          background: isSelected ? 'rgba(0,126,198,0.08)' : 'var(--color-dark-surface)',
                          borderColor: isSelected ? 'var(--primary-blue)' : 'var(--color-border)',
                        }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-[10px] uppercase tracking-widest opacity-35 font-bold">{s.category}</div>
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                            style={{
                              background: isSelected ? 'var(--primary-blue)' : 'rgba(0,126,198,0.1)',
                              color: isSelected ? 'var(--color-dark)' : 'var(--primary-blue)',
                            }}
                          >
                            <Icon size={16} strokeWidth={1.5} />
                          </div>
                        </div>
                        <div className="font-semibold text-xl mb-2 text-white/90 leading-tight">{s.name}</div>
                        <div className="text-base leading-relaxed text-[var(--color-text-muted)] mb-3 flex-1">{s.desc}</div>
                        <div className="flex items-center justify-between pt-2 border-t border-[var(--color-border)]">
                          <span className="text-xs text-[var(--color-text-muted)]">{durationLabel(s.duration)}</span>
                          <span className="text-sm font-bold" style={{ color: 'var(--primary-blue)' }}>ab {s.price} €</span>
                        </div>
                        {isSelected && (
                          <div className="absolute top-3 left-3 text-[var(--primary-blue)]">
                            <Check size={16} strokeWidth={3} />
                          </div>
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="flex justify-end pt-6 border-t border-white/5">
                  <button
                    onClick={handleProceedToStep2}
                    disabled={!service || loading}
                    className="group relative px-10 py-4 rounded-xl text-sm font-bold tracking-[0.15em] uppercase transition-all overflow-hidden"
                    style={{
                      background: service && !loading ? 'linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light))' : 'rgba(255,255,255,0.05)',
                      color: service && !loading ? 'var(--color-dark)' : 'rgba(255,255,255,0.2)',
                      cursor: service && !loading ? 'pointer' : 'not-allowed',
                    }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {loading ? (
                        <>Lade Termine... <div className="w-4 h-4 border-2 border-dark border-t-transparent animate-spin rounded-full" /></>
                      ) : (
                        <>Weiter zum Termin <ChevronRight size={18} className="translate-y-[1px]" /></>
                      )}
                    </span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: DATE & TIME */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="max-w-xl mb-10">
                  <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-light mb-4 leading-tight text-white">
                    Wähle deinen <span style={{ color: 'var(--primary-blue)' }}>Wunschtermin</span>
                  </h3>
                  <p className="text-[var(--color-text-muted)] text-sm md:text-base">
                    Verfügbar für: <span className="text-white font-medium">{service?.name}</span> ({durationLabel(service?.duration || 0)})
                  </p>
                </div>

                <div className="lg:grid lg:grid-cols-[1.3fr_1fr] lg:gap-8 lg:items-start">
                  <div>
                    {/* Calendar — shared between mobile and desktop */}
                    <div className="rounded-2xl border border-white/10 overflow-hidden bg-blue-950/10">
                  <div className="flex items-center justify-between p-4 bg-white/5 border-b border-white/5">
                    <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-[var(--primary-blue)]/5 rounded-full text-[var(--color-text-muted)] hover:text-[var(--primary-blue)] transition-all" title="Vorheriger Monat">
                      <ChevronLeft size={20} />
                    </button>
                    <span className="font-[family-name:var(--font-display)] text-base tracking-widest uppercase font-medium text-[var(--primary-blue)]">
                      {MONTHS[calMonth]} {calYear}
                    </span>
                    <button onClick={() => changeMonth(1)} className="p-2 hover:bg-[var(--primary-blue)]/5 rounded-full text-[var(--color-text-muted)] hover:text-[var(--primary-blue)] transition-all" title="Nächster Monat">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                  <div className="p-4 md:p-5">
                    <div className="grid grid-cols-7 mb-1">
                      {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(d => (
                        <div key={d} className="text-center text-[11px] py-2 font-medium" style={{ color: 'rgba(255,255,255,0.2)' }}>{d}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7">
                      {Array.from({ length: offset }).map((_, i) => <div key={`e-${i}`} className="aspect-square" />)}
                      {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => {
                        const dateObj = new Date(calYear, calMonth, d)
                        const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate())
                        const isSun = dateObj.getDay() === 0
                        const isSelected = date?.toDateString() === dateObj.toDateString()
                        const isToday = dateObj.toDateString() === today.toDateString()
                        const isLoaded = isMonthLoaded(dateObj.getFullYear(), dateObj.getMonth())
                        const disabled = isPast || isSun || !isLoaded
                        return (
                          <div key={d} className="aspect-square flex items-center justify-center">
                            <button
                              onClick={() => !disabled && handleSelectDate(dateObj)}
                              disabled={disabled}
                              className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full text-sm transition-all"
                              style={{
                                background: isSelected ? 'var(--primary-blue)' : 'transparent',
                                color: isSelected ? 'var(--color-dark)' : disabled ? 'rgba(255,255,255,0.12)' : isToday ? 'var(--primary-blue)' : 'rgba(255,255,255,0.8)',
                                fontWeight: isSelected || isToday ? 700 : 400,
                                cursor: disabled ? 'default' : 'pointer',
                                outline: isToday && !isSelected ? '1px solid rgba(0,126,198,0.5)' : 'none',
                                boxShadow: isSelected ? '0 4px 14px rgba(0,126,198,0.4)' : 'none',
                              }}
                            >{d}</button>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Time Slots — appears below calendar on mobile, side by side on lg */}
                <AnimatePresence>
                  {date && (
                    <motion.div
                      key="timeslots"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-4 lg:hidden"
                    >
                      <div className="rounded-2xl border border-white/10 overflow-hidden bg-blue-950/10">
                        <div className="p-4 bg-white/5 border-b border-white/5 flex items-center gap-3">
                          <Clock size={16} className="text-[var(--primary-blue)]" />
                          <span className="text-sm font-medium uppercase tracking-widest text-white/70">{formatDate(date)}</span>
                        </div>
                        <div className="p-4">
                          {loading ? (
                            <div className="flex items-center justify-center gap-3 py-8 opacity-40">
                              <div className="w-5 h-5 rounded-full border-2 border-[var(--primary-blue)] border-t-transparent animate-spin" />
                              <span className="text-xs uppercase tracking-widest">Prüfe Verfügbarkeit…</span>
                            </div>
                          ) : freeSlots.length === 0 ? (
                            <div className="flex flex-col items-center gap-3 py-8 opacity-40 text-center">
                              <Info size={28} strokeWidth={1} />
                              <p className="text-xs uppercase tracking-widest leading-relaxed">Keine freien Termine an diesem Tag.</p>
                            </div>
                          ) : (
                            <div className="grid grid-cols-3 gap-2">
                              {freeSlots.map(slot => {
                                const isSel = timeSlot?.start === slot.start
                                return (
                                  <button key={slot.start} onClick={() => setTimeSlot(slot)}
                                    className="py-3 rounded-xl text-sm font-semibold transition-all border"
                                    style={{
                                      background: isSel ? 'var(--primary-blue)' : 'rgba(255,255,255,0.03)',
                                      borderColor: isSel ? 'var(--primary-blue)' : 'rgba(255,255,255,0.05)',
                                      color: isSel ? 'var(--color-dark)' : 'white',
                                    }}
                                  >{slot.start}</button>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                  </div>

                {/* Desktop: time slots column (only visible on lg+) */}
                <div className="hidden lg:block lg:sticky lg:top-4 h-full">
                  <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/20 min-h-[420px] h-[calc(100%-1rem)] max-h-[600px] flex flex-col">
                    <div className="p-5 bg-white/5 border-b border-white/5 flex items-center gap-3">
                      <Clock size={16} className="text-[var(--primary-blue)]" />
                      <span className="text-sm font-medium uppercase tracking-widest text-white/70">
                        {date ? formatDate(date) : 'Wähle ein Datum im Kalender'}
                      </span>
                    </div>
                    <div className="p-6 flex-1 overflow-y-auto">
                      {loading ? (
                        <div className="flex flex-col items-center justify-center gap-4 py-10 opacity-40">
                          <div className="w-8 h-8 rounded-full border-2 border-[var(--primary-blue)] border-t-transparent animate-spin" />
                          <span className="text-xs uppercase tracking-widest">Verfügbarkeit prüfen...</span>
                        </div>
                      ) : !date ? (
                        <div className="flex flex-col items-center justify-center gap-4 py-10 opacity-30 text-center">
                          <CalendarIcon size={40} strokeWidth={1} />
                          <p className="text-xs uppercase tracking-widest">Bitte wähle zuerst ein Datum</p>
                        </div>
                      ) : freeSlots.length === 0 ? (
                        <div className="flex flex-col items-center justify-center gap-4 py-10 opacity-40 text-center">
                          <Info size={32} strokeWidth={1} />
                          <p className="text-xs uppercase tracking-widest leading-relaxed">Keine freien Termine für<br />die Dauer von {durationLabel(service?.duration || 0)} an diesem Tag.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 gap-3">
                          {freeSlots.map(slot => {
                            const isSelected = timeSlot?.start === slot.start
                            return (
                              <button key={slot.start} onClick={() => setTimeSlot(slot)}
                                className="py-4 rounded-xl text-sm font-semibold transition-all border"
                                style={{
                                  background: isSelected ? 'var(--primary-blue)' : 'rgba(255,255,255,0.03)',
                                  borderColor: isSelected ? 'var(--primary-blue)' : 'rgba(255,255,255,0.05)',
                                  color: isSelected ? 'var(--color-dark)' : 'white',
                                  boxShadow: isSelected ? '0 10px 20px -10px rgba(0,126,198,0.4)' : 'none'
                                }}
                              >{slot.start} Uhr</button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 mt-12 pt-8 border-t border-white/5">
                  <button
                    onClick={() => setStep(1)}
                    className="group flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-xs font-bold tracking-widest uppercase text-white/40 hover:text-white/80 transition-all border border-white/5 hover:border-white/10"
                  >
                    <ArrowLeft size={16} /> Zurück
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!date || !timeSlot}
                    className="px-8 py-4 rounded-xl text-sm font-bold tracking-[0.1em] uppercase transition-all"
                    style={{
                      background: date && timeSlot ? 'linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light))' : 'rgba(255,255,255,0.05)',
                      color: date && timeSlot ? 'var(--color-dark)' : 'rgba(255,255,255,0.2)',
                      cursor: date && timeSlot ? 'pointer' : 'not-allowed',
                    }}
                  >
                    Weiter zu deinen Daten
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CONTACT FORM */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="max-w-xl mb-10">
                  <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-light mb-4 leading-tight text-white">
                    Deine <span style={{ color: 'var(--primary-blue)' }}>Kontaktdaten</span>
                  </h3>
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white/60">
                    <Check size={14} className="text-[var(--primary-blue)]" />
                    <span>{service?.name} am {date && formatDate(date)} um {timeSlot?.start} Uhr</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  {[
                    { label: 'Vorname', value: fname, setter: setFname, placeholder: 'Max', type: 'text', autocomplete: 'given-name', icon: User },
                    { label: 'Nachname', value: lname, setter: setLname, placeholder: 'Mustermann', type: 'text', autocomplete: 'family-name', icon: User },
                    { label: 'E-Mail Adresse', value: email, setter: setEmail, placeholder: 'max@beispiel.de', type: 'email', autocomplete: 'email', icon: Mail },
                    { label: 'Telefonnummer', value: phone, setter: setPhone, placeholder: '+49 170 1234567', type: 'tel', autocomplete: 'tel', icon: Phone },
                    { label: 'Fahrzeugmodell', value: car, setter: setCar, placeholder: 'z.B. BMW M3 (G80)', type: 'text', autocomplete: 'off', icon: Car },
                    { label: 'Farbe / Besonderheiten', value: carcolor, setter: setCarcolor, placeholder: 'Saphirschwarz / Matte Lackung', type: 'text', autocomplete: 'off', icon: Sparkles },
                  ].map(({ label, value, setter, placeholder, type, autocomplete, icon: InputIcon }) => (
                    <div key={label} className="flex flex-col gap-2 group">
                      <label className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-subtle)] font-bold ml-1">{label} *</label>
                      <div className="relative">
                        <InputIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-subtle)] group-focus-within:text-[var(--primary-blue)] transition-colors" />
                        <input
                          type={type}
                          value={value}
                          onChange={e => setter(e.target.value)}
                          placeholder={placeholder}
                          autoComplete={autocomplete}
                          className="booking-input w-full pl-12 pr-4 py-4 rounded-xl text-sm outline-none transition-all border bg-[var(--color-dark)] text-white/90 border-[var(--color-border)] focus:border-[var(--primary-blue)] focus:bg-[var(--color-dark-surface)]"
                        />
                      </div>
                    </div>
                  ))}
                  <div className="flex flex-col gap-2 md:col-span-2 group">
                    <label className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-subtle)] font-bold ml-1">Zusätzliche Anmerkungen</label>
                    <textarea
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      placeholder="Gibt es etwas, das wir vorab wissen sollten?"
                      rows={3}
                      className="w-full px-5 py-4 rounded-xl text-sm outline-none transition-all border bg-[var(--color-dark)] text-white/90 border-[var(--color-border)] focus:border-[var(--primary-blue)] focus:bg-[var(--color-dark-surface)]"
                    />
                  </div>
                </div>

                {bookError && (
                  <div className="p-4 rounded-xl mb-8 bg-red-900/10 border border-red-900/20 text-red-500 text-sm flex items-center gap-3 animate-shake">
                    <Info size={18} /> {bookError}
                  </div>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-8 border-t border-white/5">
                  <button
                    onClick={() => setStep(2)}
                    className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-xs font-bold tracking-widest uppercase text-white/40 hover:text-white/80 transition-all border border-white/5 hover:border-white/10"
                  >
                    <ArrowLeft size={16} /> Zurück
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={!formValid || submitting}
                    className="px-8 py-4 rounded-xl text-sm font-bold tracking-[0.1em] uppercase transition-all flex items-center justify-center gap-3"
                    style={{
                      background: formValid && !submitting ? 'linear-gradient(135deg, var(--primary-blue), var(--primary-blue-light))' : 'rgba(255,255,255,0.05)',
                      color: formValid && !submitting ? 'var(--color-dark)' : 'rgba(255,255,255,0.2)',
                      cursor: formValid && !submitting ? 'pointer' : 'not-allowed',
                      boxShadow: formValid ? '0 15px 30px -10px rgba(0,126,198,0.4)' : 'none'
                    }}
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                        Verarbeitung...
                      </>
                    ) : (
                      <>Jetzt verbindlich buchen <Check size={18} /></>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: CONFIRMATION */}
            {step === 4 && submitted && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 bg-[rgba(0,126,198,0.1)] border border-[var(--primary-blue)] text-[var(--primary-blue)] shadow-[0_0_30px_rgba(0,126,198,0.2)]">
                  <Check size={48} strokeWidth={1.5} />
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-light mb-6 tracking-wide">
                  <span className="text-white/40">Buchung</span>{' '}
                  <span style={{ color: 'var(--primary-blue)' }}>erfolgreich</span>!
                </h3>

                <p className="text-white/50 text-sm md:text-lg mb-10 max-w-lg mx-auto leading-relaxed">
                  Vielen Dank für dein Vertrauen. Wir haben deine Buchung erhalten und senden dir in Kürze eine Bestätigung an <span className="text-white font-medium">{email}</span>.
                </p>

                <div className="max-w-md mx-auto rounded-3xl p-6 md:p-8 text-left bg-black/30 border border-white/5 mb-10">
                  <div className="flex flex-col gap-5">
                    {[
                      { label: 'Leistung', value: service?.name, icon: Sparkles },
                      { label: 'Datum', value: date ? formatDate(date) : '', icon: CalendarIcon },
                      { label: 'Uhrzeit', value: timeSlot ? `${timeSlot.start} Uhr` : '', icon: Clock },
                      { label: 'Fahrzeug', value: car, icon: Car },
                      { label: 'Gesamtpreis', value: `${service?.price} €`, icon: Star, highlight: true },
                    ].map(({ label, value, icon: DetailIcon, highlight }) => (
                      <div key={label} className="flex items-start justify-between gap-4 text-sm">
                        <div className="flex items-center gap-3 shrink-0" style={{ color: 'rgba(255,255,255,0.45)' }}>
                          <DetailIcon size={15} />
                          <span className="font-medium tracking-[0.15em] uppercase text-[10px]">{label}</span>
                        </div>
                        <span className={`text-right ${highlight ? 'text-xl font-bold font-[family-name:var(--font-display)]' : 'font-semibold text-white'}`} style={highlight ? { color: 'var(--primary-blue)' } : {}}>
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={resetBooking}
                  className="px-8 py-4 rounded-xl text-sm font-bold tracking-widest uppercase border border-[var(--primary-blue)] text-[var(--primary-blue)] hover:bg-[var(--primary-blue)] hover:text-[var(--color-dark)] transition-all duration-300"
                >
                  Weiteren Termin planen
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="text-center mt-8 text-[10px] uppercase tracking-[0.3em] opacity-20">
        © {new Date().getFullYear()} {SITE_NAME} · Sichere SSL Verschlüsselung
      </p>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  )
}
