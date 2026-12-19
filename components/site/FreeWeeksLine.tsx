import { ANDROID_FREE_WEEKS_LIVE } from '@/lib/constants'
import { COMPUTER_FREE_LINE } from '@/lib/banner'

/**
 * LV5-090: a free-weeks sentence, per visitor. While ANDROID_FREE_WEEKS_LIVE is
 * false an iPhone or iPad reads the plain sentence and a computer reads
 * COMPUTER_FREE_LINE; the parent carries freeLineClass, which hides both from an
 * Android phone. Once the switch is true everyone reads the plain sentence.
 */
export default function FreeWeeksLine({ plain }: { plain: string }) {
  if (ANDROID_FREE_WEEKS_LIVE) return <>{plain}</>
  return (
    <>
      <span className="sw-ios">{plain}</span>
      <span className="sw-all">{COMPUTER_FREE_LINE}</span>
    </>
  )
}
