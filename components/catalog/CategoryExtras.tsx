'use client'

import { motion, useReducedMotion } from 'framer-motion'
import {
  Cable,
  Cpu,
  Factory,
  Home,
  Lightbulb,
  Moon,
  Power,
  Spline,
  Store,
  Sun,
  Trees,
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { ease } from '@/components/motion/ease'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import { finishFilters, ProductImage } from '@/components/ProductImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/utils'

export function CategoryExtras({ slug }: { slug: string }) {
  if (slug === 'artize-switches') return <FinishShowcase />
  if (slug === 'plates') return <ModuleGuide />
  if (slug === 'atrio-magnetic-lights') return <AtrioExtras />
  if (slug === 'coin-led') return <LedApplications />
  return null
}

/* ---------- Artize: finish switcher ---------- */
const finishNotes: Record<string, string> = {
  White: 'Clean, bright and timeless — the everyday Artize look.',
  Metallic: 'A graphite tone for darker walls and modern interiors.',
  Fenny: 'A warm, soft neutral that sits quietly on any colour.',
  Wooden: 'Grain-inspired warmth for wood-panelled rooms.',
}

function FinishShowcase() {
  const [finish, setFinish] = useState('White')
  return (
    <section className="border-t border-line bg-soft py-12 md:py-16">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Plate finishes"
            title="One switch."
            muted="Four moods."
            copy="Pair any Artize switch with a plate in White, Metallic, Fenny or Wooden."
          />
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {Object.keys(finishFilters).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFinish(f)}
                aria-pressed={finish === f}
                className={cn(
                  'rounded-xl border p-2 text-left transition-all',
                  finish === f
                    ? 'border-coin bg-white shadow-soft'
                    : 'border-line hover:border-ink/25',
                )}
              >
                <ProductImage
                  src="/products/artize-switches.png"
                  alt=""
                  finish={f}
                  sizes="120px"
                  className="aspect-square rounded-lg"
                />
                <span className="mt-2 block px-1 text-xs font-semibold">{f}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 text-sm text-body" aria-live="polite">
            <strong className="text-ink">{finish}:</strong> {finishNotes[finish]}
          </p>
        </div>
        <Reveal direction="left">
          <ProductImage
            src="/products/artize-switches.png"
            alt={`Artize switch plate in ${finish} finish`}
            finish={finish}
            sizes="(max-width: 1024px) 100vw, 560px"
            className="aspect-square rounded-xl border border-line"
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Plates: module-size guide ---------- */
const moduleSizes = [
  { m: 1, cols: 1, rows: 1 },
  { m: 2, cols: 2, rows: 1 },
  { m: 3, cols: 3, rows: 1 },
  { m: 4, cols: 4, rows: 1 },
  { m: 6, cols: 3, rows: 2 },
  { m: 8, cols: 4, rows: 2 },
  { m: 12, cols: 6, rows: 2 },
  { m: 18, cols: 6, rows: 3 },
]

function ModuleGuide() {
  const [size, setSize] = useState(moduleSizes[4])
  return (
    <section className="border-t border-line bg-soft py-12 md:py-16">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Module size guide"
            title="From 1 to 18"
            muted="modules."
            copy="A module is one switch-width slot. Hover a size to see how the plate is laid out."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {moduleSizes.map((s) => (
              <button
                key={s.m}
                type="button"
                onMouseEnter={() => setSize(s)}
                onFocus={() => setSize(s)}
                onClick={() => setSize(s)}
                aria-pressed={size.m === s.m}
                className={cn(
                  'h-11 min-w-14 rounded-full border px-4 text-sm font-bold transition-colors',
                  size.m === s.m
                    ? 'border-coin bg-coin text-white'
                    : 'border-line bg-white hover:border-ink',
                )}
              >
                {s.m}M
              </button>
            ))}
          </div>
        </div>
        <div className="grid aspect-[4/3] place-items-center rounded-xl border border-line bg-white p-8">
          <motion.div
            layout
            transition={{ duration: 0.5, ease }}
            className="grid gap-1.5 rounded-xl border border-line bg-soft p-4 shadow-lift"
            style={{ gridTemplateColumns: `repeat(${size.cols}, 2.75rem)` }}
          >
            {Array.from({ length: size.cols * size.rows }).map((_, i) => (
              <motion.span
                key={`${size.m}-${i}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                className="h-16 rounded-md border border-line bg-white shadow-sm"
              />
            ))}
          </motion.div>
          <p className="mt-4 font-display text-2xl font-bold uppercase">{size.m} module plate</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- Atrio: how it works, app, CCT demo ---------- */
const atrioSteps = [
  {
    icon: Spline,
    title: 'Track',
    copy: 'AT-ST-20 surface/suspension or AT-TT-25 trimless — 1, 2 or 3 m, runs up to 50 m.',
  },
  { icon: Cpu, title: 'Smart driver', copy: 'MLD-02 feeds DC 42V — 100W or 200W, flicker-free.' },
  {
    icon: Cable,
    title: 'Corner & module',
    copy: 'TRC / TRS corners and TRL conductive modules carry power round every turn.',
  },
  {
    icon: Lightbulb,
    title: 'Lights',
    copy: 'Diffuser, Linia, Horizon and Halo 360 click on magnetically, anywhere on the track.',
  },
]

function kelvinToColor(k: number) {
  // 3000K warm amber → 6000K cool white.
  const t = (k - 3000) / 3000
  const r = Math.round(255 - t * 35)
  const g = Math.round(196 + t * 44)
  const b = Math.round(120 + t * 135)
  return `rgb(${r} ${g} ${b})`
}

function AtrioExtras() {
  const reduce = useReducedMotion()
  const [kelvin, setKelvin] = useState(4000)
  const [brightness, setBrightness] = useState(80)
  const glow = kelvinToColor(kelvin)

  return (
    <>
      <section className="border-t border-line py-12 md:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="A magnetic track" muted="in four parts." />
          <div className="relative mt-10">
            <motion.span
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.4, ease }}
              className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 origin-left bg-coin md:block"
            />
            <StaggerGroup as="ol" className="relative grid gap-4 md:grid-cols-4" stagger={0.2}>
              {atrioSteps.map(({ icon: Icon, title, copy }, i) => (
                <StaggerItem key={title} as="li" className="text-center">
                  <span className="relative mx-auto grid size-14 place-items-center rounded-full border-2 border-coin bg-white text-coin">
                    <Icon className="size-5" />
                    <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-coin text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 text-2xl font-bold">{title}</h3>
                  <p className="mx-auto mt-1 max-w-56 text-[13px] leading-relaxed text-body">
                    {copy}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-soft py-12 md:py-16">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="LampSmart Pro app · 2.4G"
              title="Your entire lighting"
              muted="universe in your hand."
              copy="Switch, dim and tune colour from your phone or the RMG-01 remote — with group control and a night-light mode. Try it:"
            />
            <div className="mt-8 space-y-6 rounded-xl border border-line bg-white p-6">
              <label className="block">
                <span className="flex justify-between text-xs font-semibold">
                  Colour temperature <span className="text-coin">{kelvin}K</span>
                </span>
                <input
                  type="range"
                  min={3000}
                  max={6000}
                  step={100}
                  value={kelvin}
                  onChange={(e) => setKelvin(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[linear-gradient(90deg,#ffc478,#fff4e0,#dcecff)] accent-coin"
                />
                <span className="mt-1 flex justify-between text-[10px] text-muted">
                  <span>3000K warm</span>
                  <span>6000K cool</span>
                </span>
              </label>
              <label className="block">
                <span className="flex justify-between text-xs font-semibold">
                  Brightness <span className="text-coin">{brightness}%</span>
                </span>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-coin"
                />
              </label>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-10 h-72 rounded-full blur-3xl transition-all duration-300"
              style={{ background: glow, opacity: (brightness / 100) * 0.8 }}
            />
            <div className="relative mx-auto w-64 rounded-[2.2rem] border-[6px] border-ink bg-white p-4 shadow-lift">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-line" />
              <p className="eyebrow text-[8px] text-muted">Living room · Atrio</p>
              <p className="mt-1 font-display text-2xl font-bold uppercase">Light 2</p>
              <div
                className="mx-auto mt-5 grid size-36 place-items-center rounded-full border-8 border-soft transition-all duration-300"
                style={{
                  background: `radial-gradient(circle, ${glow} 0%, white 70%)`,
                  boxShadow: `0 0 ${brightness / 2}px ${glow}`,
                }}
              >
                <Sun className="size-8 text-ink/70" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[9px] font-semibold text-body">
                {[
                  { icon: Power, label: 'On / Off' },
                  { icon: Moon, label: 'Night' },
                  { icon: Lightbulb, label: 'Group' },
                ].map(({ icon: Icon, label }) => (
                  <span key={label} className="rounded-xl bg-soft py-2">
                    <Icon className="mx-auto mb-1 size-4" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------- Coin LED: applications ---------- */
const applications = [
  {
    icon: Home,
    label: 'Home',
    fits: ['COB Light', 'Junction Light', 'Wall Light', 'COB Strip Light'],
  },
  { icon: Store, label: 'Retail', fits: ['COB Light', 'Linear Light', 'COB Strip Light', 'SMPS'] },
  { icon: Trees, label: 'Outdoor', fits: ['Street Light', 'Flood Light', 'Wall Light'] },
  { icon: Factory, label: 'Industrial', fits: ['Flood Light', 'Linear Light', 'SMPS'] },
]

function LedApplications() {
  const [app, setApp] = useState(applications[0])
  return (
    <section className="border-t border-line bg-soft py-12 md:py-16">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Applications" title="Light for every" muted="kind of space." />
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {applications.map((a) => (
              <button
                key={a.label}
                type="button"
                onClick={() => setApp(a)}
                aria-pressed={app.label === a.label}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-xl border px-3 py-4 text-xs font-semibold transition-all',
                  app.label === a.label
                    ? 'border-coin bg-white text-coin shadow-soft'
                    : 'border-line bg-white/60 hover:border-ink/25',
                )}
              >
                <a.icon className="size-5" />
                {a.label}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-line bg-white p-6 md:p-8">
          <p className="eyebrow text-[9px] text-muted">Recommended for {app.label.toLowerCase()}</p>
          <ul className="mt-4 divide-y divide-line">
            {app.fits.map((name, i) => (
              <motion.li
                key={`${app.label}-${name}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center justify-between py-3 font-display text-xl font-bold uppercase"
              >
                {name}
                <Lightbulb className="size-4 text-coin" />
              </motion.li>
            ))}
          </ul>
          <div className="relative mt-4 aspect-[16/7] overflow-hidden rounded-lg">
            <Image
              src="/products/coin-led.png"
              alt="Coin LED range"
              fill
              sizes="500px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
