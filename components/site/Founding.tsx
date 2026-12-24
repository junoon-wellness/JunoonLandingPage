import type { ElementType, ReactNode } from 'react'
import { foundingOpen } from '@/lib/landing-copy'

/**
 * A FOUNDING LINE, which takes itself down after the offer's last day
 * (FOUNDING_LAST_DAY, lib/landing-copy.ts). `children` show while the offer is
 * open; `after` (the plain words) shows once it has passed, and to a browser
 * with scripts off. The switch is CSS from data-founding on <html>
 * (lib/siteScript.ts, app/store-switch.css), so a page built before the date
 * still changes on the day. A page built after it is not given the founding
 * words at all.
 */
export default function Founding({
  children,
  after,
  as: Tag = 'span',
}: {
  children: ReactNode
  after?: ReactNode
  /** `div` when the words are blocks (a paragraph, a question). */
  as?: ElementType
}) {
  if (!foundingOpen(new Date().getTime())) return <>{after}</>
  return (
    <>
      <Tag className="fo-on">{children}</Tag>
      {after ? <Tag className="fo-over">{after}</Tag> : null}
    </>
  )
}
