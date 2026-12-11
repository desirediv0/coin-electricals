'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ease } from './ease'
import { HyperText } from '@/components/ui/hyper-text'

type Line = { text: string; className?: string }

/** Headline whose words rise from a mask, line by line. */
export function TextReveal({
  lines,
  className,
  delay = 0,
  as: Tag = 'h1',
}: {
  lines: Line[]
  className?: string
  delay?: number
  as?: 'h1' | 'h2'
}) {
  const reduce = useReducedMotion()
  let index = 0
  return (
    <Tag className={className} aria-label={lines.map((l) => l.text).join(' ')}>
      {lines.map((line, li) => (
        <span
          key={li}
          aria-hidden="true"
          className={`flex flex-wrap gap-x-[0.2em] ${line.className ?? ''}`}
        >
          {line.text.split(' ').map((word, wi) => {
            const i = index++
            return (
              <span key={wi} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: delay + i * 0.06, ease }}
                >
                  <HyperText text={word} />
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
