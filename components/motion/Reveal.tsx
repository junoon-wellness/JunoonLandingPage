'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'

/**
 * The page's one reveal primitive (spec §A3).
 *
 * SENT VISIBLE (landing sweep A5, 22 Dec 2026): the server HTML carries no
 * hidden state, so words never wait for the script. Once the script runs, a
 * block that is still BELOW the screen is set to its start position and plays
 * its entrance when it scrolls into view; a block already on screen is left
 * alone. The same pattern as components/home/InView.tsx; the CSS is in
 * app/sweep.css (`.jn-rv`).
 *
 * REDUCED MOTION: it never arms, so the final state just shows.
 */

const EASE = [0.22, 1, 0.36, 1] as const

export interface RevealProps {
  children: ReactNode
  /** Rendered element. */
  as?: ElementType
  /** Seconds. Use for hand-tuned staircases; prefer `<RevealGroup>` for lists. */
  delay?: number
  duration?: number
  /** Starting offset in px. y is the default direction. */
  y?: number
  x?: number
  /** Starting scale (LV5-032: the About bands settle from 0.96 → 1). */
  scale?: number
  /** Fraction of the element that must be visible before it fires. */
  amount?: number
  className?: string
  style?: CSSProperties
  id?: string
}

export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  duration = 0.7,
  y = 18,
  x = 0,
  scale = 1,
  amount = 0.2,
  className = '',
  style,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // already on screen (or above it): leave it as it was sent
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.dataset.rv = 'ready'
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          el.dataset.rv = 'in'
          io.disconnect()
        }
      },
      { threshold: amount, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      delete el.dataset.rv
    }
  }, [amount])

  return (
    <Tag
      ref={ref}
      id={id}
      className={`jn-reveal jn-rv ${className}`.trim()}
      style={
        {
          '--rv-x': `${x}px`,
          '--rv-y': `${y}px`,
          '--rv-s': scale,
          '--rv-t': `${duration}s`,
          '--rv-d': `${delay}s`,
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  )
}

/**
 * Staggered container. Children animate through the same variants, so the
 * delays live in one place rather than as hand-numbered `.delay-3` classes.
 */
export function RevealGroup({
  children,
  stagger = 0.09,
  delayChildren = 0,
  amount = 0.2,
  repeat = false,
  className = '',
  style,
}: {
  children: ReactNode
  stagger?: number
  delayChildren?: number
  amount?: number
  repeat?: boolean
  className?: string
  style?: CSSProperties
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: !repeat, amount, margin: '0px 0px -8% 0px' }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: stagger, delayChildren } },
      }}
    >
      {children}
    </motion.div>
  )
}

/** A child of `<RevealGroup>`. Timing comes from the parent. */
export function RevealItem({
  children,
  as = 'div',
  y = 16,
  x = 0,
  duration = 0.62,
  className = '',
  style,
}: {
  children: ReactNode
  as?: ElementType
  y?: number
  x?: number
  duration?: number
  className?: string
  style?: CSSProperties
}) {
  const MotionTag = motion[as as 'div']
  return (
    <MotionTag
      className={`jn-reveal ${className}`.trim()}
      style={style}
      variants={{
        hidden: { opacity: 0, y, x },
        shown: { opacity: 1, y: 0, x: 0, transition: { duration, ease: EASE } },
      }}
    >
      {children}
    </MotionTag>
  )
}

/**
 * A hairline that draws itself left-to-right as it enters view. Used above the
 * numbered rows in WhatWereBuilding and between the stat-band figures.
 */
export function DrawLine({
  vertical = false,
  delay = 0,
  duration = 0.8,
  className = '',
  style,
}: {
  vertical?: boolean
  delay?: number
  duration?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <motion.span
      aria-hidden="true"
      className={`jn-reveal ${className}`.trim()}
      style={{
        display: 'block',
        transformOrigin: vertical ? 'top' : 'left',
        ...style,
      }}
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, delay, ease: EASE }}
    />
  )
}
