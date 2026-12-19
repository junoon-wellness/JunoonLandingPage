import { PLAY_STORE_URL } from '@/lib/constants'

/**
 * LV5-090: Google's own "Get it on Google Play" badge, as a file, not a copy
 * drawn by hand. It lives in ONE named file, `/public/google-play-badge.png`
 * (the generic English badge Google hosts at
 * play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png).
 * Google asks for the NEWEST artwork from its Partner Marketing Hub (behind a
 * terms click): a person downloads it and drops it over that one file. Never
 * recolour or crop it. If the new file has different margins, change the four
 * numbers in FILE below to match it; nothing else.
 *
 * Google's file carries its own clear margin: the file is 646 x 250 and the
 * badge itself is 564 x 168 with its top-left corner at (41, 41). The badge is
 * sized by its OWN height (so it sits level with Apple's, which is 46 high in
 * the same places) and the clear margin hangs outside the link, never cropped.
 */
const FILE = { width: 646, height: 250, badgeWidth: 564, badgeHeight: 168, margin: 41 }

export default function GooglePlayBadge({
  height = 46,
  always = false,
}: {
  /** Height of the badge itself, px. Apple's "nav" badge is 46. */
  height?: number
  /** Show it to every visitor. Off (the default) it is a store button like the others and an iPhone or iPad visitor does not see it. The Android section sets it: that card is news for everyone. */
  always?: boolean
}) {
  const k = height / FILE.badgeHeight
  const w = (n: number) => Math.round(n * k * 10) / 10
  return (
    <a
      href={PLAY_STORE_URL}
      className={`v2-link gp-badge${always ? '' : ' sw-google'}`}
      style={{ width: w(FILE.badgeWidth), height, minHeight: 44 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Google's own file, shown exactly as shipped */}
      <img
        src="/google-play-badge.png"
        alt="Get it on Google Play"
        width={w(FILE.width)}
        height={w(FILE.height)}
        style={{ left: -w(FILE.margin), top: -w(FILE.margin) }}
      />
    </a>
  )
}
