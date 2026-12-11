'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'
import { ease } from '@/components/motion/ease'

type Story = { label: string; title: string; copy: string; image: string; alt: string }

/** Right-hand column of the sticky story split: each image scales in as it enters. */
export function StoryBlocks({ items }: { items: Story[] }) {
  const reduce = useReducedMotion()
  return (
    <div className="flex flex-col gap-6">
      {items.map((item) => (
        <article
          key={item.title}
          className="overflow-hidden rounded-xl border border-line bg-white"
        >
          <motion.div
            className="relative aspect-[16/10] overflow-hidden studio"
            initial={reduce ? false : { scale: 1.12, opacity: 0.4 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.1, ease }}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </motion.div>
          <div className="p-6">
            <p className="eyebrow text-[9px] text-coin">{item.label}</p>
            <h3 className="mt-2 text-3xl leading-[0.95] font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{item.copy}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

type Milestone = { year: string; title: string; copy: string }

/** Timeline whose red line draws itself as the section scrolls past. */
export function Timeline({ items }: { items: Milestone[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])
  const scale = reduce ? 1 : progress

  return (
    <div ref={ref} className="relative mt-10">
      {/* desktop: horizontal line */}
      <div className="absolute top-[7px] right-0 left-0 hidden h-0.5 bg-line md:block">
        <motion.div style={{ scaleX: scale }} className="h-full origin-left bg-coin" />
      </div>
      {/* mobile: vertical line */}
      <div className="absolute top-0 bottom-0 left-[7px] w-0.5 bg-line md:hidden">
        <motion.div style={{ scaleY: scale }} className="h-full origin-top bg-coin" />
      </div>

      <ol className="grid gap-8 md:grid-cols-5 md:gap-5">
        {items.map((m, i) => (
          <motion.li
            key={m.year}
            className="relative pl-9 md:pt-10 md:pl-0"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease }}
          >
            <span className="absolute top-0 left-0 size-4 rounded-full border-[3px] border-coin bg-white" />
            <span className="font-display text-4xl leading-none font-extrabold text-coin uppercase">
              {m.year}
            </span>
            <h3 className="mt-3 text-xl font-bold">{m.title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-body">{m.copy}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
