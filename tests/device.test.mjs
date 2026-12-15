// LV5-090: which store a visitor is shown. The page's head script picks one of
// three values and CSS does the rest (app/store-switch.css).
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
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

// What CSS does with the three values. The rules live in one sheet; this holds
// the words that make each store disappear for the wrong visitor.
const css = readFileSync(new URL('../app/store-switch.css', import.meta.url), 'utf8')
test('the sheet hides Google from iOS, Apple from Android, and neither from a computer', () => {
  assert.match(css, /html\[data-device='ios'\] :is\(\.sw-and, \.sw-all, \.sw-google\)/)
  assert.match(css, /html\[data-device='android'\] :is\(\.sw-ios, \.sw-all, \.sw-apple\)/)
  // a computer, or no script: both badges stay; the single button shows its "all" link
  assert.match(css, /html:not\(\[data-device='ios'\]\):not\(\[data-device='android'\]\) :is\(\.sw-ios, \.sw-and\)/)
})
