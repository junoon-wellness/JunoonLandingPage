import type { Metadata } from 'next'
import Image from 'next/image'
import SiteHeader from '@/components/site/SiteHeader'
import PageCrest from '@/components/site/PageCrest'
import SiteFooter from '@/components/site/SiteFooter'
import ContactForm from '@/components/cta/ContactForm'
import JharokhaFrame from '@/components/brand/JharokhaFrame'
import Jaali from '@/components/brand/Jaali'
import Reveal from '@/components/motion/Reveal'
import Toran from '@/components/brand/Toran'
import ClosingBand from '@/components/site/ClosingBand'
import SectionLabel from '@/components/brand/SectionLabel'
/* LV5-032 (Kush: "a better animation/transition as the user scrolls"): each
   band's media slides in from ITS OWN side (x ±36, settling from scale 0.96)
   and the copy from the opposite side 0.15s later, 0.9s each. Band 2 is the
   reversed band, so its signs flip. Reduced motion neutralises all of it via
   .jn-reveal in globals.css. */
import { FOUNDER_VIDEO_SRC, FOUNDER_VIDEO_POSTER } from '@/lib/constants'
import { clean } from '@/lib/text'

/* ══════════════════════════════════════════════════════════════════
   THE JUNOON ELEMENT — dials (LV5-021)

   Both default ON. Flip either to false and that surface returns to
   exactly what LV5-016/LV5-019 shipped; nothing else on the page reads
   these, so they can be flipped independently.
   ══════════════════════════════════════════════════════════════════ */

/** Instructor headshots sit inside the jharokha arch instead of a 4:5 box.
 *  Off: Arnav, Sat 21 Nov 2026 ("remove the cutout shape for the backgrounds and make it normal"), so
 *  instructors use the same plain photo box as Our team. */
const INSTRUCTOR_ARCH = false

/**
 * LV5-022 SC5 / LV5-024: the panel behind the instructor grid. Moved here
 * from inside the "Meet our instructors" section — see the note there and
 * the "ONE GEOMETRY" note atop components/brand/Jaali.tsx.
 */
const ABOUT_JAALI = false // rework 9 Nov: one plain ground, as on the home page


/*
 * LV5-022 SC4 - the founder video slot's arch is GONE. Kush, 2026-08-23:
 * "I don't like the cutout for the video." It is a rounded 16:9 rectangle
 * again, now with a gold hairline instead of the neutral one. The arch
 * stays on the instructor photos, which he did not object to.
 */

/**
 * LV5-016 — /about, board B "Chaptered" (LV5-009, ACCEPTED), padding
 * removed especially at the top per Kush's 2026-08-22 ruling: "I like B but
 * remove the empty padding throughout, especially at the top." The
 * headline sits close under the fixed nav (see .ab-hero in globals.css).
 *
 * Story copy (headline, five paragraphs, tagline, signature) is LOCKED
 * verbatim from LV5-008's notes — do not rephrase any of it, including the
 * single em dash in paragraph 3 ("modern-day problems—when applied
 * correctly"), which Kush ruled to keep. That is the ONLY em dash that
 * should appear anywhere on this page.
 */
export const metadata: Metadata = {
  title: clean('About - Junoon'),
  description: clean(
    'Reclaiming ancient Indian practices for the modern life. Meet the team and instructors behind Junoon.'
  ),
  alternates: { canonical: '/about' },
}

const STORY_PARAGRAPHS = [
  'Before starting Junoon, we noticed a growing trend around us: people were feeling more stressed, facing more health issues, and becoming increasingly disconnected from their body and mind.',
  'We knew something needed to change.',
  "That's when we decided to look back to where it all began. Thousands of years ago, ancient India developed a holistic system designed to support human well-being in a deep, lasting way. Today, these time-tested practices remain our most effective tools for modern-day problems, when applied correctly.",
  'We created Junoon because we believe deeply in this approach. Junoon is a space and a community dedicated to helping you return to your roots. We draw directly from ancient texts on yoga, meditation, and breathwork, personalizing these timeless practices to fit your daily life.',
  "Our team built this platform with Junoon (passion), purpose, and intention. Having you here means everything to us. Let's do this together.",
] as const


const SIGNATURE = 'Arjav, Founder and CEO'

interface Person {
  name: string
  role: string
  photo?: string
  bio?: string
  /** LV5-019: focal point for the 4:5 `object-fit: cover` crop, as a CSS
   *  `object-position` value. Only the four instructor photos set this -
   *  TEAM's placeholder silhouettes have no photo to position. */
  objectPosition?: string
}

// Specialty + first bio paragraph quoted verbatim from
// junoon-wellness-app/Junoon-IOS/Junoon/Core/Fixtures.swift `Fixtures.teachers`.
// Durva's bio is a placeholder in the fixture ("will be added soon"), so her
// card shows the specialty only, per the ticket.
//
// objectPosition (LV5-019): the ticket's premise was that Shoam's file was
// still a 1600x962 landscape source and Durva's a "wide shot" needing a
// right-shifted crop. Checked both against the app repo's own
// *InstructorAvatar.imageset sources (Assets.xcassets) - all four files
// here are already byte-identical (md5) to those square avatar crops, so
// no re-export was needed. Values below are still per-person: Shoam's is a
// full-body candid with his face in one corner, so it gets the same
// slightly-high framing as Amman/Divya's already-centred headshots.
/*
 * 🔴 FRAMING FOR AMMAN / DIVYA / DURVA LIVES IN THE IMAGE FILES, NOT IN
 * `objectPosition`. Kush, 2026-08-25: "yes go ahead and recrop the instructor
 * photos".
 *
 * The previous round tried to satisfy "move Amman lower and right" etc. by
 * tuning `objectPosition`, and it did NOTHING — Kush caught it. `object-fit:
 * cover` only leaves slack on the axis where the source's aspect ratio differs
 * from the box's, and these sources were already cropped to almost exactly the
 * box (AR 0.875). MEASURED: Amman had 0px of horizontal travel, Divya had 0px
 * of VERTICAL travel, so her Y value moved her exactly 0 pixels.
 *
 * These three are now cropped from the iOS app's originals — which are far
 * larger than what was here (Divya's is 4480x6720) — to 560x640, AR 0.875,
 * with Kush's framing baked in. `objectPosition: '50% 50%'` is therefore
 * correct AND inert; changing it will do nothing. To re-frame, RE-CROP.
 * ⚠️ And use a NEW FILENAME when you do: a same-name replacement serves stale
 * bytes. That is why these are -v2.
 *
 * Shoam is deliberately untouched — Kush did not ask, and his crop is fine.
 */
const INSTRUCTORS: Person[] = [
  {
    name: 'Shoam Mehta',
    role: 'Yoga Teacher · Sadhaka',
    // Kush, 2026-08-24: head-and-shoulders re-crop (new filename — same-name
    // replacement serves stale bytes) + his full bio, VERBATIM from the
    // app's Fixtures.swift (Kush: "theres a better one in the app").
    photo: '/instructors/shoam-head.jpg',
    bio: "Namaste, I'm Shoam, a yoga teacher and sadhaka. Yoga helped me face my flaws and meet life's challenges as chances to grow. My motto is that nothing is permanent, so I practice with gratitude and patience.",
    objectPosition: '50% 50%',
  },
  {
    name: 'Amman Advaita',
    role: 'Hatha · Iyengar · Meditation',
    photo: '/instructors/amman-head-v2.jpg',
    bio: "A visit to Rumtek Monastery at 14 started my path. I am a certified Yoga Shastri, have studied Hatha and Iyengar for fifteen years, and trained in the Sri Vidya tradition and Tibetan Yantra Yoga.",
    objectPosition: '50% 50%',
  },
  {
    name: 'Divya Sahasrabuddhe',
    role: 'Hatha Yoga · Pranayama',
    photo: '/instructors/divya-head.jpg',
    bio: "Hi, I'm Divya, a Hatha Yoga and pranayama teacher from Goa with 18 years of practice. What began as a search for strength and clarity became a lifelong commitment, with training at the Sivananda Ashram.",
    objectPosition: '50% 50%',
  },
  {
    name: 'Durva Aparna',
    role: 'Intro Yoga · Pranayama · Mobility',
    objectPosition: '50% 50%',
    photo: '/instructors/durva-head-v2.jpg',
    // Arnav, Sun 22 Nov 2026: "for durva profile please use the same bio that is used in the app".
    // Verbatim from the app (Junoon-IOS Fixtures.swift, teacher-durva: Arjav's words, JV4-541).
    bio: "Hi, I'm Durva, a yoga and dance teacher based in Mumbai. I've taught yoga for 10 years, with certifications from the Shri Shri yoga school, Ashtanga Yoga in Mysore, and Yoga therapy.",
  },
]

function SilhouetteIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="17" r="9" fill="currentColor" />
      <path d="M6 42c0-9.94 8.06-16 18-16s18 6.06 18 16" fill="currentColor" />
    </svg>
  )
}

/**
 * LV5-021: `arch` puts the photo inside the jharokha instead of the 4:5 box.
 *
 * LV5-019's crop is CARRIED THROUGH UNCHANGED — same `object-fit: cover`, same
 * per-person `object-position`. Only the box's aspect moves, 4:5 (0.800) to the
 * arch's locked 660:754 (0.875), i.e. very slightly less tall. `object-position`
 * is a percentage of the overflow, so the focal points still frame the same
 * faces; they are not pixel offsets that would need re-deriving.
 *
 * The frame sets its own aspect-ratio inline, which is why `.ab-person-photo`'s
 * `aspect-ratio: 4/5` does not have to be removed for the arched variant.
 */
function PeopleGrid({
  people,
  arch = false,
  className,
}: {
  people: Person[]
  arch?: boolean
  /** LV5-026: lets the team row opt into the 3-up `.ab-team-grid` modifier
   *  while the instructor grid below keeps the plain 4-up `.ab-people-grid`. */
  className?: string
}) {
  return (
    <div className={className ? `ab-people-grid ${className}` : 'ab-people-grid'}>
      {people.map(p => (
        <div key={p.name} className="ab-person-card">
          {p.photo ? (
            arch ? (
              <JharokhaFrame className="ab-person-photo is-arched" strokeOpacity={0.45}>
                <Image
                  src={p.photo}
                  alt={p.name}
                  width={400}
                  height={400}
                  sizes="(max-width: 768px) 45vw, 22vw"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: p.objectPosition ?? '50% 50%',
                  }}
                />
              </JharokhaFrame>
            ) : (
              <div className="ab-person-photo">
                <Image
                  src={p.photo}
                  alt={p.name}
                  width={400}
                  height={400}
                  sizes="(max-width: 768px) 45vw, 22vw"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: p.objectPosition ?? '50% 50%',
                  }}
                />
              </div>
            )
          ) : (
            <div className="ab-person-photo ab-placeholder">
              <SilhouetteIcon />
            </div>
          )}
          <div className="ab-person-name">{p.name}</div>
          {/* Arnav, Sun 22 Nov 2026: "Just remove the words and lets have the bio be visible.
              Lets make each bio for the instructors concise and the about the same length so
              their card sizes are the same size". The specialty line and the Bio toggle
              (Kush, 2026-08-23) are gone; each bio is shortened to two sentences. */}
          {p.bio && <p className="ab-person-bio">{p.bio}</p>}
        </div>
      ))}
    </div>
  )
}

export default function AboutPage() {
  return (
    <div id="top">
      {ABOUT_JAALI && (
        <Jaali variant="panel" zIndex={-1} maskPosition="50% 1900px" maskSize="1100px 720px" />
      )}
      <SiteHeader current="/about" />
      <PageCrest />

      {/*
        LV5-022 SC3. Kush: "text is bland." Given the site's standard headline
        treatment - sage mono eyebrow with its short rule, Cormorant light, the
        accent clause in turmeric italic, one sub-line under it.

        THE HEADLINE STRING IS UNCHANGED, including the capital A in "Ancient".
        The <em> only wraps a span of it; it adds no words and removes none.
      */}
      <header className="ab-hero">
        {/* Kush, 2026-08-23: "remove about junoon smaller golden text at the top" */}
        {/* Kush, 2026-08-24: new headline wording, both phrases in the
            accent, sized to sit as ONE line across the top on desktop. */}
        <h1 className="ab-headline">
          Reclaiming <em>ancient Indian practices</em> for the <em>modern life</em>.
        </h1>
      </header>

      {/* Kush, 2026-08-23: "make the text span across the screen more like a
          proper hero header that leads into the video right under it more
          cinematically". Restored 2026-08-28 now Arjav's edit exists.

          The whole section unmounts when FOUNDER_VIDEO_SRC is null — the old
          version rendered an empty slot with a play mark, which is exactly
          what Kush asked to remove on 2026-08-24. No empty state, no PlayMark.

          preload="metadata" matters: without it browsers pull all 18MB on page
          load for a video most visitors never press play on. */}
      {/* Arnav, Sun 22 Nov 2026: "can we format this so the video and and about text can be side by side". */}
      <div className="ab-side-row">
      {FOUNDER_VIDEO_SRC && (
        <section className="ab-hero-video" aria-label="Founder video">
          <Reveal y={24} scale={0.98} duration={1} amount={0.2}>
            <div className="ab-video-slot ab-video-cinema">
              <video
                src={FOUNDER_VIDEO_SRC}
                poster={FOUNDER_VIDEO_POSTER}
                preload="metadata"
                controls
                playsInline
              >
                {/* Captions on by default: many people watch with the sound off (sweep R10). */}
                <track kind="captions" srcLang="en" label="English" src="/junoon-founder.vtt" default />
              </video>
            </div>
          </Reveal>
        </section>
      )}

        <div className="ab-side-letter">
      {/* Arnav, Sun 22 Nov 2026: the "Ancient Indian Wisdom, Modern Solutions." line is removed
          ("remove this please, and move the rest of the text up"). */}

      {/* Kush, 2026-08-24: "all 4 of those paragraphs are one quote so we
          need one sign off so keep the bottom one… arjavs picture on one
          side and the quote around it". One founder-letter band replaces
          the old three story bands, and the 2026-08-23 mid-story sign-off
          is gone by the same ruling. Story wording stays VERBATIM — the
          accent <em> wraps below add and remove no words. */}
      <section className="ab-band ab-founder-letter" aria-label="A letter from our founder">
        {/* Arnav, Sun 22 Nov 2026: "remove arjav photo here and center the text please". */}
        <Reveal className="ab-band-copy ab-letter-copy" x={36} y={0} duration={0.9} delay={0.15} amount={0.15}>
          <span className="ab-letter-quotemark" aria-hidden="true">&ldquo;</span>
          <p>{STORY_PARAGRAPHS[0]}</p>
          <p className="ab-letter-pivot">{STORY_PARAGRAPHS[1]}</p>
          <p>{STORY_PARAGRAPHS[2]}</p>
          {/* Paragraphs 4-5 rendered inline so two phrases can carry the
              turmeric accent — words identical to STORY_PARAGRAPHS[3]/[4],
              which stay the canonical wording. */}
          <p>
            We created Junoon because we believe deeply in this approach. Junoon is a space and a
            community dedicated to helping you{' '}
            <em className="ab-letter-accent">return to your roots</em>. We draw directly from
            ancient texts on yoga, meditation, and breathwork, personalizing these timeless
            practices to fit your daily life.
          </p>
          <p>
            Our team built this platform with Junoon (passion), purpose, and intention. Having you
            here means everything to us.{' '}
            <em className="ab-letter-accent">Let&apos;s do this together.</em>
          </p>
          <div className="ab-signature">
            {SIGNATURE}
          </div>
        </Reveal>
      </section>
        </div>
      </div>

      {/* Kush, 2026-08-23: toran divider between the story and the people */}
      <Toran />
      {/* Arnav, Sat 21 Nov 2026: "remove the our team section". The instructors follow the story directly. */}

      <section className="ab-people-section ab-people-panel" aria-label="Meet our instructors">
        {/* LV5-022 SC5 / LV5-024: the instructor-grid panel used to render
            HERE. `.ab-people-section` and `.ab-people-panel` are both
            `position: relative`, which scoped the old call to this local box
            instead of the page wrapper. It now renders as `ABOUT_JAALI` at
            the top of this page's own `<div id="top">` — see the
            "ONE GEOMETRY" note atop components/brand/Jaali.tsx. The arched
            photos still sit on it, which is the pairing the poster uses. */}
        <SectionLabel align="center" className="ab-people-heading">Meet our instructors</SectionLabel>
        <PeopleGrid people={INSTRUCTORS} arch={INSTRUCTOR_ARCH} className="ab-instructor-grid" />
      </section>

      {/* Kush, 2026-08-23: toran divider between the instructors and the contact form */}
      <Toran />
      <section className="ab-contact-section" aria-label="Contact">
        <div className="ab-contact-inner">
          <div className="ab-contact-heading">
            <SectionLabel align="center" style={{ marginBottom: '10px' }}>
              Get in touch
            </SectionLabel>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Landing sweep R10: About ends on the next step, as Home does. */}
      <ClosingBand />

      <SiteFooter />
    </div>
  )
}
