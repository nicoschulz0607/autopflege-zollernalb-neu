import { CONTACT, OPENING_HOURS, SITE_NAME, SITE_URL } from '@/lib/constants'

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: SITE_NAME,
    url: SITE_URL,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.address.street,
      addressLocality: CONTACT.address.city,
      postalCode: CONTACT.address.zip,
      addressCountry: CONTACT.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 48.2751,
      longitude: 8.8451,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '08:00',
        closes: '17:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '14:00',
      },
    ],
    priceRange: '€€',
    description:
      `Professionelle Fahrzeugaufbereitung im Zollernalbkreis. Innen- und Außenreinigung, Politur, Keramikversiegelung und mehr.`,
    areaServed: [
      { '@type': 'City', name: CONTACT.address.city },
      { '@type': 'AdministrativeArea', name: 'Zollernalbkreis' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Autopflege-Leistungen',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Innenreinigung' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Außenwäsche Premium' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Politur & Lackpflege' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Keramikversiegelung' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Komplett-Aufbereitung' } },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function FAQSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Was kostet eine Fahrzeugaufbereitung bei ${SITE_NAME}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Unsere Preise beginnen bei 49 € für eine Außenwäsche Premium und gehen bis zu 349 € für eine Keramikversiegelung. Die Komplett-Aufbereitung (Innen + Außen + Politur) beginnt ab 299 €.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wie lange dauert eine komplette Fahrzeugaufbereitung?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Je nach Leistung dauert eine Aufbereitung zwischen 1 und 6 Stunden. Eine einfache Innenreinigung etwa 1-2 Stunden, eine komplette Aufbereitung mit Politur 4-6 Stunden.',
        },
      },
      {
        '@type': 'Question',
        name: `Wo befindet sich ${SITE_NAME}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Wir befinden uns in ${CONTACT.address.city}, ${CONTACT.address.zip}. Wir bedienen den gesamten Zollernalbkreis.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Muss ich einen Termin vereinbaren?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, wir empfehlen eine Terminbuchung über unseren Online-Kalender oder telefonisch. So können wir garantieren, dass genug Zeit für Ihr Fahrzeug eingeplant ist.',
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
