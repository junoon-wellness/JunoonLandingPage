// Shared by tests/*.test.mjs: runs the page's real head script (lib/siteScript.ts)
// inside node:vm against a pretend browser. Nothing here is a copy of the script.
import vm from 'node:vm'
import { buildSiteScript } from '../lib/siteScript.ts'

export const UA = {
  iphone:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  ipad:
    'Mozilla/5.0 (iPad; CPU OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  // iPadOS asks for desktop sites by default: its user agent says Macintosh.
  ipadSaysMac:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15',
  android:
    'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',
  mac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
  windows:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
}

/** A year-month-day (local time) as a Date class that answers "now" with that day. */
function fixedDate(ymd) {
  const [y, m, d] = ymd.split('-').map(Number)
  const RealDate = Date
  return class FakeDate extends RealDate {
    constructor(...a) {
      if (a.length) super(...a)
      else super(y, m - 1, d, 12, 0, 0)
    }
  }
}

/**
 * Loads one "page" in a pretend browser.
 *   ua, maxTouchPoints, today ('2026-12-20'), lastDay ('2027-01-14'),
 *   storage: 'ok' | 'blocked' | 'unavailable', stored: the closed flag already in storage.
 * Returns the <html> attributes, the storage, and a `click(target)` helper.
 */
export function loadPage({
  ua,
  maxTouchPoints = 0,
  today = '2026-12-20',
  lastDay = '2027-01-14',
  storage = 'ok',
  stored = {},
} = {}) {
  const attrs = {}
  const store = { ...stored }
  let handler = null
  const documentElement = {
    setAttribute: (k, v) => {
      attrs[k] = String(v)
    },
    getAttribute: k => (k in attrs ? attrs[k] : null),
  }
  const localStorage =
    storage === 'ok'
      ? {
          getItem: k => (k in store ? store[k] : null),
          setItem: (k, v) => {
            store[k] = String(v)
          },
        }
      : {
          getItem: () => {
            throw new Error('SecurityError: storage is blocked')
          },
          setItem: () => {
            throw new Error('SecurityError: storage is blocked')
          },
        }
  const window = {}
  if (storage === 'unavailable') {
    // the property itself throws, as some browsers do when cookies are blocked
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('SecurityError: the operation is insecure')
      },
    })
  } else window.localStorage = localStorage
  const navigator = ua === undefined ? {} : { userAgent: ua, maxTouchPoints }
  const context = vm.createContext({
    document: { documentElement, addEventListener: (type, fn) => type === 'click' && (handler = fn) },
    navigator,
    window,
    Date: fixedDate(today),
  })
  vm.runInContext(buildSiteScript(lastDay), context)
  return {
    attrs,
    store,
    /** A click on something; `closeButton: true` means the thing is, or sits inside, [data-banner-close]. */
    click: ({ closeButton }) =>
      handler({ target: { closest: sel => (closeButton && sel === '[data-banner-close]' ? {} : null) } }),
  }
}
