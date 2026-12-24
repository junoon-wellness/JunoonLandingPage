import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants'
import { APP_URL } from '@/components/library/ClassBlock'

/**
 * Company and app details for search engines (landing sweep B6): name, the
 * stores and the web app. No rating, review or price is claimed. It is data,
 * not a script that runs.
 */
const SITE = 'https://junoonwellness.com'

const DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Junoon Wellness LLC',
      alternateName: 'Junoon',
      url: SITE,
      logo: `${SITE}/brand/junoon-icon-192.png`,
      sameAs: [
        'https://www.instagram.com/junoonwellness/',
        'https://www.tiktok.com/@junoonwellness',
        'https://www.linkedin.com/company/junoon-wellness/',
      ],
    },
    {
      '@type': 'MobileApplication',
      name: 'Junoon',
      operatingSystem: 'iOS, Android, Web',
      applicationCategory: 'HealthApplication',
      url: APP_URL,
      installUrl: [APP_STORE_URL, PLAY_STORE_URL],
      publisher: { '@id': `${SITE}/#organization` },
    },
  ],
}

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Our own constants only; "<" is escaped so nothing can close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replace(/</g, '\\u003c') }}
    />
  )
}
