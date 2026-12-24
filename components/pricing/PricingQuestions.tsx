import Founding from '@/components/site/Founding'
import { ANDROID_FREE_WEEKS_LIVE } from '@/lib/constants'
import { freeLineClass } from '@/lib/banner'
import { PRICING_FAQ } from '@/lib/landing-copy'

/**
 * The money questions under the plan card (landing sweep R4). Native
 * <details>, so they open without any script and every answer is in the HTML.
 * Styles: app/sweep.css.
 */
function Question({ item, className }: { item: { q: string; a: string[] }; className?: string }) {
  return (
    <details className={className ? `pq-item ${className}` : 'pq-item'}>
      <summary>{item.q}</summary>
      <div className="pq-answer">
        {item.a.map(line => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </details>
  )
}

export default function PricingQuestions() {
  return (
    <section className="pq" aria-labelledby="pq-heading">
      <h2 id="pq-heading">{PRICING_FAQ.heading}</h2>
      {/* This answer speaks of the free weeks, so it obeys the free-weeks switch. */}
      <Question item={PRICING_FAQ.charged} className={freeLineClass(ANDROID_FREE_WEEKS_LIVE)} />
      <Question item={PRICING_FAQ.cancel} />
      <Question item={PRICING_FAQ.account} />
      <Founding as="div">
        <Question item={PRICING_FAQ.after} />
      </Founding>
    </section>
  )
}
