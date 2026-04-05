import { Phone, Mail, MapPin } from 'lucide-react'
import { CONTACT, OPENING_HOURS, SITE_NAME } from '@/lib/constants'
import Image from 'next/image'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--color-dark)] text-[var(--color-text-muted)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Image 
              src="/logo-white.png" 
              alt="Autopflege Zollernalb Logo" 
              width={400} 
              height={150} 
              className="h-40 w-auto object-contain mb-6"
            />
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
              Professionelle Fahrzeugaufbereitung im Zollernalbkreis.
              Qualität, die man sieht — und fühlt.
            </p>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">
              Kontakt
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-center gap-3 hover:text-[var(--primary-blue-light)] transition-colors duration-150"
                >
                  <Phone size={14} />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 hover:text-[var(--primary-blue-light)] transition-colors duration-150"
                >
                  <Mail size={14} />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={14} className="shrink-0" />
                <span>
                  {CONTACT.address.street}, {CONTACT.address.zip} {CONTACT.address.city}
                </span>
              </li>
            </ul>
          </div>

          {/* Öffnungszeiten */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">
              Öffnungszeiten
            </h3>
            <ul className="space-y-2 text-sm">
              {OPENING_HOURS.map((item) => (
                <li key={item.day} className="flex justify-between gap-4">
                  <span>{item.day}</span>
                  <span
                    className={
                      item.hours === 'Geschlossen' ? 'text-[var(--color-text-subtle)]' : 'text-[var(--color-text-muted)]'
                    }
                  >
                    {item.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[var(--color-text-subtle)]">
          <p>© {year} {SITE_NAME}. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <a href="/impressum" className="hover:text-white transition-colors duration-150">
              Impressum
            </a>
            <a href="/datenschutz" className="hover:text-white transition-colors duration-150">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
