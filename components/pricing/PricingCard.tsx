import StoreBadges from '@/components/site/StoreBadges'
import { freeLineClass } from '@/lib/banner'
import {
  ANDROID_FREE_WEEKS_LIVE,
  APP_STORE_URL,
  EARLY_ACCESS_LABEL,
  LAUNCHING_SOON,
  LAUNCH_DATE_LABEL,
} from '@/lib/constants'
import CheckMark from './CheckMark'
import FeatureIcon, { type FeatureIconName } from './FeatureIcon'
import FreeWeeksLine from '@/components/site/FreeWeeksLine'
import Founding from '@/components/site/Founding'
import WebLink from '@/components/site/WebLink'
import { FOUNDING_DATE_WORDS, RENEWAL_LINE } from '@/lib/landing-copy'

/**
 * THE PLAN CARD.
 *
 * 🔴 LV5-022 SC1 — THE ARCH IS OFF THIS CARD AND MUST NOT COME BACK AS AN
 * OVERLAY. Round 1 put an arch-frame crown behind the header. It was
 * absolutely positioned at z-index 0 inside the header wrapper, which was
 * `position: relative` with NO z-index of its own — so it never made a
 * stacking context, and the crown painted into the CARD's context instead:
 * above the card's own surface, and above every in-flow row below it, because
 * a positioned z-index-0 element paints over non-positioned siblings. Only
 * `.pr-price-row` and `.pr-offer-line` had been lifted to z-index 1, so the
 * gold hairline ran straight across the price, the offer line and four
 * feature rows, and the crown's lattice read as "the lattice is showing
 * through the card".
 *
 * Kush, 2026-08-23: "this is messed up." He is right, and the lesson is not
 * "lift the other rows too" — an ornament that has to out-stack the content
 * it decorates is the wrong ornament. If an arch is ever wanted here it must
 * be the CARD'S OWN CLIP SHAPE, never a line drawn over content.
 *
 * The card surface is opaque `--jn-surface` and nothing lattice-textured
 * lives inside it. The lattice stays on the page ground BEHIND the card.
 *
 * LV5-024: the panel that lights the page ground behind this card now
 * renders at app/pricing/page.tsx (as `PRICING_JAALI`), not here —
 * `.pr-card-stage` is `position: relative`, which made this component's own
 * Jaali call scope to that local box instead of the page wrapper. See the
 * "ONE GEOMETRY" note atop components/brand/Jaali.tsx.
 */

/**
 * The six feature rows. Copy is LOCKED from LV5-010 — do not rephrase. The
 * `icon` field is LV5-020 spruce; it maps each row onto a glyph the app
 * already owns (see FeatureIcon.tsx).
 */
const FEATURES: { label: string; icon: FeatureIconName }[] = [
  { label: 'Weekly plan', icon: 'plan' },
  { label: 'Your Acharya', icon: 'coach' },
  { label: 'Guided meditation and breathwork', icon: 'meditation' },
  { label: 'Yoga and movement', icon: 'yoga' },
  // LV5-031 (Kush, 2026-08-23): 'Weekly ritual' row removed — five rows now.
]

export default function PricingCard() {
  return (
    <div className="pr-card-stage">
      <div className="pr-card">
        {/*
          Replaces the corner ribbon that clipped to "00 FOUNDER SPOTS"
          (LV5-020). Kush kept this. At rotate(38deg) the old 190px band's
          left end rose 95 x sin(38) = 58.5px, which from a centre ~34px down
          put it 24px ABOVE the card, where `overflow: hidden` cut the "5".
        */}
        {/* LV5-032 (Kush: "make it much more obvious that the first month is
            free", two weeks since 15 Dec 2026): it leads the card, above the price. */}
        {/* LV5-090: not shown to an Android phone while ANDROID_FREE_WEEKS_LIVE is false (lib/banner.ts freeLineClass). */}
        <p className={['pr-free-line', freeLineClass(ANDROID_FREE_WEEKS_LIVE)].filter(Boolean).join(' ')}>
          <FreeWeeksLine plain="Your first two weeks are free." />
        </p>

        {/* JV3-307: the pill labels the PRICE, not the free month (the free
            month is for everyone; the founding price runs till FOUNDING_LAST_DAY, lib/landing-copy.ts). Desktop
            position is unchanged - the pill is absolute in the card corner
            there; at <=540px it is in flow and now sits above the price row. */}

        {/* Kush, Thu 12 Nov 5:12 PM (round 1 answers): $4.99 is the big number,
            the regular $8.99 sits beside it struck through (the App Store and
            SaaS limited-time-price pattern). The line under it says plainly
            that it is a limited-time founding price. Marketed as an end-of-year
            special; the App Store sign-up limit is setup, not marketing. */}
        {/* After the founding offer's last day the struck price and the founding
            price give way to the regular price (components/site/Founding.tsx). */}
        <div className="pr-price-row">
          <Founding
            after={
              <>
                <span className="pr-price">$8.99</span>
                <span className="pr-price-unit">/month</span>
              </>
            }
          >
            <span className="pr-price-was">
              <span className="pr-sr-only">Regular price </span>
              <s>$8.99</s>
            </span>
            <span className="pr-price">$4.99</span>
            <span className="pr-price-unit">/month</span>
          </Founding>
        </div>

        <Founding as="div">
          <p className="pr-offer-line">
            Join by {FOUNDING_DATE_WORDS} and keep this price for life.
          </p>
        </Founding>
        {/* Calm prints its renewal terms under the trial button (sweep R4). */}
        <p className="pr-renewal">{RENEWAL_LINE}</p>

        <ul className="pr-checklist">
          {FEATURES.map((f, i) => (
            <li key={f.label} className="pr-check-row">
              <FeatureIcon name={f.icon} />
              <span>{f.label}</span>
              {/* Staggered so the column reads as one gesture rather than six
                  ticks firing at once. */}
              <CheckMark delay={i * 0.07} />
            </li>
          ))}
        </ul>

        <div className="pr-cta">
          {/* SC2: was size="lg" (64px min-height, 200px min-width). The
              ticket's stated fallback for fitting the card in 800px, and it
              was needed - 14px back. */}
          {/* Side by side, not stacked (Arnav, HQ Sat 19 Dec 2026, msg ff2d044a). */}
          <div className="pr-stores">
            <StoreBadges size="nav" />
            {/* A computer also gets the browser link Home has (sweep R5); phones keep their store. */}
            <WebLink />
          </div>
          {/* THE LAUNCHING-SOON SWITCH (lib/constants.ts): off = the original two lines. */}
          <span className="pr-cta-sub">
            {LAUNCHING_SOON
              ? `Launching ${LAUNCH_DATE_LABEL}. We will email you when the app opens`
              : 'Subscribe in the app or on the web'}
          </span>
          <span className="pr-cta-fine">
            {LAUNCHING_SOON
              ? 'Cancel anytime in the App Store, once we launch.'
              : 'Cancel anytime in the App Store, Google Play or on the web.'}
          </span>
          {LAUNCHING_SOON && (
            <a href={APP_STORE_URL} className="v2-link v2-earlyaccess-link">
              {EARLY_ACCESS_LABEL}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
