import Link from 'next/link'
import type { ReactNode } from 'react'
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants'

/**
 * LV5-090: ONE button that opens the visitor's own store. It is three links,
 * and CSS shows one (app/store-switch.css, from the data-device attribute
 * lib/siteScript.ts sets before the page paints): an iPhone or iPad goes to the
 * App Store, an Android phone to Google Play, a computer (or no script) to the
 * Home page's two store buttons (`#get`), because a computer can use either.
 * The hidden links are display:none, so a screen reader meets one.
 */
export default function StoreLink({
  className,
  children,
}: {
  className: string
  children: ReactNode
}) {
  return (
    <>
      <a href={APP_STORE_URL} className={`${className} sw-ios`}>
        {children}
      </a>
      <a href={PLAY_STORE_URL} className={`${className} sw-and`}>
        {children}
      </a>
      <Link href="/#get" className={`${className} sw-all`}>
        {children}
      </Link>
    </>
  )
}
