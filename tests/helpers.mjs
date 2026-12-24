// Shared by tests/*.test.mjs: runs the page's real head script (lib/siteScript.ts)
// inside node:vm against a pretend browser. Nothing here is a copy of the script.
import vm from 'node:vm'
import { buildSiteScript } from '../lib/siteScript.ts'
import { FOUNDING_ENDS_AT } from '../lib/landing-copy.ts'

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

/** A Date class (and Date.now) that answer "now" from a clock the test can move. */
function clockedDate(clock) {
  const RealDate = Date
  return class ClockDate extends RealDate {
    constructor(...a) {
      if (a.length) super(...a)
      else super(clock.t)
    }
    static now() {
      return clock.t
    }
  }
}

/**
 * Loads one "page" in a pretend browser.
 *   ua, maxTouchPoints, now (an ISO instant, '2026-12-20T17:00:00Z'), lastDay ('2027-01-14'),
 *   storage: 'ok' | 'blocked' | 'unavailable', stored: the closed flag already in storage.
 * Returns the <html> attributes, the storage, `click`, and `at(iso)` which moves the clock,
 * runs the page's pending timers and fires "page shown again", as a tab left open would.
 */
export function loadPage({
  ua,
  maxTouchPoints = 0,
  now = '2026-12-20T17:00:00Z',
  lastDay = '2027-01-14',
  foundingEndsAt = FOUNDING_ENDS_AT,
  storage = 'ok',
  stored = {},
} = {}) {
  const attrs = {}
  const store = { ...stored }
  const clock = { t: Date.parse(now) }
  let clickHandler = null
  const shownHandlers = []
  let timers = []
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
    document: {
      documentElement,
      addEventListener: (type, fn) => {
        if (type === 'click') clickHandler = fn
        if (type === 'visibilitychange') shownHandlers.push(fn)
      },
    },
    navigator,
    window,
    Date: clockedDate(clock),
    setTimeout: (fn, ms) => timers.push({ fn, ms }),
  })
  vm.runInContext(buildSiteScript(lastDay, foundingEndsAt), context)
  return {
    attrs,
    store,
    /** The longest wait the page asked for, ms (it re-checks the end at least hourly). */
    get longestWait() {
      return Math.max(0, ...timers.map(t => t.ms))
    },
    /** A click on something; `closeButton: true` means the thing is, or sits inside, [data-banner-close]. */
    click: ({ closeButton }) =>
      clickHandler({ target: { closest: sel => (closeButton && sel === '[data-banner-close]' ? {} : null) } }),
    /** The same tab, later: move the clock, run the timers it set, and show the page again. */
    at: iso => {
      clock.t = Date.parse(iso)
      const due = timers
      timers = []
      due.forEach(t => t.fn())
      shownHandlers.forEach(fn => fn())
    },
  }
}
