import type { Metadata } from 'next'
import Toran from '@/components/brand/Toran'
import Image from 'next/image'
import Link from 'next/link'
import SiteHeader from '@/components/site/SiteHeader'
import PageCrest from '@/components/site/PageCrest'
import SiteFooter from '@/components/site/SiteFooter'
import NewsletterJoin from '@/components/waitlist/NewsletterJoin'
import ClosingBand from '@/components/site/ClosingBand'
import { LIBRARY_HEADING, LIBRARY_LINE } from '@/lib/landing-copy'
import Jaali from '@/components/brand/Jaali'
import { ARTICLE_GROUPS, articleGroup, articleImage, getAllArticles } from '@/lib/library'
import ArticleFilter from '@/components/library/ArticleFilter'
import LibraryTabs from '@/components/library/LibraryTabs'
import ClassCard from '@/components/library/ClassCard'
import VideoFilter from '@/components/library/VideoFilter'
import { APP_URL } from '@/components/library/ClassBlock'
import { getLibraryVideos, VIDEO_CATEGORIES, videoSlug } from '@/lib/videos'
import { normaliseSource } from '@/lib/constants'
import { clean } from '@/lib/text'

/**
 * LV5-022 SC5 / LV5-024: the panel behind /library's header. Moved here from
 * inside NewsletterJoin.tsx — `.v2-section` is `position: relative`, which
 * scoped the old call to that local box instead of the page wrapper. See the
 * "ONE GEOMETRY" note atop components/brand/Jaali.tsx.
 */
const LIBRARY_JAALI = false // rework 9 Nov: one plain ground, as on the home page

/**
 * LV5-017 — /library. A title and one line, then the classes and articles
 * (landing sweep R6, Wed 23 Dec 2026: the newsletter is now a slim strip below
 * them, and the page ends on the closing band, R8). The 20 real articles
 * pulled by scripts/pull-library.mjs, then a plain link out to the app's
 * own public /education route. No recipes section (not built, per the
 * ticket). Fully static — no client fetch to Supabase.
 *
 * LV5-018: the bespoke `.lb-newsletter` block was replaced with
 * NewsletterJoin, the shared two-column layout extracted from Home's old
 * SecondCTA (same topics/chips copy, same beehiiv list, `utm_source` left
 * as "Waitlist" per the automation trap noted in the LV5-017 ticket) —
 * minus the "See the Library tab" link, since this page IS the Library tab.
 */
export const metadata: Metadata = {
  title: clean('Library - Junoon'),
  description: clean(
    'Articles and videos on Ayurveda, yoga and breathwork from Junoon, plus updates by email.'
  ),
  alternates: { canonical: '/library' },
}

// No `searchParams` read here (unlike Home) on purpose: the ticket calls
// for this route to be statically generated, and the newsletter list here
// doesn't need per-visit ?ref= attribution the way the homepage does.
export default function LibraryPage() {
  const source = normaliseSource(undefined)
  const articles = getAllArticles()
  const videos = getLibraryVideos()
  // The teacher dropdown, most classes first (JV4-871).
  const teachers = [...new Set(videos.map(v => v.instructor))].sort(
    (a, b) =>
      videos.filter(v => v.instructor === b).length - videos.filter(v => v.instructor === a).length
  )
  const chips = ARTICLE_GROUPS.map(g => ({
    id: g.id,
    label: g.label,
    count: articles.filter(a => articleGroup(a) === g.id).length,
  }))

  return (
    <div id="top">
      {LIBRARY_JAALI && (
        <Jaali
          variant="panel"
          vignetteColor="#2C2118"
          zIndex={-1}
          maskPosition="50% 260px"
          maskSize="1100px 620px"
        />
      )}
      <SiteHeader current="/library" />
      <PageCrest />

      <header className="lb-head">
        <h1>{LIBRARY_HEADING}</h1>
        <p>{LIBRARY_LINE}</p>
      </header>

      {/* Arnav, Sat 21 Nov 2026: "add another tab for videos please so there will
          be two tabs". Articles stays exactly as it was; the "Articles" label is
          now the first tab. */}
      <LibraryTabs
        articles={
          <>
            <section className="lb-grid-section" aria-label="Articles">
              <ArticleFilter chips={chips} total={articles.length}>
                <div className="lb-grid">
                  {articles.map(a => {
                    const pic = articleImage(a)
                    return (
                    <Link
                      key={a.slug}
                      href={`/library/${a.slug}`}
                      className="v2-link lb-card"
                      data-group={articleGroup(a) ?? undefined}
                    >
                      {/* The article's picture, as in the app's Learn tab (Arnav, HQ Tue 8 Dec
                          2026: "can we add the article thumbnail photos to the landing page
                          also please"). Same 16:9 and corners as a class card's still. An
                          article with no picture gets the Junoon tree in the same slot, so
                          its card keeps the row's shape instead of a tall empty box. */}
                      {pic ? (
                        <span className="lb-card-pic">
                          <Image
                            src={pic}
                            alt={a.title}
                            fill
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        </span>
                      ) : (
                        <span className="lb-card-pic lb-card-pic--none" aria-hidden="true" />
                      )}
                      {/* Arnav, Sun 22 Nov 2026: "remove the blue \"ARTICLE\" and \"GUIDE\" labels on the articles". */}
                      <span className="lb-card-title">{a.title}</span>
                      <span className="lb-card-desc">{a.description}</span>
                      <span className="lb-card-meta jn-mono">{a.minutes} min read</span>
                    </Link>
                    )
                  })}
                </div>
              </ArticleFilter>
            </section>

            <div className="lb-app-link-row">
              <a
                href="https://app.junoonwellness.com/education"
                target="_blank"
                rel="noopener noreferrer"
                className="v2-link lb-app-link"
              >
                Read more on the app →
              </a>
            </div>
          </>
        }
        videos={
          <>
            {/* Arnav, Sun 22 Nov 2026: "I want the videos to be listed on the page like
                this (similar to how articles are) and when you click into it you get
                the view with more information." The same 3-column grid as the articles. */}
            {/* JV4-871, option A (Arnav, Mon 7 Dec 2026: "A approved"): all 40 classes,
                the open ones first and the locked ones after, with the category chips
                and the teacher dropdown. Every card is in the static HTML. */}
            <section className="lb-grid-section" aria-label="Videos">
              <VideoFilter
                categories={VIDEO_CATEGORIES}
                teachers={teachers}
                cards={videos.map(v => ({
                  key: videoSlug(v),
                  category: v.category,
                  teacher: v.instructor,
                  node: <ClassCard video={v} />,
                }))}
              />
            </section>

            <div className="lb-app-link-row">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-link lb-app-link"
              >
                Watch them all in the app →
              </a>
            </div>
          </>
        }
      />

      {/* Kush, 2026-08-23: toran divider between the newsletter and the articles */}
      <Toran />
      <NewsletterJoin source={source} />

      <ClosingBand />

      <SiteFooter />
    </div>
  )
}

