'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { ease } from './ease'

export function StaggerGroup({
  children,
  className,
  as = 'div',
  stagger = 0.08,
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'ul' | 'ol'
  stagger?: number
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? 'show' : 'hidden'}
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Tag>
  )
}

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export function StaggerItem({
  children,
  className,
  as = 'div',
  ...rest
}: { as?: 'div' | 'li' } & HTMLMotionProps<'div'>) {
  const Tag = (as === 'li' ? motion.li : motion.div) as typeof motion.div
  return (
    <Tag className={className} variants={staggerItem} {...rest}>
      {children}
    </Tag>
  )
}
