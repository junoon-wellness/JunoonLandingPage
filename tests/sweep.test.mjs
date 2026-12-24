// The landing sweep of 22 Dec 2026: the founding offer's end date, the words
// members read, and the font addresses.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
import { loadPage, UA } from './helpers.mjs'
import { read, rules } from './css.mjs'
import * as copy from '../lib/landing-copy.ts'

const ROOT = new URL('..', import.meta.url).pathname
const stripComments = text =>
  text.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[\s;{(])\/\/[^\n]*/g, (m, p) => p)

/** Every source file a page can render: what app/ imports, and what those import. */
function rendered() {
  const seen = new Set()
  const walk = dir => {
    for (const name of readdirSync(join(ROOT, dir))) {
      const p = join(dir, name)
      if (statSync(join(ROOT, p)).isDirectory()) walk(p)
      else if (/\.tsx?$/.test(name)) visit(p)
    }
  }
  const visit = file => {
    if (seen.has(file)) return
    seen.add(file)
    for (const m of stripComments(read(file)).matchAll(/(?:from|import)\s+['"]((?:@\/|\.)[^'"]+)['"]/g)) {
      const base = m[1].startsWith('@/') ? m[1].slice(2) : normalize(join(dirname(file), m[1]))
      const hit = ['.ts', '.tsx', '/index.ts', '/index.tsx', ''].map(e => base + e).find(p => /\.tsx?$/.test(p) && existsSync(join(ROOT, p)))
      if (hit) visit(hit)
    }
  }
  walk('app')
  return [...seen]
}

// ── The founding offer (B1) ───────────────────────────────────────────────
const at = now => loadPage({ ua: UA.mac, now }).attrs['data-founding']

test('the offer shows on 1 March 2027 in New York, to the last second', () => {
  assert.equal(copy.FOUNDING_LAST_DAY, '2027-03-01')
  assert.equal(copy.FOUNDING_DATE_WORDS, '1 March 2027')
  for (const t of ['2026-12-24T12:00:00-05:00', '2027-01-01T00:00:00-05:00', '2027-03-01T00:00:00-05:00', '2027-03-01T23:59:59-05:00']) {
    assert.equal(at(t), 'on', t)
    assert.equal(copy.foundingOpen(Date.parse(t)), true, t)
  }
})
test('the offer is gone on 2 March 2027 in New York, from the first second', () => {
  for (const t of ['2027-03-02T00:00:00-05:00', '2027-03-02T12:00:00-05:00', '2027-07-01T00:00:00Z']) {
    assert.equal(at(t), 'over', t)
    assert.equal(copy.foundingOpen(Date.parse(t)), false, t)
  }
})
test('the end is exactly a New York midnight', () => {
  const words = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', dateStyle: 'short', timeStyle: 'medium' }).format(copy.FOUNDING_ENDS_AT)
  assert.equal(words, '3/2/27, 12:00:00 AM')
})
test('a page left open changes by itself when the date passes', () => {
  const page = loadPage({ ua: UA.mac, now: '2027-03-01T23:30:00-05:00' })
  assert.equal(page.attrs['data-founding'], 'on')
  page.at('2027-03-02T00:00:30-05:00')
  assert.equal(page.attrs['data-founding'], 'over')
})
test('the sheet: founding lines show only while the script says on; the plain words take their place', () => {
  const sheet = rules()
  const hide = sheet.find(r => r.selectors.includes("html:not([data-founding='on']) .fo-on"))
  assert.ok(hide, 'the hide rule exists (also with scripts off: no attribute)')
  assert.ok(hide.selectors.includes("html[data-founding='on'] .fo-over"))
  assert.match(hide.decls.display, /^none !important$/)
  assert.equal(copy.PLAIN_FREE_LINE, 'Your first two weeks are free.')
  assert.match(read('components/home/HomeLanding.tsx'), /<Founding after=\{<FreeWeeksLine plain=\{PLAIN_FREE_LINE\} \/>\}>/)
})
test('every founding line and the struck-out price sit inside <Founding>', () => {
  const FOUNDING = /\$4\.99|<s>\$8\.99|HERO_FINE\.(lead|rest)|FOUNDING_DATE_WORDS\}|FOUNDING_LINE|PRICING_FAQ\.after/
  for (const f of ['components/home/HomeLanding.tsx', 'components/pricing/PricingCard.tsx', 'components/pricing/PricingQuestions.tsx']) {
    const code = stripComments(read(f))
    assert.match(code, FOUNDING, `${f} has a founding line`)
    const left = code.replace(/<Founding[\s\S]*?<\/Founding>/g, ' ').replace(/^import[\s\S]*?from [^\n]+$/gm, ' ')
    assert.doesNotMatch(left, FOUNDING, f)
  }
})

// ── The words members read (B2, B1) ───────────────────────────────────────
// Not checked here: the Privacy and Terms text (lib/legalContent.ts, changed only by people) and the
// article and class text pulled from the app (content/), which the pull script overwrites.
const BANNED = /\b(coach(es|ing)?|guides?|31 dec(ember)?|december 31|december 2026)\b/i

function strings(value, path, out) {
  if (typeof value === 'string') out.push([path, value])
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out)
  return out
}

test('no "coach", "guide" or "31 December" in the landing copy', () => {
  const found = strings(copy, 'copy', [])
    // paths to pictures are file names, and 'Guide' alone is the app's kind of article
    .filter(([path, s]) => !/\.src$/.test(path) && s !== 'Guide')
    .filter(([, s]) => BANNED.test(s))
  assert.deepEqual(found, [])
})

test('no "coach", "guide" or "31 December" written into any file a page renders', () => {
  const files = rendered().filter(f => f !== 'lib/legalContent.ts' && f !== 'lib/landing-copy.ts')
  assert.ok(files.includes('components/pricing/PricingCard.tsx') && files.includes('lib/meta.ts') && files.length > 30, `the walk found the site (${files.length})`)
  const found = []
  for (const f of files) {
    stripComments(read(f))
      .split('\n')
      .forEach((line, i) => {
        const words = line
          .replace(/^\s*import .*$/, '')
          .replace(/(['"`])\/[^'"`\s]*\1/g, '') // file and page addresses
          .replace(/'(coach|Guide)'/g, '') // an icon's id and an article kind
          .replace(/\bCOACH\b/g, '') // the copy block's code name
        if (BANNED.test(words)) found.push(`${f}:${i + 1} ${line.trim().slice(0, 80)}`)
      })
  }
  assert.deepEqual(found, [])
})

// ── Fonts (B3) ────────────────────────────────────────────────────────────
// The preload link and the style sheet wrote [ ] and , two different ways, so each font came down twice.
// A name that needs no escaping has only one spelling.
test('font preload addresses equal the CSS ones: every font name has one spelling, and exists', () => {
  const layout = read('app/layout.tsx')
  const used = [...layout.matchAll(/path: "\.\.\/public\/fonts\/([^"]+)"/g)].map(m => m[1])
  assert.equal(used.length, 5)
  const beta = [...read('public/beta/index.html').matchAll(/url\("\/fonts\/([^"]+)"\)/g)].map(m => m[1])
  assert.ok(beta.length >= 3)
  for (const name of [...used, ...beta, ...readdirSync(join(ROOT, 'public/fonts'))]) {
    assert.match(name, /^[A-Za-z0-9._-]+$/, name)
    assert.equal(encodeURIComponent(name), name)
    assert.ok(existsSync(join(ROOT, 'public/fonts', name)), name)
  }
})
