#!/usr/bin/env node
/**
 * Refreshes content/videos.json from the app's public Library list (JV4-871).
 *
 *   node scripts/refresh-videos.mjs
 *
 * The app's endpoint is public and unauthenticated by design, so no key is
 * needed. It lists every published class, and each row carries the app's
 * SIGNED Mux playback id and its storage path. Neither may reach this site for
 * a locked class, so this script builds each locked row from an allowlist of
 * safe fields and never copies a row whole.
 *
 * What it writes:
 *   - The classes that play on the site today (every row in the current file
 *     without `locked: true`) are kept EXACTLY as they are, in their order:
 *     their public playback ids, `full` flags and words are not touched.
 *     A catalog row matches an open class by id, or else by its slug.
 *   - Every other catalog row is added after them, in the catalog's order, as
 *     `locked: true` with only: title, category, instructor, duration_seconds,
 *     thumbnail_url, description. No id, no playback id, no video_url, no tags.
 *
 * Category names follow the app's 7 chips (iOS PracticeScreens VideoCategory):
 * "Mobility & Pain Relief" shows as "Mobility" (JV4-401), and the one
 * "Goa Yoga" class sits under "Modern Yoga" (JV4-871). Teacher names are the
 * About page's names, as lib/videos.ts already uses ("Amman" -> "Amman Advaita").
 *
 * After writing, it checks its own output: every locked row holds only the
 * allowed keys, and no catalog playback id or video_url appears anywhere in a
 * locked row. Any failure exits non-zero and writes nothing.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ENDPOINT = 'https://app.junoonwellness.com/api/library/videos'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'videos.json')

const CATEGORIES = [
  'Meditation',
  'Intro Yoga',
  'Yoga for Women',
  'Pranayama',
  'Mobility',
  'Modern Yoga',
  'Education',
]
const CATEGORY_NAMES = {
  'Mobility & Pain Relief': 'Mobility',
  'Goa Yoga': 'Modern Yoga',
}
const TEACHER_NAMES = {
  Amman: 'Amman Advaita',
  Durva: 'Durva Aparna',
}
const LOCKED_KEYS = [
  'title',
  'category',
  'instructor',
  'duration_seconds',
  'thumbnail_url',
  'description',
  'locked',
]

const slug = t =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

function fail(msg) {
  console.error(`refresh-videos: ${msg}`)
  process.exit(1)
}

const res = await fetch(ENDPOINT, { headers: { accept: 'application/json' } })
if (!res.ok) fail(`${ENDPOINT} answered ${res.status}`)
const catalog = (await res.json()).videos
if (!Array.isArray(catalog) || catalog.length === 0) fail('the catalog has no videos')

const current = JSON.parse(readFileSync(OUT, 'utf8'))
const open = current.videos.filter(v => v.locked !== true)
const openIds = new Set(open.map(v => v.id).filter(Boolean))
const openSlugs = new Set(open.map(v => slug(v.title)))

const locked = []
for (const row of catalog) {
  if (openIds.has(row.id) || openSlugs.has(slug(row.title))) continue
  const category = CATEGORY_NAMES[row.category] ?? row.category
  if (!CATEGORIES.includes(category)) fail(`"${row.title}" has an unknown category "${row.category}"`)
  const instructor = TEACHER_NAMES[row.instructor?.trim()] ?? row.instructor?.trim()
  if (!instructor) fail(`"${row.title}" has no teacher`)
  // The allowlist: a new field on the endpoint can never reach the site by accident.
  locked.push({
    title: row.title.trim(),
    category,
    instructor,
    duration_seconds: row.duration_seconds,
    thumbnail_url: row.thumbnail_url,
    description: row.description?.trim() || null,
    locked: true,
  })
}

const matchedOpen = catalog.filter(r => openIds.has(r.id) || openSlugs.has(slug(r.title))).length
if (matchedOpen !== open.length)
  fail(`matched ${matchedOpen} of the ${open.length} open classes in the catalog; check by hand`)

// Self-check before writing.
const secrets = catalog.flatMap(r => [r.mux_playback_id, r.video_url, r.id]).filter(Boolean)
for (const row of locked) {
  const extra = Object.keys(row).filter(k => !LOCKED_KEYS.includes(k))
  if (extra.length) fail(`"${row.title}" carries ${extra.join(', ')}`)
  const text = JSON.stringify(row)
  if (secrets.some(s => text.includes(s))) fail(`"${row.title}" carries a playback id, file path or id`)
}
const slugs = [...open, ...locked].map(v => slug(v.title))
const dup = slugs.find((s, i) => slugs.indexOf(s) !== i)
if (dup) fail(`two classes share the slug "${dup}"`)

const out = {
  snapshot_at: current.snapshot_at,
  catalog_read_at: new Date().toISOString().replace(/\.\d+Z$/, 'Z'),
  videos: [...open, ...locked],
}
writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n')
console.log(
  `refresh-videos: ${open.length} open kept as they were, ${locked.length} locked, ${out.videos.length} in all`
)
