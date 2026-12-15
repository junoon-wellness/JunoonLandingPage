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
import { buttons, hiddenFor, rules, url } from './css.mjs'

const APP = url('APP_STORE_URL')
const PLAY = url('PLAY_STORE_URL')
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
  // top bar and class buttons (StoreLink): three links; the banner: three; two badges
  assert.equal(all.filter(b => b.from === 'StoreLink').length, 3)
  assert.equal(all.filter(b => b.from === 'AndroidBanner').length, 3)
  assert.equal(all.filter(b => b.from === 'GooglePlayBadge' || b.from === 'AppStoreBadge').length, 2)
})
test('single buttons (top bar, class buttons, banner): iPhone and iPad see ONLY the App Store, Android ONLY Google Play, a computer or no script the Home store buttons', () => {
  for (const from of [['StoreLink'], ['AndroidBanner']]) {
    assert.deepEqual(visible('ios', from), [APP], `${from} on ios`)
    assert.deepEqual(visible('android', from), [PLAY], `${from} on android`)
    assert.deepEqual(visible('other', from), ['/#get'], `${from} on a computer`)
    assert.deepEqual(visible(null, from), ['/#get'], `${from} with no script`)
  }
})
test('store badges (Home, Pricing): Apple on iPhone and iPad, Google on Android, both on a computer or with no script', () => {
  const badges = ['AppStoreBadge', 'GooglePlayBadge']
  assert.deepEqual(visible('ios', badges), [APP])
  assert.deepEqual(visible('android', badges), [PLAY])
  assert.deepEqual(visible('other', badges), [APP, PLAY].sort())
  assert.deepEqual(visible(null, badges), [APP, PLAY].sort())
})
