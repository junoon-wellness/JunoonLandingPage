import { ANDROID_BANNER_LAST_DAY, ANDROID_FREE_WEEKS_LIVE, APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants'
import { BANNER_SENTENCE_ONE, BANNER_SENTENCE_TWO, secondSentenceClass } from '@/lib/banner'
import { bannerEnded } from '@/lib/siteScript'

/**
 * LV5-090: THE "NOW ON ANDROID" BANNER (Kush's pick, look B, Tue 15 Dec 2026):
 * a gold band above the menu on every page, with one still, centred line. (It
 * drifted until Arnav, HQ Sat 19 Dec 2026, msg 7dd41673: "would rather make it
 * static".)
 *
 * Words (Kush and Arnav, Sat 19 Dec 2026, lib/banner.ts): "Now on iPhone,
 * Android and Web. First two weeks FREE." The second sentence shows to iPhone and iPad visitors only while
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
 *  - Nothing moves, for anyone. On a narrow phone the line wraps; nothing is cut.
 *  - After ANDROID_BANNER_LAST_DAY (to the end of that day in Hawaii, see
 *    siteScript.ts) it is not rendered, and a page built earlier or left open
 *    hides it by the same rule in the script.
 * Styles: app/store-switch.css.
 */
export default function AndroidBanner() {
  // The same end rule the head script uses (lib/siteScript.ts): a page built after it is not given the banner.
  if (bannerEnded(new Date().getTime(), ANDROID_BANNER_LAST_DAY)) return null

  return (
    <div className="ab" role="region" aria-label="News" data-android-banner>
      <p className="ab-line">
        <span>{BANNER_SENTENCE_ONE}</span>{' '}
        <span className={secondSentenceClass(ANDROID_FREE_WEEKS_LIVE)}>{BANNER_SENTENCE_TWO}</span>
      </p>
      {/* On a phone, one button to the visitor's own store. A computer has none:
          the top bar's button is right below (Arnav, HQ Sat 19 Dec 2026:
          "remove the Get Junoon button from the banner"). */}
      <a href={APP_STORE_URL} className="ab-go sw-ios">
        Get it
      </a>
      <a href={PLAY_STORE_URL} className="ab-go sw-and">
        Get it
      </a>
      <button type="button" className="ab-x" data-banner-close aria-label="Close this banner">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  )
}
