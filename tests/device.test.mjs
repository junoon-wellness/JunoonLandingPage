// LV5-090: which store a visitor is shown. The page's head script picks one of
// three values and CSS does the rest (app/store-switch.css).
import test from 'node:test'
import assert from 'node:assert/strict'
import { loadPage, UA } from './helpers.mjs'

const device = opts => loadPage(opts).attrs['data-device']

test('an iPhone is ios (Apple only)', () => {
  assert.equal(device({ ua: UA.iphone, maxTouchPoints: 5 }), 'ios')
})
test('an iPad is ios', () => {
  assert.equal(device({ ua: UA.ipad, maxTouchPoints: 5 }), 'ios')
})
test('an iPad that says it is a Mac (touch screen) is ios', () => {
  assert.equal(device({ ua: UA.ipadSaysMac, maxTouchPoints: 5 }), 'ios')
})
test('an Android phone is android (Google only)', () => {
  assert.equal(device({ ua: UA.android, maxTouchPoints: 5 }), 'android')
})
test('a Mac computer (no touch screen) is other (both stores)', () => {
  assert.equal(device({ ua: UA.mac, maxTouchPoints: 0 }), 'other')
})
test('a Windows computer is other (both stores)', () => {
  assert.equal(device({ ua: UA.windows, maxTouchPoints: 0 }), 'other')
})
test('no user agent at all is other (both stores), and nothing throws', () => {
  assert.equal(device({ ua: undefined }), 'other')
})

// What the sheet does with those values, read from the real sheet and the real components.
import { buttons, hiddenFor, read, rules, url } from './css.mjs'

const APP = url('APP_STORE_URL')
const PLAY = url('PLAY_STORE_URL')
const SIGNUP = read('components/library/ClassBlock.tsx').match(/export const APP_URL = ["']([^"']+)["']/)[1]
const visible = (device, from) =>
  buttons()
    .filter(b => (from ? from.includes(b.from) : true))
    .filter(b => !hiddenFor(device, b.classes))
    .map(b => b.href)
    .sort()

test('the sheet\'s hide rule really says display: none (removing it exposes every button)', () => {
  const sheet = rules()
  const hide = sheet.find(r => r.selectors.some(s => s.includes('.sw-google')))
  assert.ok(hide, 'the hide rule exists')
  assert.match(hide.decls.display, /^none !important$/)
})
test('the buttons are what we think: URLs are the store pages, and every button carries a switch class', () => {
  assert.match(APP, /^https:\/\/apps\.apple\.com\//)
  assert.match(PLAY, /^https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.junoonwellness\.android$/)
  const all = buttons()
  // top bar and class buttons (StoreLink): three links; the banner: one per phone store (a computer has none); two badges
  assert.equal(all.filter(b => b.from === 'StoreLink').length, 3)
  assert.equal(all.filter(b => b.from === 'AndroidBanner').length, 2)
  assert.equal(all.filter(b => b.from === 'GooglePlayBadge' || b.from === 'AppStoreBadge').length, 2)
})
test('single buttons (top bar, class buttons, banner): iPhone and iPad see ONLY the App Store, Android ONLY Google Play; a computer or no script gets the web sign-up, and no button on the banner', () => {
  for (const from of [['StoreLink'], ['AndroidBanner']]) {
    assert.deepEqual(visible('ios', from), [APP], `${from} on ios`)
    assert.deepEqual(visible('android', from), [PLAY], `${from} on android`)
    // landing sweep R9 (22 Dec 2026): "Join" on a computer opens the web sign-up, not the badge row
    const computer = from[0] === 'AndroidBanner' ? [] : [SIGNUP]
    assert.deepEqual(visible('other', from), computer, `${from} on a computer`)
    assert.deepEqual(visible(null, from), computer, `${from} with no script`)
  }
})
test('store badges (Home, Pricing): Apple on iPhone and iPad, Google on Android, both on a computer or with no script', () => {
  const badges = ['AppStoreBadge', 'GooglePlayBadge']
  assert.deepEqual(visible('ios', badges), [APP])
  assert.deepEqual(visible('android', badges), [PLAY])
  assert.deepEqual(visible('other', badges), [APP, PLAY].sort())
  assert.deepEqual(visible(null, badges), [APP, PLAY].sort())
})

// Sat 19 Dec 2026: the web app's way in. A computer (and a browser with no script) sees
// "Use it in your browser" beside the two store buttons; phones keep their one store button.
import { WEB_LINK_WORDS } from '../lib/banner.ts'
const WEB = read('components/library/ClassBlock.tsx').match(/export const APP_URL = ["']([^"']+)["']/)[1]

test('the web link: one link, opening the web app (the APP_URL the library already uses), words in one constant', () => {
  assert.equal(WEB, 'https://app.junoonwellness.com/web/join')
  assert.equal(WEB_LINK_WORDS, 'Use it in your browser')
  assert.equal(buttons().filter(b => b.from === 'WebLink').length, 1)
  const piece = read('components/site/WebLink.tsx')
  assert.match(piece, /import \{ APP_URL \} from '@\/components\/library\/ClassBlock'/)
  assert.match(piece, /\{WEB_LINK_WORDS\}/)
  assert.doesNotMatch(read('components/site/WebLink.tsx'), /https?:\/\//)
})
test('the web link: a computer and a browser with no script see it; an iPhone, an iPad and an Android phone do not', () => {
  assert.deepEqual(visible('other', ['WebLink']), [WEB])
  assert.deepEqual(visible(null, ['WebLink']), [WEB])
  assert.deepEqual(visible('ios', ['WebLink']), [])
  assert.deepEqual(visible('android', ['WebLink']), [])
})
test('the web link, through the real head script: each device ends up with the right set of links on Home', () => {
  const home = read('components/home/HomeLanding.tsx')
  assert.match(home, /<WebLink \/>/)
  const seen = ua => {
    const d = loadPage(ua).attrs['data-device']
    return { d, web: !hiddenFor(d, ['sw-all']) }
  }
  assert.deepEqual(seen({ ua: UA.mac, maxTouchPoints: 0 }), { d: 'other', web: true })
  assert.deepEqual(seen({ ua: UA.windows, maxTouchPoints: 0 }), { d: 'other', web: true })
  assert.deepEqual(seen({ ua: UA.iphone, maxTouchPoints: 5 }), { d: 'ios', web: false })
  assert.deepEqual(seen({ ua: UA.ipadSaysMac, maxTouchPoints: 5 }), { d: 'ios', web: false })
  assert.deepEqual(seen({ ua: UA.android, maxTouchPoints: 5 }), { d: 'android', web: false })
})
test('the web link has no free-weeks words, and the Pricing card and the closing band carry it (sweep R5, R2)', () => {
  assert.doesNotMatch(read('components/site/WebLink.tsx').replace(/\/\*[\s\S]*?\*\//g, '') + WEB_LINK_WORDS, /free|weeks|month/i)
  assert.match(read('components/pricing/PricingCard.tsx'), /<WebLink \/>/)
  assert.match(read('components/site/ClosingBand.tsx'), /<WebLink \/>/)
})
