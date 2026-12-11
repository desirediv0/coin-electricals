'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

/** Moves children vertically as the element scrolls through the viewport. Off on touch / reduced motion. */
export function Parallax({
  children,
  className,
  speed = 60,
}: {
  children: React.ReactNode
  className?: string
  speed?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  useEffect(() => setFine(window.matchMedia('(pointer: fine)').matches), [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed])
  return (
    <motion.div ref={ref} style={{ y: reduce || !fine ? 0 : y }} className={className}>
      {children}
    </motion.div>
  )
}
