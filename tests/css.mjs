// A small reader of app/store-switch.css and of the components' source, so the tests can
// answer "what does THIS visitor see?" from the real files, not from a copy of the rules.
import { readFileSync } from 'node:fs'

const root = new URL('..', import.meta.url)
export const read = path => readFileSync(new URL(path, root), 'utf8')

/** Split a selector list on the commas that are not inside brackets (the sheet writes :is(.a, .b)). */
function splitTop(text) {
  const parts = []
  let depth = 0
  let cur = ''
  for (const ch of text) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim())
      cur = ''
    } else cur += ch
  }
  parts.push(cur.trim())
  return parts.filter(Boolean)
}

/** Every simple `selector { declarations }` block in the sheet (comments removed). */
export function rules(css = read('app/store-switch.css')) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const out = []
  for (const m of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const decls = {}
    for (const d of m[2].split(';')) {
      const i = d.indexOf(':')
      if (i > 0) decls[d.slice(0, i).trim()] = d.slice(i + 1).trim()
    }
    out.push({ selectors: splitTop(m[1]), decls })
  }
  return out
}

/** Does `selector` (the shapes the sheet uses) match an element with these classes, on a page whose <html> has data-device=device (null = no attribute)? */
export function matches(selector, device, classes) {
  const m = selector.match(/^(html[^\s]*)\s+(.+)$/)
  if (!m) return false
  const [, htmlPart, target] = m
  for (const c of htmlPart.matchAll(/(:not\()?\[data-device='(\w+)'\]\)?/g)) {
    const positive = !c[1]
    if (positive !== (device === c[2])) return false
  }
  const wanted = target.startsWith(':is(') ? target.slice(4, -1).split(',').map(s => s.trim().slice(1)) : [target.slice(1)]
  return wanted.some(w => classes.includes(w))
}

/** Hidden by the sheet's `display: none` for this visitor and these classes? */
export function hiddenFor(device, classes, sheet = rules()) {
  return sheet.some(
    r => /^none\b/.test(r.decls.display ?? '') && r.selectors.some(s => matches(s, device, classes)),
  )
}

const constants = read('lib/constants.ts')
export const constant = name => constants.match(new RegExp(`export const ${name} = ([^\\n]+)`))?.[1]
export const url = name => constant(name)?.replace(/^'|'$/g, '')

/** The store buttons as the source writes them: [{ file, classes: [...], href }]. */
export function buttons() {
  const out = []
  // APP_URL (the web app) lives beside the library's class block, not in lib/constants.ts
  const appUrl = read('components/library/ClassBlock.tsx').match(/export const APP_URL = ["']([^"']+)["']/)?.[1]
  const resolve = h => (h === 'APP_URL' ? appUrl : /^[A-Z_]+$/.test(h) ? url(h) : h)
  const link = read('components/site/StoreLink.tsx')
  for (const m of link.matchAll(/<a href=\{(\w+)\}\s+className=\{`\$\{className\} (sw-\w+)`\}/g))
    out.push({ from: 'StoreLink', classes: [m[2]], href: resolve(m[1]) })
  for (const m of link.matchAll(/<Link href="([^"]+)"\s+className=\{`\$\{className\} (sw-\w+)`\}/g))
    out.push({ from: 'StoreLink', classes: [m[2]], href: m[1] })
  const banner = read('components/site/AndroidBanner.tsx')
  for (const m of banner.matchAll(/<a href=\{(\w+)\} className="ab-go (sw-\w+)"/g))
    out.push({ from: 'AndroidBanner', classes: [m[2]], href: resolve(m[1]) })
  for (const m of banner.matchAll(/<Link href="([^"]+)" className="ab-go (sw-\w+)"/g))
    out.push({ from: 'AndroidBanner', classes: [m[2]], href: m[1] })
  // the web link (a computer only): its href is the APP_URL constant that the library's class block exports
  const web = read('components/site/WebLink.tsx')
  const webClass = web.match(/<a href=\{APP_URL\} className="[^"]*?(sw-\w+)"/)?.[1]
  if (webClass) out.push({ from: 'WebLink', classes: [webClass], href: appUrl })
  // the two badges
  const google = read('components/site/GooglePlayBadge.tsx')
  const apple = read('components/waitlist/AppStoreBadge.tsx')
  const badges = read('components/site/StoreBadges.tsx')
  const gHref = google.match(/href=\{(\w+)\}/)?.[1]
  if (/sw-google/.test(google)) out.push({ from: 'GooglePlayBadge', classes: ['sw-google'], href: resolve(gHref) })
  const aHref = apple.match(/<a\s+href=\{(\w+)\}/)?.[1]
  const aClass = badges.match(/<AppStoreBadge[^>]*className="(sw-\w+)"/)?.[1]
  if (aClass) out.push({ from: 'AppStoreBadge', classes: [aClass], href: resolve(aHref) })
  return out
}
