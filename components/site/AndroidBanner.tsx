import Link from 'next/link'
import { ANDROID_BANNER_LAST_DAY, ANDROID_FREE_WEEKS_LIVE, APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants'
import { BANNER_SENTENCE_ONE, BANNER_SENTENCE_TWO, secondSentenceClass } from '@/lib/banner'
import { bannerEnded } from '@/lib/siteScript'

/**
 * LV5-090: THE "NOW ON ANDROID" BANNER (Kush's pick, look B, Tue 15 Dec 2026):
 * a gold band above the menu on every page, one line drifting slowly across it.
 *
 * Words (draft, for Kush's and Arjav's okay, lib/banner.ts): "Now on iPhone,
 * Android and the web. Your first two weeks are free." The second sentence shows to iPhone and iPad visitors only while
 * ANDROID_FREE_WEEKS_LIVE (lib/constants.ts) is false.
 *
 * How it behaves, all in CSS plus one tiny script (lib/siteScript.ts):
 *  - It is in the page's HTML at its final height, hidden by CSS until the
 *    head script (lib/siteScript.ts) turns it on before the first paint, so
 *    nothing below it jumps when the page loads, a browser that closed it
 *    before never sees it, and with scripts off there is no banner (and no
 *    close button that does nothing).
 *  - The close button is 44 by 44 and its choice is remembered in that
 *    browser (see siteScript.ts for the storage-blocked case).
 *  - The drift stops under the pointer and while the button or the close
 *    button has keyboard focus.
 *  - For people who turned motion off, nothing drifts: one still, centred
 *    copy of the whole line (it wraps; nothing is cut).
 *  - Screen readers hear the line once (the drifting copies are hidden from
 *    them).
 *  - After ANDROID_BANNER_LAST_DAY (to the end of that day in Hawaii, see
 *    siteScript.ts) it is not rendered, and a page built earlier or left open
 *    hides it by the same rule in the script.
 * Styles: app/store-switch.css.
 */
/** Copies of the line per half of the drifting track; enough to fill a 4K screen. */
const COPIES = 8

function Lotus() {
  return (
    <svg className="ab-lot" viewBox="0 0 48 30" aria-hidden="true" focusable="false">
      <path d="M24 27C18 21 18 10 24 2c6 8 6 19 0 25zM24 27C15 26 8 19 8 9c7 1 13 7 16 18zM24 27c9-1 16-8 16-18-7 1-13 7-16 18zM24 27C15 29 6 26 1 18c9-2 18 1 23 9zM24 27c9 2 18-1 23-9-9-2-18 1-23 9z" />
    </svg>
  )
}

function Line({ drift }: { drift: boolean }) {
  return (
    <>
      <span>{BANNER_SENTENCE_ONE}</span>
      {' '}
      <span className={secondSentenceClass(ANDROID_FREE_WEEKS_LIVE)}>{BANNER_SENTENCE_TWO}</span>
      {drift && <Lotus />}
    </>
  )
}

export default function AndroidBanner() {
  // The same end rule the head script uses (lib/siteScript.ts): a page built after it is not given the banner.
  if (bannerEnded(new Date().getTime(), ANDROID_BANNER_LAST_DAY)) return null

  // The track is two identical halves and slides left by exactly one half, so
  // the loop has no seam.
  const half = (tag: string) =>
    Array.from({ length: COPIES }, (_, i) => (
      <span className="ab-item" key={`${tag}${i}`}>
        <Line drift />
      </span>
    ))

  return (
    <div className="ab" role="region" aria-label="News" data-android-banner>
      {/* The drifting line: hidden from screen readers, hidden for reduced motion. */}
      <div className="ab-win" aria-hidden="true">
        <div className={`ab-run${ANDROID_FREE_WEEKS_LIVE ? ' ab-run--long' : ''}`}>
          {half('a')}
          {half('b')}
        </div>
      </div>
      {/* The still line: what a screen reader hears, and what reduced motion shows, whole. */}
      <p className="ab-still">
        <Line drift={false} />
      </p>
      {/* One button, the visitor's own store: Apple on iPhone and iPad, Google
          Play on Android, the Home page's two store buttons on a computer. */}
      <a href={APP_STORE_URL} className="ab-go sw-ios">
        Get it
      </a>
      <a href={PLAY_STORE_URL} className="ab-go sw-and">
        Get it
      </a>
      <Link href="/#get" className="ab-go sw-all">
        Get Junoon
      </Link>
      <button type="button" className="ab-x" data-banner-close aria-label="Close this banner">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  )
}
