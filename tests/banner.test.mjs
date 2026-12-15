// LV5-090: the "Now on Android" banner: its close memory, its end date, and the
// free-weeks switch.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { loadPage, UA } from './helpers.mjs'
import { BANNER_CLOSED_KEY, bannerEnded } from '../lib/siteScript.ts'
import { bannerLine, secondSentenceClass } from '../lib/banner.ts'

const src = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const constants = src('lib/constants.ts')
const constant = name => constants.match(new RegExp(`export const ${name} = ([^\\n]+)`))?.[1]

// ── Close memory ──────────────────────────────────────────────────────────
test('a first visit shows the banner (nothing closed, nothing stored)', () => {
  const page = loadPage({ ua: UA.mac })
  assert.equal(page.attrs['data-banner'], undefined)
})
test('pressing close hides it and remembers that in this browser', () => {
  const page = loadPage({ ua: UA.mac })
  page.click({ closeButton: true })
  assert.equal(page.attrs['data-banner'], 'closed')
  assert.equal(page.store[BANNER_CLOSED_KEY], '1')
})
test('a click anywhere else does not close it', () => {
  const page = loadPage({ ua: UA.mac })
  page.click({ closeButton: false })
  assert.equal(page.attrs['data-banner'], undefined)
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
    assert.equal(page.attrs['data-banner'], undefined)
    page.click({ closeButton: true })
    assert.equal(page.attrs['data-banner'], 'closed')
  }
})
test('the sheet hides a closed or ended banner', () => {
  const css = src('app/store-switch.css')
  assert.match(css, /html\[data-banner='closed'\] \.ab,\s*html\[data-banner='ended'\] \.ab \{\s*display: none;/)
})

// ── The end date ──────────────────────────────────────────────────────────
test('the end date is ONE constant, set to 2027-01-14 for now', () => {
  assert.equal(constant('ANDROID_BANNER_LAST_DAY'), "'2027-01-14'")
  // no second copy of any January 2027 date anywhere in the site's code
  const hits = []
  const walk = dir => {
    for (const name of readdirSync(dir)) {
      if (['node_modules', '.next', '.git', 'tests', 'content', 'public'].includes(name)) continue
      const p = join(dir, name)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(tsx?|mjs|css)$/.test(name) && /2027-01-1\d/.test(readFileSync(p, 'utf8'))) hits.push(p)
    }
  }
  walk(new URL('..', import.meta.url).pathname)
  assert.deepEqual(hits.map(h => h.split('/').pop()), ['constants.ts'])
})
test('the banner shows on its last day and is gone the day after', () => {
  assert.equal(loadPage({ ua: UA.mac, today: '2027-01-14', lastDay: '2027-01-14' }).attrs['data-banner'], undefined)
  assert.equal(loadPage({ ua: UA.mac, today: '2027-01-15', lastDay: '2027-01-14' }).attrs['data-banner'], 'ended')
  assert.equal(loadPage({ ua: UA.mac, today: '2027-03-01', lastDay: '2027-01-14' }).attrs['data-banner'], 'ended')
})
test('the same rule, as the server uses it when it builds the page', () => {
  assert.equal(bannerEnded('2027-01-14', '2027-01-14'), false)
  assert.equal(bannerEnded('2027-01-15', '2027-01-14'), true)
})
test('the layout feeds the script the constant, and the banner renders from the same one', () => {
  assert.match(src('app/layout.tsx'), /buildSiteScript\(ANDROID_BANNER_LAST_DAY\)/)
  assert.match(src('components/site/AndroidBanner.tsx'), /bannerEnded\(today, ANDROID_BANNER_LAST_DAY\)/)
})

// ── The free-weeks switch ─────────────────────────────────────────────────
test('ANDROID_FREE_WEEKS_LIVE ships false', () => {
  assert.equal(constant('ANDROID_FREE_WEEKS_LIVE'), 'false')
})
test('switch false: only an iPhone or iPad reads the second sentence', () => {
  assert.equal(secondSentenceClass(false), 'sw-ios-only')
  assert.equal(bannerLine(false, 'ios'), 'Now on iPhone and Android. Your first two weeks are free.')
  assert.equal(bannerLine(false, 'android'), 'Now on iPhone and Android.')
  assert.equal(bannerLine(false, 'other'), 'Now on iPhone and Android.')
})
test('switch true: everyone reads both sentences', () => {
  assert.equal(secondSentenceClass(true), undefined)
  for (const d of ['ios', 'android', 'other']) {
    assert.equal(bannerLine(true, d), 'Now on iPhone and Android. Your first two weeks are free.')
  }
})
test('the banner and the sheet use that class: iOS keeps it, everyone else loses it', () => {
  assert.match(src('components/site/AndroidBanner.tsx'), /secondSentenceClass\(ANDROID_FREE_WEEKS_LIVE\)/)
  assert.match(src('app/store-switch.css'), /html:not\(\[data-device='ios'\]\) \.sw-ios-only/)
})
test('no other Android free-weeks promise on the site unless it reads the switch', () => {
  // words promising free weeks to Android sit only where the switch governs them
  const walk = dir =>
    readdirSync(dir).flatMap(name => {
      if (['node_modules', '.next', '.git', 'tests', 'public', 'content'].includes(name)) return []
      const p = join(dir, name)
      return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|mjs)$/.test(name) ? [p] : []
    })
  const offenders = walk(new URL('..', import.meta.url).pathname).filter(p => {
    const text = readFileSync(p, 'utf8')
    return /Android[^\n]{0,80}(free weeks|first two weeks are free|first two weeks)/i.test(text) && !/ANDROID_FREE_WEEKS_LIVE|lib\/banner\.ts/.test(text)
  })
  assert.deepEqual(offenders, [])
})
