import StoreBadges from '@/components/site/StoreBadges'
import WebLink from '@/components/site/WebLink'
import FreeWeeksLine from '@/components/site/FreeWeeksLine'
import { ANDROID_FREE_WEEKS_LIVE } from '@/lib/constants'
import { freeLineClass } from '@/lib/banner'
import { CANCEL_ANYTIME, DOWNLOAD } from '@/lib/landing-copy'

/**
 * THE CLOSING BAND (landing sweep R2, R8, R10; Kush, Wed 23 Dec 2026): the end
 * of Home, Library and About carries one heading, the store buttons (and the
 * browser link on a computer) and "Cancel anytime.", as Calm closes its pages.
 * Styles: app/sweep.css.
 */
export default function ClosingBand() {
  return (
    <div className="jh">
      <section className="cb" aria-labelledby="cb-heading">
        <div className="swrap">
          <h2 id="cb-heading" className={freeLineClass(ANDROID_FREE_WEEKS_LIVE)}>
            <FreeWeeksLine plain={DOWNLOAD.heading} />
          </h2>
          <div className="ctas">
            <StoreBadges size="nav" />
            <WebLink />
          </div>
          <p>{CANCEL_ANYTIME}</p>
        </div>
      </section>
    </div>
  )
}
