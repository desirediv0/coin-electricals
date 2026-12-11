'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ease } from './ease'

type Direction = 'up' | 'down' | 'left' | 'right'

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: Direction
  distance?: number
}

const offset = (direction: Direction, d: number) =>
  ({ up: { y: d }, down: { y: -d }, left: { x: d }, right: { x: -d } })[direction]

export function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 28,
}: RevealProps) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, ...offset(direction, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
