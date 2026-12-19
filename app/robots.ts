import type { MetadataRoute } from 'next'

/**
 * LV5-047 — allow all crawlers everywhere. (/tour used to be disallowed here;
 * the page is gone and next.config.mjs sends the old address home, so
 * crawlers must be allowed to follow that redirect.) Points crawlers at the
 * sitemap this same route emits.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://junoonwellness.com/sitemap.xml',
  }
}
