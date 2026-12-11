'use client'

import { useInView, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const randomLetter = () => alphabet[Math.floor(Math.random() * alphabet.length)]

type HyperTextProps = {
  text: string
  /** Total scramble time in ms. */
  duration?: number
  className?: string
}

/**
 * Letters scramble and resolve left-to-right — every time the text scrolls into view and on hover.
 * Keeps the parent's font and size: the real text holds the layout, the scramble is drawn on top,
 * so there is no layout shift.
 */
export function HyperText({ text, duration = 800, className }: HyperTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { amount: 0.6 })
  const [display, setDisplay] = useState(text)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const run = useCallback(() => {
    if (reduce) return
    if (timer.current) clearInterval(timer.current)
    let progress = 0
    const step = 1 / 6
    timer.current = setInterval(
      () => {
        progress += step
        setDisplay(
          text
            .split('')
            .map((ch, i) => (i < progress || !/[a-z]/i.test(ch) ? ch : randomLetter()))
            .join(''),
        )
        if (progress >= text.length) {
          if (timer.current) clearInterval(timer.current)
          setDisplay(text)
        }
      },
      duration / (text.length * 6),
    )
  }, [text, duration, reduce])

  useEffect(() => {
    if (inView) run()
  }, [inView, run])

  useEffect(() => () => void (timer.current && clearInterval(timer.current)), [])

  return (
    <span ref={ref} onMouseEnter={run} className={cn('relative inline-block', className)}>
      <span className="invisible">{text}</span>
      <span aria-hidden="true" className="absolute inset-0 whitespace-nowrap">
        {display}
      </span>
    </span>
  )
}
