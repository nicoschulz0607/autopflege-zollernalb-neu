'use client'

import { useEffect, useRef, useState } from 'react'

/* ─── Stats data ─── */
const stats = [
  { value: 9, suffix: '+', label: 'Jahre Erfahrung', prefix: '' },
  { value: 1200, suffix: '+', label: 'Fahrzeuge aufbereitet', prefix: '' },
  { value: 4, suffix: '', label: 'Städte im Zollernalbkreis', prefix: '' },
  { value: 4.9, suffix: '', label: 'Sterne Kundenbewertung', prefix: '' },
]

/* ─── Animated counter ─── */
function AnimatedCounter({
  target,
  suffix,
  prefix,
  inView,
}: {
  target: number
  suffix: string
  prefix: string
  inView: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    let frame: number
    const duration = 1800
    const start = performance.now()
    const isDecimal = target % 1 !== 0

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * target

      if (isDecimal) {
        setCount(Math.round(current * 10) / 10)
      } else {
        setCount(Math.round(current))
      }

      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, target])

  const display = target % 1 !== 0 ? count.toFixed(1).replace('.', ',') : count.toLocaleString('de-DE')

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

/* ─── TrustBar section ─── */
export function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative bg-[var(--color-dark)] overflow-hidden">
      {/* Top hairline */}
      <div className="hidden sm:block absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      {/* Bottom ambient glow */}
      <div className="hidden sm:block absolute bottom-0 left-1/4 w-96 h-96 rounded-full blur-[128px] opacity-[0.07]" style={{ background: 'var(--primary-blue)' }} />

      {/* Bottom hairline */}
      <div className="hidden sm:block absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0,126,198,0.5), transparent)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        {/* Stats grid — no container, just floating numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="trust-stat group text-center relative"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(16px)',
                transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
              }}
            >
              {/* Number */}
              <p className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold mb-2 trust-stat-value">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  inView={inView}
                />
              </p>

              {/* Label */}
              <p className="text-[11px] md:text-xs font-medium tracking-[0.15em] uppercase trust-stat-label">
                {stat.label}
              </p>

              {/* Subtle vertical divider — desktop only, between items */}
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-0 -translate-y-1/2 h-10 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .trust-stat-value {
          background: linear-gradient(135deg, var(--primary-blue-light), var(--primary-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: filter 0.3s ease;
        }
        .trust-stat-label {
          color: rgba(255, 255, 255, 0.3);
          transition: color 0.3s ease;
        }
        .trust-stat:hover .trust-stat-value {
          filter: brightness(1.2);
        }
        .trust-stat:hover .trust-stat-label {
          color: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </section>
  )
}
