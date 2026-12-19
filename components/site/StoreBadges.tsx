import type { ReactNode } from 'react'
import AppStoreBadge from '@/components/waitlist/AppStoreBadge'
import GooglePlayBadge from '@/components/site/GooglePlayBadge'

/**
 * LV5-090: the store buttons, per visitor. Both badges are in the page; CSS
 * hides the one that does not fit the visitor (app/store-switch.css, from the
 * data-device attribute lib/siteScript.ts sets before the page paints):
 * an iPhone or iPad sees Apple's badge only, an Android phone sees Google's
 * only, a computer (or a browser with no script) sees both, Apple first as
 * Apple asks, at the same height.
 */
export default function StoreBadges({
  size = 'nav',
  googleHeight = 46,
  afterApple,
}: {
  size?: 'nav' | 'lg'
  googleHeight?: number
  /** Something that belongs to Apple's badge alone (Home's "2 WEEKS FREE"): it is grouped with it, beside it on an iPhone or iPad and under it on a computer, so it never sits as a promise about Google Play. */
  afterApple?: ReactNode
}) {
  return (
    <>
      {afterApple ? (
        <span className="sw-apple-free">
          <AppStoreBadge size={size} className="sw-apple" />
          {afterApple}
        </span>
      ) : (
        <AppStoreBadge size={size} className="sw-apple" />
      )}
      <GooglePlayBadge height={googleHeight} />
    </>
  )
}
