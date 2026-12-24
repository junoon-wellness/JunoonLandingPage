/**
 * THE LANDING PAGE WORDS, in one place.
 *
 * Source: Arjav's text for the whole landing page (the approved editable
 * mock-up, junoon-team pages/mockups/landing-editable-1106.html, his words of
 * Sun 8 Nov 2026), with his six health and science rewordings applied (Mon
 * 9 Nov, answers 4, 5, 6, 8, 23 and 24 on his health-lines page).
 *
 * Rulings that shape what is here:
 *  - Member quotes are left off the page until real members give theirs with
 *    their yes (Kush, Mon 9 Nov, D1). Nobody writes them for them.
 *  - The founding price and "theirs for life" / "Lifetime deal" are IN: Kush
 *    checked App Store Connect (Mon 9 Nov, 4:21 PM, the founders price is live
 *    and permanent).
 *  - FAQ answers 6, 7 and 8 are the agent drafts marked DRAFT on the mock-up,
 *    kept as drafted; the mock-up's third pricing block (DRAFT: remove, same
 *    as plan 1) is removed as drafted.
 *
 * No em dashes in any visible text.
 */

/**
 * THE FOUNDING OFFER'S END (Kush, HQ Wed 23 Dec 2026 7:37 PM: "140 extend to
 * March 1st"). This is the one place the date lives. Year-month-day; the last
 * day the offer can be joined, in New York time. After it, every founding line
 * and the struck-out price hide themselves and the plain line "Your first two
 * weeks are free." shows: the head script (lib/siteScript.ts) marks <html>
 * and app/store-switch.css does the rest (components/site/Founding.tsx).
 * No imports in this file, so tests/*.test.mjs can load it as it is.
 */
export const FOUNDING_LAST_DAY = '2027-03-01'
/** Midnight at the END of that day in New York. -05:00 is New York's offset on that date (before US clocks change on 14 March 2027). */
export const FOUNDING_ENDS_AT = Date.parse(FOUNDING_LAST_DAY + 'T24:00:00-05:00')
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const [lastYear, lastMonth, lastDay] = FOUNDING_LAST_DAY.split('-').map(Number)
/** The date as a member reads it: "1 March 2027". */
export const FOUNDING_DATE_WORDS = `${lastDay} ${MONTHS[lastMonth - 1]} ${lastYear}`
/** True while the offer can still be joined. */
export const foundingOpen = (nowMs: number): boolean => nowMs < FOUNDING_ENDS_AT
/** What is left of the founding lines once the date has passed. */
export const PLAIN_FREE_LINE = 'Your first two weeks are free.'

/**
 * The founding offer, live in App Store Connect as a permanent price (Kush,
 * Mon 9 Nov, 4:21 PM: "founders price is live in appstore connect and it is
 * a permanent price so both are true they can be on the landing page").
 * Kush, Thu 12 Nov, 10:47 AM: the offer runs till the end of the year, $4.99
 * instead of $8.99, for life. It is no longer "the first 100". Showing the
 * $8.99 it replaces is allowed (this supersedes the 12 Oct no-$8.99 rule).
 * The end date moved to 1 March 2027 (Kush, 23 Dec 2026), and the lines now
 * take themselves down after it (FOUNDING_LAST_DAY above).
 */
export const FOUNDING_LINE =
  `Join by ${FOUNDING_DATE_WORDS} and pay $4.99 a month instead of $8.99, for life.`

/* ── The top ─────────────────────────────────────────────────────────────── */

export const NAV_CTA = 'Join Junoon for Free'

/* JV4-916: the header's second button, beside Join. Arjav approved the words. */
export const NAV_LOGIN = 'Log in'
export const NAV_LOGIN_URL = 'https://app.junoonwellness.com/web'

export const HERO_HEADLINE = 'Connecting ancient India with modern life'

export const HERO_SUB =
  'Junoon brings back the practices of ancient India, and connects them under one system to fit your modern day life. Yoga, meditation and breathwork rooted in exactly how the practices were taught in India.'

export const HERO_CHIPS = [
  'Asana',
  'Pranayama',
  'Ancient texts',
  'Real Indian instructors',
  "Patanjali's 8 limbs",
]

/** The words around the map of India and the arrow to the phone. */
export const HERO_MAP = {
  caption: 'Where it comes from',
  captionSmall: 'Rooted in India',
  bridge: 'made for your life',
}

/** The line above the App Store badge on the first screen. */
export const HERO_FINE = {
  lead: 'Founding members:',
  // Arnav, 5:36 PM Sat 14 Nov: the short form on the first screen; the full line stays below.
  free: 'First two weeks are free.',
  rest: `Join by ${FOUNDING_DATE_WORDS} and pay $4.99 a month.`,
}

/** The eight features around the drawn phone: four left, four right. */
export const FEATURES = [
  { title: 'Your personal Acharya' },
  { title: 'Sessions built for your life' },
  { title: 'Pranayama on demand' },
  { title: 'Guided meditations' },
  { title: 'On demand classes' },
  { title: 'Nightly reflection' },
  { title: 'Live classes' },
  { title: 'Samadhi Score' },
]

/**
 * THE FIRST SCREEN, ROUND 2 (Kush, Fri 13 Nov 2026, on round 1's drawing A,
 * "the thread"): each practice from India, the feature in the app it became,
 * and the real app screen for it. Seven, because Kush answered "show both"
 * (Your Samadhi and On demand classes). Practice words are Sanskrit with a
 * short English gloss (his answer to Q2). The feature titles are the site's
 * own (FEATURES above). The glosses were shortened from round 1, and Abhyasa
 * is new for On demand classes: both wait for Arjav's words (marked on the
 * review page). `feature` is the index into FEATURES.
 */
export const HERO_THREAD = [
  { practice: 'Acharya', gloss: 'Knows you, day by day', feature: 0, src: '/landing/coach-appstore.jpg', alt: 'Your Acharya chat in the app' },
  { practice: 'Asana', gloss: 'Movement of the body', feature: 1, src: '/landing/day2-session.jpg', alt: 'A session playing, with the poses coming up next' },
  { practice: 'Pranayama', gloss: 'Regulation of the breath', feature: 2, src: '/landing/breathwork.jpg', alt: 'A breathwork session, mid breath' },
  { practice: 'Dhyana and Dharana', gloss: 'Meditation', feature: 3, src: '/landing/sit.jpg', alt: 'The sit screen: a quiet timer with the banyan tree behind it' },
  { practice: 'Abhyasa', gloss: 'Unwavering practice', feature: 4, src: '/landing/library-appstore.jpg', alt: 'The class library' },
  { practice: 'Svadhyaya', gloss: 'Study of the self', feature: 5, src: '/landing/coach-voices.jpg', alt: 'The evening reflection with your Acharya' },
  { practice: "Patanjali's 8 limbs", gloss: 'The complete system', feature: 7, src: '/landing/jscore.jpg', alt: 'The Samadhi Score as a lotus, with the eight limbs around it' },
] as const

/**
 * ROUND 4 (Kush, Fri 13 Nov 2026, 7:18 PM: "too much repeating ... too many
 * sections ... condense the amount of sections into just what matters"). The
 * home page is rebuilt from the same lines into far fewer sections
 * (HomeLanding.tsx). The one NEW line is the label below. [Arjav: words]
 */
export const INSIDE_LABEL = 'Inside the app'

/* ── Section 2: your first two weeks ─────────────────────────────────────── */

export const TWO_WEEKS = {
  eyebrow: 'Two weeks to know you',
  heading: 'Your first 14 days: the learning phase',
  days: [
    {
      label: 'Day 1',
      title: 'Meet your Acharya',
      body: 'Ten short questions, a welcome film from our founder Arjav and your first session.',
    },
    {
      label: 'Days 2 to 13',
      title: 'Practise, then reflect',
      body: 'A session built around your needs each day, and a reflection each night.',
    },
    {
      label: 'Day 14',
      title: 'Learning phase completion',
      body: "A look back, and view your Samadhi Score baseline, which measures your progress towards Patanjali's 8 limbs of yoga.",
    },
  ],
}

/* ── Section 3: meet your coach ──────────────────────────────────────────── */

export const COACH = {
  eyebrow: 'Your Acharya',
  heading: 'An Acharya that learns your week.',
  body: 'Your Acharya remembers your sleep, your stress and your needs, then builds each session around the time and energy you have.',
  cards: [
    { title: "Today's session", body: 'Built around your body, your time and your day.' },
    {
      title: 'Your day briefing',
      body: 'Each morning your Acharya checks in and explains why your setup looks like it does.',
    },
    {
      title: 'Four voices',
      body: 'Aman, Anjali, Aria or Arjav talks you through each session.',
    },
    { title: 'Nightly reflection', body: 'Reflect on each day with your Acharya.' },
  ],
}

/* ── Section 4: the eight limbs ──────────────────────────────────────────── */

export const LIMBS = {
  eyebrow: 'Eight limbs to grow into, for life',
  heading: 'Junoon pulls from all 8 limbs of traditional yoga',
  body: 'Over 1,500 years ago, Patanjali outlined the Eight Limbs of Yoga in the Yoga Sutras. Today, many Western yoga classes focus mainly on asana, the physical postures. But the other seven limbs explore everything from how we treat others to breathwork, meditation, and self-awareness. At Junoon, we bring all eight limbs into your practice, helping you explore yoga beyond the physical poses, at your own pace.',
  items: [
    {
      name: 'Yama',
      body: 'Ethical principles like nonviolence, honesty, non-stealing, moderation, and non-possessiveness.',
    },
    {
      name: 'Niyama',
      body: 'Personal disciplines like cleanliness, contentment, self-discipline, self-reflection, and devotion.',
    },
    {
      name: 'Asana',
      body: 'Training the body to become steady, comfortable, and prepared for meditation.',
    },
    {
      name: 'Pranayama',
      body: 'Working with your breath. In the tradition, a steady breath goes with a steady mind.',
    },
    {
      name: 'Pratyahara',
      body: 'Turning your attention away from external distractions and toward your inner experience.',
    },
    {
      name: 'Dharana',
      body: 'Training your mind to focus on one object, thought, or point without wandering.',
    },
    {
      name: 'Dhyana',
      body: 'Sustaining an uninterrupted flow of attention, moving beyond effortful concentration.',
    },
    {
      name: 'Samadhi',
      body: 'A profound state of meditative and physical awareness where the distinction between the observer and the object of meditation dissolves.',
    },
  ],
}

/* ── Section 5: your J Score ─────────────────────────────────────────────── */

export const JSCORE = {
  heading: 'Your Samadhi Score',
  // Arnav, 17 Nov: the second line starts on its own line, with the term in bold white.
  // समाधि is Samadhi in Devanagari (sa, ma, aa, dha, i).
  body: "Your Score reflects how consistently you're incorporating the first seven limbs of yoga into your practice, guiding you toward the eighth:",
  bodyTerm: 'Samadhi/समाधि',
  bodySecond: ': the ultimate state of meditative absorption and inner awareness.',
}

/* ── Section 6: classes and breathwork ───────────────────────────────────── */

export const CLASSES = {
  eyebrow: 'Classes and breathwork',
  heading: 'Classes and breathwork, any time.',
  body: 'Yoga, pranayama, and meditation guided by Indian teachers rooted in these ancient traditions. Download any class and practice anytime, anywhere, even without an internet connection.',
  cards: [
    {
      title: 'The library',
      body: 'Yoga, meditation and pranayama classes from teachers who grew up with these practices. Download any class.',
    },
    {
      title: 'Breathwork',
      body: 'Guided breath practices, from a one minute reset to a longer sit.',
    },
    {
      title: 'Live classes',
      body: 'Coming soon inside the app, included with all subscriptions.',
      soon: true,
    },
  ],
}

/* ── Inside the app: two slides added for LV5-089 (Kush's picks, HQ Mon 14 Dec 2026) ──
   The words are the ones the review page suggested; Arjav has the final say on words. */

export const HOME_SLIDE = {
  title: 'Open to your day.',
  body: 'Today’s session, your Samadhi Score and a note from your Acharya, on one screen.',
}

export const LEARN_ARTICLE_SLIDE = {
  title: 'Read it like a page in a book.',
  body: 'Or press Listen and hear it read.',
}

/* ── Section 7: learn ────────────────────────────────────────────────────── */

export const LEARN = {
  eyebrow: 'Learn',
  heading: 'Read where the roots come from.',
  body: 'Short articles on the teachers and texts behind the practice, free to read in the app.',
  /** The three article titles are real library entries (content/library). */
  articles: [
    {
      slug: 'why-junoon-exists',
      kind: 'Article · 3 min',
      title: 'Why Junoon Exists',
      line: 'Junoon',
    },
    {
      slug: 'svatmarama-on-breath-and-mind',
      kind: 'Article · 6 min',
      title: 'Svātmārāma on Breath and Mind',
      line: 'Hatha Yoga Pradipika',
    },
    {
      slug: 'krishnamacharyas-method',
      kind: 'Guide',
      title: "Krishnamacharya's Method",
      line: 'The teacher of Iyengar, Pattabhi Jois and Indra Devi.',
    },
  ],
}

/* ── Section 9: pricing ──────────────────────────────────────────────────── */

export const PRICING = {
  eyebrow: 'Pricing',
  heading: 'Your first two weeks are free.',
  body: 'Your first two weeks are free, for everyone. ' + FOUNDING_LINE,
  plans: [
    {
      name: 'Founders pricing',
      price: `$4.99 per month, for life, if you join by ${FOUNDING_DATE_WORDS}`,
      included: 'Lifetime deal, as a thank you from our junoon team',
    },
    {
      name: `After ${FOUNDING_DATE_WORDS}`,
      price: '$8.99 per month',
      included: 'Everything included',
    },
  ],
}

/* ── Section 10: the money questions, on /pricing ─────────────────────────
   Landing sweep R4 (Kush, Wed 23 Dec 2026). The old questions were deleted by
   LV5-090 because they named only the iPhone; these answer for iPhone, Android
   and web. Where each answer comes from: the Terms (4.3 and 4.4, the charge and
   the store cancel paths), the web app's Membership page (the web cancel path),
   and the Android app (no "Sign in with Apple" there). Headspace puts
   "Frequently asked questions" under its plans. Words for okay. */

export const RENEWAL_LINE = 'If you subscribe, your plan renews every month until you cancel.'

export const PRICING_FAQ = {
  heading: 'Frequently asked questions',
  charged: {
    q: 'When am I charged?',
    a: [
      'Not during your first two weeks, and nothing is charged when they end unless you subscribe.',
      'When you subscribe, you are charged right away, or at the end of a free trial if one is offered.',
    ],
  },
  cancel: {
    q: 'How do I cancel?',
    a: [
      'iPhone: open Settings, tap your name, then Subscriptions.',
      'Android: open Google Play, then Subscriptions.',
      'Web: sign in, open Account, then Membership, then Cancel membership.',
      'Cancel at least a day before it renews. You keep access until the end of the period you paid for.',
    ],
  },
  account: {
    q: 'Is it one account on iPhone, Android and web?',
    a: [
      'Yes. Sign in the same way on each and you get the same account and membership.',
      'The Android app does not offer Sign in with Apple, so if you joined with Apple, use your iPhone or the web.',
    ],
  },
  /** Gone with the other founding lines once the date has passed. */
  after: {
    q: `What happens after ${FOUNDING_DATE_WORDS}?`,
    a: [
      `New members pay $8.99 a month. If you join by ${FOUNDING_DATE_WORDS}, you keep $4.99 a month for life.`,
    ],
  },
}

/** The line under the closing band's buttons (Calm: "Cancel anytime"). */
export const CANCEL_ANYTIME = 'Cancel anytime.'

/** /library's title and its one line (R6). */
export const LIBRARY_HEADING = 'The Junoon library'
export const LIBRARY_LINE = 'Classes and articles on yoga, breathwork, meditation and Ayurveda.'

/* ── Section 11 and 12: download, footer ─────────────────────────────────── */

export const DOWNLOAD = {
  heading: 'Start your two free weeks.',
  body: 'Your first two weeks are free, for everyone. ' + FOUNDING_LINE,
}

/** The footer's legal line, as three lines: the company, the wellness line,
 *  then "You must be 18" (Arnav, Mon 16 Nov: "all three lines are its own
 *  separate line"; two lines since 3:43 PM Sat 14 Nov). Same words as before. */
export const FOOTER_LEGAL_LINES = [
  '© 2026 Junoon Wellness LLC',
  'Junoon offers wellness guidance, not medical advice.',
  'You must be 18 or older to use Junoon.',
  // LV5-090 (W13): the two stores' names. UNSOURCED: check the exact wording each store asks for beside its badge.
  'App Store is a trademark of Apple Inc. Google Play is a trademark of Google LLC.',
] as const

/** One-line form, unchanged, for the waitlist footer. */
export const FOOTER_LEGAL = `${FOOTER_LEGAL_LINES[0]} · ${FOOTER_LEGAL_LINES[1]} ${FOOTER_LEGAL_LINES[2]}`
