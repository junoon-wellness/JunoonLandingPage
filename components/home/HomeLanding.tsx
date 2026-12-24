import AndroidSection from '@/components/home/AndroidSection'
import StoreBadges from '@/components/site/StoreBadges'
import WebLink from '@/components/site/WebLink'
import { ANDROID_FREE_WEEKS_LIVE } from '@/lib/constants'
import { freeLineClass } from '@/lib/banner'
import HeroThread from '@/components/home/HeroThread'
import IPhoneFrame from '@/components/home/IPhoneFrame'
import SiteFooter from '@/components/site/SiteFooter'
import SiteHeader from '@/components/site/SiteHeader'
import LimbsWheel from '@/components/home/LimbsWheel'
import ScreenRow from '@/components/home/ScreenRow'
import ClosingBand from '@/components/site/ClosingBand'
import Founding from '@/components/site/Founding'
import {
  CLASSES,
  COACH,
  HERO_FINE,
  HERO_HEADLINE,
  HOME_SLIDE,
  INSIDE_LABEL,
  HERO_SUB,
  JSCORE,
  LEARN,
  LEARN_ARTICLE_SLIDE,
  PLAIN_FREE_LINE,
} from '@/lib/landing-copy'
import FreeWeeksLine from '@/components/site/FreeWeeksLine'

/**
 * THE HOME PAGE, built to match the approved mock-up (Kush, Mon 9 Nov 2026):
 * junoon-team pages/mockups/landing-editable-1106.html, "Arjav's words, 8 Nov",
 * with its outlines and notes hidden. Same sections in the same order, same
 * drawings (the map of India with the Junoon tree, the drawn session player,
 * the ring of the eight limbs), same type and spacing. Styles: app/home.css.
 *
 * Round 2 (Kush, 9:30 call Tue 10 Nov): the drawn player became a rotating
 * gallery of real screens (HeroGallery), the map became a Pahari-miniature
 * drawing (IndiaMiniature), and the ring of the limbs turns slowly after it
 * fans out (RING_SPIN).
 *
 * The mock-up's section 8 (members' words) is left out on purpose: no member
 * quotes until real members give theirs (Kush, D1).
 *
 * Where the mock-up had a "picture goes here" box (live classes) this draws a
 * stand-in in the same style as the Day 14 ring, so the live
 * page never shows a placeholder.
 */

/* The ring of the limbs, its wheel and the one-limb box: components/home/LimbsWheel.tsx
   (option A, Arnav, Tue 17 Nov 2026). */


/* ── 1. The top ──────────────────────────────────────────────────────────── */

function TopSection() {
  return (
    <section className="h4 hx-top" id="top-section">
      <div className="h4-head">
        <h1>{HERO_HEADLINE}</h1>
        <p className="lede">{HERO_SUB}</p>
      </div>
      {/* Landing sweep R1 (Kush, Wed 23 Dec 2026): the founding line and the store
          buttons sit directly under the intro (Calm's button under its headline). */}
      <div className="h4-offer">
        {/* LV5-090: this line (free weeks, the $4.99 founding price) is for iPhone, iPad and computer visitors only while ANDROID_FREE_WEEKS_LIVE is false. */}
        <p className={['fine', freeLineClass(ANDROID_FREE_WEEKS_LIVE)].filter(Boolean).join(' ')}>
          <Founding after={<FreeWeeksLine plain={PLAIN_FREE_LINE} />}>
            <b>{HERO_FINE.lead}</b> <FreeWeeksLine plain={HERO_FINE.free} /> {HERO_FINE.rest}
          </Founding>
        </p>
        {/* LV5-090: id="get" is where the top bar's button jumps to on a computer; the store buttons follow the visitor's device.
            The "2 WEEKS FREE" link that stood here is gone (Arnav, HQ Sat 19 Dec 2026, msg 61612618); the line above says it. */}
        <div className="ctas" id="get">
          <StoreBadges size="nav" />
          {/* A computer also gets a plain link to the web app; phones keep their one store button. */}
          <WebLink />
        </div>
      </div>
      {/* Round 2 of the first screen (Kush, Fri 13 Nov): components/home/HeroThread.tsx.
          The round 1 map (IndiaMiniature) and gallery (HeroGallery) stay on disk. */}
      <HeroThread />
      {/* R1: the button row stays lower down too, without repeating the line. */}
      <div className="h4-offer hx-again">
        <div className="ctas">
          <StoreBadges size="nav" />
          <WebLink />
        </div>
      </div>
    </section>
  )
}

/* ── Condensed close (round 3, Fri 13 Nov 2026): Pricing and Download, merged ──
   Kush: "a little bit of a long scroll ... if it's not needed, condensing it
   down somewhere else". Pricing (9) and Download (11) said the same line
   twice ("Your first month is free, for everyone ..."), so the condensed page
   ends on ONE band: the founding offer, both prices, the App Store badge.
   Download's heading ("Start your free month.") is the one line dropped; the
   pricing heading says the same. Kush picked the merge at 7:18 PM; the two
   old sections are deleted. No words are new. */

/* A2. How it works: the 14 days, then the J Score and the limbs, one band. */
function HowItWorksSection() {
  return (
    <section className="k-s" id="how-it-works">
      <div className="swrap">
        {/* Arnav, 8:07 PM Sat 14 Nov: the "first 14 days" block is removed; the score block stays. */}
        {/* Option A (Arnav, Tue 17 Nov 2026): the fold of the eight limbs is gone; the
            ring's chips are buttons and one box under the paragraph explains the chosen limb. */}
        <LimbsWheel>
          <h3 className="hw-h">{JSCORE.heading}</h3>
          <p className="k-lead">
            {JSCORE.body}
            <br />
            <strong className="k-term" lang="sa">
              {JSCORE.bodyTerm}
            </strong>
            {JSCORE.bodySecond}
          </p>
        </LimbsWheel>
      </div>
    </section>
  )
}

/* A3. Inside the app: full-size screens the first screen does not show,
   each with the existing card words. */
/* LV5-089 (Kush, Mon 14 Dec 2026): the Home screen opens the row (it replaces the
   breathwork repeat, which the first screen already shows), the live classes
   slide is gone (that screen is no longer in the app), and a Learn article in
   the new reader follows the Learn tab. */
const INSIDE_SLIDES: { src: string; alt: string; title: string; body: string }[] = [
  { src: '/landing/home.jpg', alt: 'The Home screen: today’s session, the Samadhi Score ring and a note from your Acharya', title: HOME_SLIDE.title, body: HOME_SLIDE.body },
  { src: '/landing/day1-coach-chat.jpg', alt: 'Your Acharya chat on day one', title: COACH.heading, body: COACH.body },
  { src: '/landing/day-briefing.jpg', alt: 'Your day: the morning sheet with today’s plan and a Looks good button', title: COACH.cards[1].title, body: COACH.cards[1].body },
  { src: '/landing/four-coaches.jpg', alt: 'Choosing the voice for your sessions', title: COACH.cards[2].title, body: COACH.cards[2].body },
  { src: '/landing/library-appstore.jpg', alt: 'The class library', title: CLASSES.cards[0].title, body: CLASSES.cards[0].body },
  { src: '/landing/learn-tab.jpg', alt: 'The Learn tab, with a picture on every article', title: LEARN.heading, body: LEARN.body },
  { src: '/landing/learn-article.jpg', alt: 'An article open in the reader, with a Listen button', title: LEARN_ARTICLE_SLIDE.title, body: LEARN_ARTICLE_SLIDE.body },
]

function InsideSection() {
  return (
    <section className="k-s alt" id="inside">
      <div className="swrap">
        <div className="k-eye">{INSIDE_LABEL}</div>
        <ScreenRow label={INSIDE_LABEL}>
          {INSIDE_SLIDES.map(sl => (
            <figure key={sl.src} className="sr-slide">
              <IPhoneFrame src={sl.src} alt={sl.alt} sizes="240px" />
              <figcaption>
                <h3>{sl.title}</h3>
                <p>{sl.body}</p>
              </figcaption>
            </figure>
          ))}
        </ScreenRow>
      </div>
    </section>
  )
}

export default function HomeLanding() {
  return (
    <div className="jh jh-home jn-home-scale" id="top">
      <SiteHeader current="/" />
      <main>
        <TopSection />
        {/* LV5-090 (Kush's pick, look A, Tue 15 Dec 2026): the Android card, right under the first screen. */}
        <AndroidSection />
        {/* Round 4, structure A (Kush's pick, 7:36 PM Fri 13 Nov) */}
        <InsideSection />
        {/* Arjav, Sun 15 Nov: the Samadhi Score section sits below Inside the app. */}
        <HowItWorksSection />
        {/* R2: Home ends on the closing band. */}
        <ClosingBand />
      </main>
      <SiteFooter />
    </div>
  )
}
