'use client'
import { HyperText } from '@/components/ui/hyper-text'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/SectionHeading'

const ease = [0.22, 1, 0.36, 1] as const

const slides = [
  {
    image: '/products/artize-switches.png',
    label: 'Artize modular',
    title: 'Beautifully built, down to the last connection.',
  },
  {
    image: '/products/atrio-magnetic.png',
    label: 'Atrio smart magnetic',
    title: 'Light that clicks into place.',
  },
  {
    image: '/products/coin-led.png',
    label: 'Light, thoughtfully made',
    title: 'Come home to a better glow.',
  },
]

export function Hero() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [reduce])

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  })

  const slide = slides[active]

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[620px] w-[60%] bg-[radial-gradient(ellipse_at_70%_30%,rgb(227_30_36/0.07),transparent_60%)]"
      />
      <div className="relative container-page grid items-center gap-14 pt-10 pb-14 lg:grid-cols-[1fr_1.05fr] lg:pt-14 lg:pb-16">
        <div>
          <motion.div {...fade(0)}>
            <Eyebrow>Made for the way home feels</Eyebrow>
          </motion.div>

          <h1 className="mt-7 text-[clamp(76px,12.5vw,168px)] leading-[0.78] font-extrabold tracking-[-0.035em]">
            <motion.span {...fade(0.1)} className="block">
              <HyperText text="TRUE" />
            </motion.span>
            <motion.span {...fade(0.2)} className="block whitespace-nowrap text-stone">
              <HyperText text="CURRENT" />
              <span className="text-coin">.</span>
            </motion.span>
          </h1>

          <motion.p {...fade(0.3)} className="mt-8 max-w-sm text-base leading-relaxed text-body">
            Precision switches, sockets &amp; lighting for homes built to last generations.
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-9 flex flex-wrap items-center gap-6">
            <Button href="/products">Explore our range</Button>
            <Button href="/about" variant="ghost">
              Discover Coin
            </Button>
          </motion.div>

          <motion.div
            {...fade(0.5)}
            className="mt-12 flex items-center gap-3 text-[11px] font-semibold text-body"
          >
            <ShieldCheck className="size-4 text-coin" />
            <span className="flex items-center gap-2">
              ISI <i className="size-1 rounded-full bg-coin" /> ISO{' '}
              <i className="size-1 rounded-full bg-coin" /> CE
            </span>
            <span className="text-muted">Quality you can trust</span>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="relative mr-4 sm:mr-10"
        >
          <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-line shadow-lift studio">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={slide.image}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.image}
                  alt={slide.label}
                  fill
                  priority={active === 0}
                  sizes="(max-width: 1024px) 90vw, 600px"
                  className="object-contain p-[9%] pb-[18%] mix-blend-multiply"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute top-5 left-6 flex items-center gap-3 text-[11px] font-bold">
              {slides.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show ${s.label}`}
                  className={i === active ? 'text-ink' : 'text-muted hover:text-ink'}
                >
                  0{i + 1}
                </button>
              ))}
              <span className="relative h-px w-14 bg-line">
                <motion.span
                  key={active}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduce ? 0 : 5, ease: 'linear' }}
                  className="absolute inset-0 origin-left bg-coin"
                />
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/90 to-transparent px-6 pt-16 pb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <p className="eyebrow text-[9px] text-coin">{slide.label}</p>
                  <p className="mt-2 max-w-xs font-display text-3xl leading-[0.95] font-bold uppercase">
                    {slide.title}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute -top-6 -right-4 grid size-24 place-items-center rounded-full border border-line bg-white text-center shadow-soft sm:-right-8">
            <span>
              <span className="block eyebrow text-[7px] text-muted">Crafting since</span>
              <span className="block font-display text-3xl leading-none font-extrabold">
                35<span className="text-coin">+</span>
              </span>
              <span className="block eyebrow text-[7px] text-muted">Years</span>
            </span>
          </div>

          <div className="absolute -right-4 bottom-8 hidden w-40 rotate-[-4deg] overflow-hidden rounded-xl border border-line bg-white shadow-lift sm:-right-10 sm:block">
            <div className="relative aspect-square animate-float studio">
              <Image
                src="/products/atrio-magnetic.png"
                alt="Atrio Halo 360 track light"
                fill
                sizes="160px"
                className="object-contain p-3 mix-blend-multiply"
              />
            </div>
            <p className="border-t border-line px-3 py-2 text-[10px] font-semibold">
              Atrio · <span className="text-muted">Halo 360</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
