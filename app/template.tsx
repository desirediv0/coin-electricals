'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { ease } from '@/components/motion/ease'

// Back/forward should restore the old position, not jump to the top.
let historyNav = false
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    historyNav = true
  })
}

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (historyNav) {
      historyNav = false
      return
    }
    if (window.location.hash) return
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }, [reduce])

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
    >
      {children}
    </motion.div>
  )
}
