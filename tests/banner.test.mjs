// LV5-090: the "Now on Android" banner (close memory, end date and its edge hours, scripts off)
// and the free-weeks switch (every visible free-weeks line obeys it).
import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { loadPage, UA } from './helpers.mjs'
import { read, rules, hiddenFor, constant } from './css.mjs'
import { BANNER_CLOSED_KEY, bannerEnded, bannerEndsAt } from '../lib/siteScript.ts'
import { bannerLine, secondSentenceClass, freeLineClass, COMPUTER_FREE_LINE, BANNER_SENTENCE_ONE, BANNER_SENTENCE_TWO } from '../lib/banner.ts'

// ── The banner is on only when the head script turns it on ────────────────
test('a first visit turns the banner on', () => {
  assert.equal(loadPage({ ua: UA.mac }).attrs['data-banner'], 'on')
})
test('scripts off: the sheet keeps the banner hidden, so there is no close button that does nothing', () => {
  const sheet = rules()
  const base = sheet.find(r => r.selectors.includes('.ab'))
  assert.match(base.decls.display, /^none/, 'the plain .ab rule must be display:none')
  const on = sheet.find(r => r.selectors.includes("html[data-banner='on'] .ab"))
  assert.match(on.decls.display, /^flex/, 'only data-banner=on shows it')
  // nothing else may show it (a later `.ab { display: ... }` would undo the hiding)
  const shows = sheet.filter(r => r.selectors.includes('.ab') && r.decls.display && !/^none/.test(r.decls.display))
  assert.deepEqual(shows, [])
})

// ── Close memory ──────────────────────────────────────────────────────────
test('pressing close hides it and remembers that in this browser', () => {
  const page = loadPage({ ua: UA.mac })
  page.click({ closeButton: true })
  assert.equal(page.attrs['data-banner'], 'closed')
  assert.equal(page.store[BANNER_CLOSED_KEY], '1')
})
test('a click anywhere else does not close it', () => {
  const page = loadPage({ ua: UA.mac })
  page.click({ closeButton: false })
  assert.equal(page.attrs['data-banner'], 'on')
  assert.equal(page.store[BANNER_CLOSED_KEY], undefined)
})
test('a later visit in the same browser keeps it closed, before the page paints', () => {
  const page = loadPage({ ua: UA.mac, stored: { [BANNER_CLOSED_KEY]: '1' } })
  assert.equal(page.attrs['data-banner'], 'closed')
})
test('storage blocked: the page still loads, the device is still chosen, close still works for the page', () => {
  for (const storage of ['blocked', 'unavailable']) {
    const page = loadPage({ ua: UA.android, maxTouchPoints: 5, storage })
    assert.equal(page.attrs['data-device'], 'android')
    assert.equal(page.attrs['data-banner'], 'on')
    page.click({ closeButton: true })
    assert.equal(page.attrs['data-banner'], 'closed')
  }
})

// ── The end date, and its edge hours ──────────────────────────────────────
test('the end date is ONE constant: its value appears in no other source file (the merger changes it in one place; the tests below use fixed fixture dates)', () => {
  const day = constant('ANDROID_BANNER_LAST_DAY').replace(/'/g, '')
  assert.match(day, /^\d{4}-\d{2}-\d{2}$/)
  const hits = []
  const walk = dir => {
    for (const name of readdirSync(dir)) {
      if (['node_modules', '.next', '.git', 'tests', 'content', 'public'].includes(name)) continue
      const p = join(dir, name)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(tsx?|mjs|css)$/.test(name) && read(p.slice(new URL('..', import.meta.url).pathname.length)).includes(day)) hits.push(name)
    }
  }
  walk(new URL('..', import.meta.url).pathname)
  assert.deepEqual(hits, ['constants.ts'])
})
test('the rule: it ends at 10:00 UTC the day after the last day (the end of that day in Hawaii)', () => {
  assert.equal(new Date(bannerEndsAt('2027-01-14')).toISOString(), '2027-01-15T10:00:00.000Z')
})
// The last second of the last day, local time, in each US zone (January: standard time), as a UTC instant.
const LAST_SECOND = {
  'America/New_York': '2027-01-15T04:59:59Z',
  'America/Chicago': '2027-01-15T05:59:59Z',
  'America/Denver': '2027-01-15T06:59:59Z',
  'America/Los_Angeles': '2027-01-15T07:59:59Z',
  'America/Anchorage': '2027-01-15T08:59:59Z',
  'Pacific/Honolulu': '2027-01-15T09:59:59Z',
}
test('edge hours: nowhere in the US does it vanish before the last day is over, in the browser or on the server', () => {
  const was = process.env.TZ
  try {
    for (const [zone, instant] of Object.entries(LAST_SECOND)) {
      process.env.TZ = zone // the rule must not depend on it
      const page = loadPage({ ua: UA.mac, now: instant })
      assert.equal(page.attrs['data-banner'], 'on', `${zone} at ${instant}`)
      assert.equal(bannerEnded(Date.parse(instant), '2027-01-14'), false, `server, ${zone}`)
    }
  } finally {
    if (was === undefined) delete process.env.TZ
    else process.env.TZ = was
  }
})
test('edge hours: it is gone from 10:00 UTC the day after, in the browser and on the server', () => {
  for (const instant of ['2027-01-15T10:00:00Z', '2027-01-15T10:00:01Z', '2027-02-01T00:00:00Z']) {
    assert.equal(loadPage({ ua: UA.mac, now: instant }).attrs['data-banner'], 'ended', instant)
    assert.equal(bannerEnded(Date.parse(instant), '2027-01-14'), true, instant)
  }
})
test('a page left open hides the banner by itself when the end comes (timer, and when the tab is shown again)', () => {
  const open = loadPage({ ua: UA.mac, now: '2027-01-15T09:00:00Z' })
  assert.equal(open.attrs['data-banner'], 'on')
  assert.ok(open.longestWait <= 3600 * 1000, 'it re-checks at least hourly')
  open.at('2027-01-15T10:00:30Z')
  assert.equal(open.attrs['data-banner'], 'ended')
  // a page loaded days earlier and shown again after the end
  const old = loadPage({ ua: UA.mac, now: '2027-01-10T12:00:00Z' })
  old.at('2027-01-20T12:00:00Z')
  assert.equal(old.attrs['data-banner'], 'ended')
})
test('the server and the script use the same rule, from the one constant', () => {
  assert.match(read('app/layout.tsx'), /buildSiteScript\(ANDROID_BANNER_LAST_DAY\)/)
  assert.match(read('components/site/AndroidBanner.tsx'), /bannerEnded\(new Date\(\)\.getTime\(\), ANDROID_BANNER_LAST_DAY\)/)
})

// ── The free-weeks switch ─────────────────────────────────────────────────
test('ANDROID_FREE_WEEKS_LIVE ships true: Arnav confirmed the Android free weeks on 19 Dec 2026', () => {
  assert.equal(constant('ANDROID_FREE_WEEKS_LIVE'), 'true')
})
test('banner, switch false: only an iPhone or iPad reads the second sentence; true: everyone does', () => {
  assert.equal(secondSentenceClass(false), 'sw-ios-only')
  assert.equal(bannerLine(false, 'ios'), 'Now on iPhone, Android and Web. First two weeks FREE.')
  assert.equal(bannerLine(false, 'android'), 'Now on iPhone, Android and Web.')
  assert.equal(bannerLine(false, 'other'), 'Now on iPhone, Android and Web.')
  assert.equal(secondSentenceClass(true), undefined)
  for (const d of ['ios', 'android', 'other']) assert.equal(bannerLine(true, d), 'Now on iPhone, Android and Web. First two weeks FREE.')
})
test('the banner words say the web too, each sentence in ONE named constant (Sat 19 Dec 2026)', () => {
  assert.equal(BANNER_SENTENCE_ONE, 'Now on iPhone, Android and Web.')
  assert.equal(BANNER_SENTENCE_TWO, 'First two weeks FREE.')
  // the component reads the constants, it does not carry a copy of the words
  const piece = read('components/site/AndroidBanner.tsx')
  assert.match(piece, /\{BANNER_SENTENCE_ONE\}/)
  assert.match(piece, /\{BANNER_SENTENCE_TWO\}/)
  assert.doesNotMatch(piece.replace(/\/\*[\s\S]*?\*\//g, ''), /Now on iPhone/)
})
test('the banner is one still line: no animation, no repeated copies, a space between its two sentences (Arnav, 19 Dec 2026)', () => {
  const piece = read('components/site/AndroidBanner.tsx').replace(/\/\*[\s\S]*?\*\//g, '')
  assert.equal(piece.match(/\{BANNER_SENTENCE_ONE\}/g).length, 1)
  assert.match(piece, /\{BANNER_SENTENCE_ONE\}<\/span>\{' '\}/)
  const sheet = rules(read('app/store-switch.css')).filter(r => r.selectors.some(s => /\.ab(-|\b)/.test(s)))
  assert.ok(sheet.length > 3, 'the banner rules are read')
  for (const r of sheet) assert.equal(r.decls.animation, undefined, r.selectors.join())
})
test('the sheet really hides the free-weeks classes: Android and scripts-off lose the body lines, iPhone, iPad and a computer keep them', () => {
  const sheet = rules()
  // the banner's second sentence: only iOS keeps it
  assert.equal(hiddenFor('ios', ['sw-ios-only'], sheet), false)
  for (const d of ['android', 'other', null]) assert.equal(hiddenFor(d, ['sw-ios-only'], sheet), true, `sw-ios-only, ${d}`)
  // every other free-weeks line: shown only once the script has said iPhone/iPad or computer.
  // Android loses it, and so does a browser with scripts off (we cannot tell it is not an Android phone).
  assert.equal(freeLineClass(false), 'sw-not-android')
  assert.equal(freeLineClass(true), undefined)
  for (const d of ['android', null]) assert.equal(hiddenFor(d, ['sw-not-android'], sheet), true, `sw-not-android, ${d}`)
  for (const d of ['ios', 'other']) assert.equal(hiddenFor(d, ['sw-not-android'], sheet), false, `sw-not-android, ${d}`)
})

test('a computer reads the iPhone and iPad line, an iPhone the plain one, never both (Kush, 16 Dec)', () => {
  const sheet = rules()
  assert.equal(COMPUTER_FREE_LINE, 'On iPhone and iPad: first two weeks are free.')
  const piece = read('components/site/FreeWeeksLine.tsx')
  assert.match(piece, /className="sw-ios">\{plain\}/)
  assert.match(piece, /className="sw-all">\{COMPUTER_FREE_LINE\}/)
  assert.deepEqual(['ios', 'other'].map(d => [hiddenFor(d, ['sw-ios'], sheet), hiddenFor(d, ['sw-all'], sheet)]), [[false, true], [true, false]])
  for (const f of ['components/home/HomeLanding.tsx', 'components/pricing/PricingCard.tsx']) assert.match(read(f), /<FreeWeeksLine plain=/)
})

// Every visible free-weeks line must obey the switch. Scan the source for the words; each hit must be
// a known, gated line. A new line that promises free weeks and is not gated fails here.
const PROMISE = /(first (two )?(weeks?|month)|two free weeks|2 weeks free|weeks? free|free weeks|free month)/i
const stripComments = text =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '))
    .replace(/(^|[\s;{(])\/\/[^\n]*/g, (m, p) => p)
const listSource = () => {
  const root = new URL('..', import.meta.url).pathname
  const out = []
  const walk = dir => {
    for (const name of readdirSync(dir)) {
      if (['node_modules', '.next', '.git', 'tests', 'public', 'content', 'scripts'].includes(name)) continue
      const p = join(dir, name)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(tsx?|mjs)$/.test(name)) out.push(p.slice(root.length))
    }
  }
  ;['app', 'components', 'lib'].forEach(d => walk(root + d))
  return out
}
test('every visible free-weeks line obeys ANDROID_FREE_WEEKS_LIVE (the Home line, the founding line, the Pricing card, any new one)', () => {
  const problems = []
  const files = listSource()
  // the old waitlist sections are not rendered anywhere; prove it, then skip them
  const outside = files.filter(f => !f.startsWith('components/waitlist/'))
  const imported = new Set(outside.flatMap(f => [...read(f).matchAll(/components\/waitlist\/(\w+)'/g)].map(m => m[1])))
  assert.deepEqual([...imported].sort(), ['AppStoreBadge', 'NewsletterJoin'], 'a waitlist section is rendered: scan it')
  for (const f of files) {
    if (f === 'lib/legalContent.ts') continue // the legal words are reviewed by people, see the PR's merge condition
    if (f.startsWith('components/waitlist/')) continue
    const lines = stripComments(read(f)).split('\n')
    lines.forEach((line, i) => {
      if (!PROMISE.test(line)) return
      const near = lines.slice(Math.max(0, i - 4), i + 1).join('\n')
      const where = `${f}:${i + 1} ${line.trim().slice(0, 70)}`
      if (f === 'lib/banner.ts') return // the banner's sentence: gated by secondSentenceClass (tests above)
      if (f === 'components/site/FreeWeeksLine.tsx') return // drawn only inside a gated parent (Home and Pricing, checked below)
      if (f === 'app/pricing/page.tsx') return // the page description cannot change per visitor: the PR's merge condition covers it
      if (f === 'components/home/HomeLanding.tsx' || f === 'components/pricing/PricingCard.tsx') {
        if (!/freeLineClass\(ANDROID_FREE_WEEKS_LIVE\)/.test(near)) problems.push(`not gated: ${where}`)
        return
      }
      if (f === 'lib/landing-copy.ts') {
        const name = lines.slice(0, i + 1).join('\n').match(/export const (\w+)(?![\s\S]*export const)/)?.[1]
        if (name === 'HERO_FINE') {
          const home = stripComments(read('components/home/HomeLanding.tsx'))
          if (!/freeLineClass\(ANDROID_FREE_WEEKS_LIVE\)[^\n]*\n[\s\S]{0,120}HERO_FINE\.free/.test(home)) problems.push(`HERO_FINE line is shown without the gate: ${where}`)
        } else if (outside.some(o => o !== f && new RegExp(`\\b${name}\\b`).test(stripComments(read(o))))) {
          problems.push(`${name} promises free weeks and is now used, ungated: ${where}`)
        }
        return
      }
      problems.push(`unknown free-weeks line, gate it with freeLineClass and list it here: ${where}`)
    })
  }
  assert.deepEqual(problems, [])
})

test('Home\'s "2 WEEKS FREE" is grouped with Apple\'s badge: beside it on iPhone and iPad, under it on a computer, gone for Android while the switch is false', () => {
  const sheet = rules()
  assert.equal(hiddenFor('android', ['sw-apple-free'], sheet), true)
  for (const d of ['ios', 'other', null]) assert.equal(hiddenFor(d, ['sw-apple-free'], sheet), false, String(d)) // (its link carries sw-not-android, so scripts off still hides the link)
  const base = sheet.find(r => r.selectors.includes('.sw-apple-free'))
  assert.equal(base.decls['flex-direction'], 'column', 'a computer (and no script): under the badge')
  const ios = sheet.find(r => r.selectors.includes("html[data-device='ios'] .sw-apple-free"))
  assert.equal(ios.decls['flex-direction'], 'row', 'iPhone and iPad: beside the badge')
  // the link really is inside that group in the Home source, and only while the switch is false
  const home = read('components/home/HomeLanding.tsx')
  assert.match(home, /afterApple=\{ANDROID_FREE_WEEKS_LIVE \? undefined : freeLink\}/)
  assert.match(read('components/site/StoreBadges.tsx'), /<span className="sw-apple-free">/)
})
