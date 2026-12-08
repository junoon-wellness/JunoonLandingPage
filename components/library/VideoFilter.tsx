'use client'

import { Fragment, useState, type ReactNode } from 'react'

/**
 * The Videos tab's filters (JV4-871, option A, Arnav, Mon 7 Dec 2026: "A
 * approved"): the app's 7 category chips in a row, each with its count, and a
 * teacher dropdown beside them; under them "N of 40 classes" with a Clear
 * link once a filter is on; and an empty state when the two filters together
 * match nothing. The chips are the Articles tab's own .lb-chip, so both tabs
 * match. On a phone the chips swipe sideways and the dropdown sits under them.
 *
 * Every card arrives already rendered on the server (as `cards`), so the
 * first HTML holds all 40 and the page stays statically generated; this
 * only chooses which of them to show. It imports nothing from lib/videos, so
 * the class list is never bundled into the page's JavaScript.
 *
 * Each count follows the other filter, as in the mock-up: with a teacher
 * chosen, a category's count is that teacher's classes in it, and a chip at 0
 * is dimmed.
 */
export interface FilterCard {
  key: string
  category: string
  teacher: string
  node: ReactNode
}

const ALL = 'all'

export default function VideoFilter({
  categories,
  teachers,
  cards,
}: {
  categories: readonly string[]
  teachers: readonly string[]
  cards: FilterCard[]
}) {
  const [category, setCategory] = useState<string>(ALL)
  const [teacher, setTeacher] = useState<string>(ALL)

  const byTeacher = cards.filter(c => teacher === ALL || c.teacher === teacher)
  const byCategory = cards.filter(c => category === ALL || c.category === category)
  const shown = byTeacher.filter(c => category === ALL || c.category === category)
  const on = category !== ALL || teacher !== ALL

  function clear() {
    setCategory(ALL)
    setTeacher(ALL)
  }

  const chips = [
    { id: ALL, label: 'All', count: byTeacher.length },
    ...categories.map(c => ({
      id: c,
      label: c,
      count: byTeacher.filter(x => x.category === c).length,
    })),
  ]

  return (
    <>
      <div className="lb-vfilter-row">
        <div role="group" aria-label="Category" className="lb-chips lb-vfilter-chips">
          {chips.map(c => (
            <button
              key={c.id}
              type="button"
              className="lb-chip"
              aria-pressed={c.id === category}
              data-zero={c.count === 0 ? 'true' : undefined}
              onClick={() => setCategory(c.id)}
            >
              {c.label}
              <span className="lb-chip-count">{c.count}</span>
            </button>
          ))}
        </div>
        <span className="lb-select-wrap">
          <select
            className={teacher === ALL ? 'lb-select' : 'lb-select lb-select--on'}
            aria-label="Teacher"
            value={teacher}
            onChange={e => setTeacher(e.target.value)}
          >
            <option value={ALL}>All teachers</option>
            {teachers.map(t => (
              <option key={t} value={t}>
                {t} ({byCategory.filter(x => x.teacher === t).length})
              </option>
            ))}
          </select>
        </span>
      </div>
      <p className="lb-vfilter-count" aria-live="polite">
        {shown.length} of {cards.length} classes
        {on && (
          <button type="button" className="lb-vfilter-clear" onClick={clear}>
            Clear
          </button>
        )}
      </p>
      <div className="lb-grid">
        {shown.length > 0 ? (
          shown.map(c => <Fragment key={c.key}>{c.node}</Fragment>)
        ) : (
          <div className="lb-vfilter-empty">
            No classes match both filters.{' '}
            <button type="button" className="lb-chip" onClick={clear}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </>
  )
}
