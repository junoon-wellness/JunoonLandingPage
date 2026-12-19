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
export default function StoreBadges({ size = 'nav', googleHeight = 46 }: { size?: 'nav' | 'lg'; googleHeight?: number }) {
  return (
    <>
      <AppStoreBadge size={size} className="sw-apple" />
      <GooglePlayBadge height={googleHeight} />
    </>
  )
}
