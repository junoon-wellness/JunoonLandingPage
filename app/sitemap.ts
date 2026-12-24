import type { MetadataRoute } from 'next'
import { getAllArticles } from '@/lib/library'
import { getLibraryVideos, videoSlug } from '@/lib/videos'

/**
 * LV5-047 — matches metadataBase in app/layout.tsx.
 */
const BASE_URL = 'https://junoonwellness.com'

const STATIC_PATHS = ['/', '/pricing', '/library', '/about', '/contact', '/privacy', '/terms']

/**
 * Article slugs come from the exact same source
 * app/library/[slug]/page.tsx's generateStaticParams reads
 * (getAllArticles() in @/lib/library) — never hand-typed, so this list can
 * never drift from the real article set.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map(path => ({
    url: `${BASE_URL}${path}`,
  }))

  const articleEntries: MetadataRoute.Sitemap = getAllArticles().map(article => ({
    url: `${BASE_URL}/library/${article.slug}`,
    lastModified: new Date(article.created_at),
  }))

  // Every class's own page, open and locked (JV4-871), from the same list
  // app/library/videos/[slug]/page.tsx's generateStaticParams reads.
  const videoEntries: MetadataRoute.Sitemap = getLibraryVideos().map(v => ({
    url: `${BASE_URL}/library/videos/${videoSlug(v)}`,
  }))

  return [...staticEntries, ...articleEntries, ...videoEntries]
}
