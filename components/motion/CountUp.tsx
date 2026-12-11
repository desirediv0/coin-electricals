'use client'

import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  value?: number
  text?: string
  suffix?: string
  label: string
  plain?: boolean
}

export function CountUp({ value = 0, text, suffix = '', label, plain }: CountUpProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce || text) return
    const controls = animate(plain ? value - 40 : 0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, value, plain, text])

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span className="font-display text-4xl leading-none font-bold tabular-nums md:text-5xl">
        {text ?? display}
        <span className="text-coin">{suffix}</span>
      </span>
      <span className="text-[11px] text-body">{label}</span>
    </div>
  )
}
