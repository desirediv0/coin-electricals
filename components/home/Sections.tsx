import {
  ArrowUpRight,
  Award,
  Factory,
  Handshake,
  Headset,
  MapPinned,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'
import { CategoryCard } from '@/components/CategoryCard'
import { FAQ, type FAQItem } from '@/components/FAQ'
import { CountUp } from '@/components/motion/CountUp'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { categories } from '@/data/categories'
import { site } from '@/lib/site'

export function StatsStrip() {
  return (
    <section className="border-b border-line bg-soft">
      <div className="container-page grid items-center gap-6 py-8 md:grid-cols-[1.3fr_repeat(3,1fr)_auto] md:gap-10">
        <p className="flex items-start gap-3 font-display text-xl leading-tight font-bold uppercase">
          <span className="mt-1 h-10 w-[3px] shrink-0 bg-coin" />
          Good things are built
          <br />
          one detail at a time.
        </p>
        <div className="col-span-full grid grid-cols-3 gap-4 md:contents">
          <CountUp value={35} suffix="+" label="Years of making" />
          <CountUp value={1989} label="When it began" plain />
          <CountUp text="India" label="Made & trusted nationwide" />
        </div>
        <Link
          href="/about"
          className="group flex items-center gap-2 text-[13px] font-semibold hover:text-coin"
        >
          Get to know us
          <ArrowUpRight className="size-4 text-coin transition-transform group-hover:rotate-45" />
        </Link>
      </div>
    </section>
  )
}

export function StoryTeaser() {
  return (
    <section className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-end">
      <SectionHeading
        eyebrow="The Coin story"
        title="Precision in every detail."
        muted="Confidence in every connection."
      />
      <Reveal delay={0.1} className="space-y-5 text-[15px] leading-relaxed text-body">
        <p>
          Since 1989, Coin Electricals has made electrical essentials for the places people call
          home. At our Delhi manufacturing plant, precision machinery and a dedicated testing
          laboratory help bring care to every product.
        </p>
        <p>
          Our modular switches are built in four parts, with a clip-lock mechanism that secures the
          body to its base. Today the range also includes Atrio smart magnetic lighting and Coin LED
          — the same manufacturing discipline, brought to light.
        </p>
        <Button href="/about" variant="ghost" className="pt-2">
          A closer look at our standards
        </Button>
      </Reveal>
    </section>
  )
}

export function Collection({ counts }: { counts: Record<string, number> }) {
  return (
    <section className="border-y border-line bg-soft py-12 md:py-16">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="The Coin collection"
            title="Five ranges."
            muted="One standard."
          />
          <p className="max-w-xs text-sm leading-relaxed text-body">
            Thoughtful design, dependable engineering and a little more light in every detail.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Reveal key={category.slug} delay={(i % 3) * 0.08}>
              <CategoryCard category={category} index={i} count={counts[category.slug]} />
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <Link
              href="/products"
              className="group flex h-full min-h-64 flex-col justify-between rounded-xl bg-coin p-6 text-white transition-colors hover:bg-coin-dark"
            >
              <span className="eyebrow text-[9px] text-white/70">Full catalogue</span>
              <span>
                <span className="block font-display text-4xl leading-[0.92] font-bold uppercase">
                  Browse every
                  <br />
                  product.
                </span>
                <span className="mt-6 flex items-center justify-between border-t border-white/25 pt-4 text-xs font-semibold">
                  Search by code or name
                  <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const fundamentals = [
  {
    icon: Factory,
    title: 'Advanced manufacturing',
    copy: 'Precision machinery and a dedicated in-house testing lab in Delhi.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified quality',
    copy: 'ISI, ISO, CSI and CE marked across the range.',
  },
  {
    icon: MapPinned,
    title: 'Nationwide dealers',
    copy: 'A dealer network across every state of India.',
  },
  {
    icon: Award,
    title: '35+ years experience',
    copy: 'Manufacturing modular electricals and lighting since 1989.',
  },
  {
    icon: Handshake,
    title: 'OEM & private label',
    copy: 'Custom branding and private-label manufacturing on request.',
  },
  {
    icon: Headset,
    title: 'After-sales care',
    copy: 'A customer-care team that is always a call away.',
  },
]

export function Fundamentals() {
  return (
    <section className="container-page grid gap-14 py-12 md:py-16 lg:grid-cols-[1fr_1.5fr] lg:items-center">
      <SectionHeading
        eyebrow="Why Coin"
        title="Built on six"
        muted="fundamentals."
        copy="We keep the details close, so you can feel confident about the things that matter."
      />
      <Reveal
        delay={0.1}
        className="grid overflow-hidden rounded-xl border border-line sm:grid-cols-2 lg:grid-cols-3"
      >
        {fundamentals.map(({ icon: Icon, title, copy }) => (
          <div
            key={title}
            className="group border-line p-6 transition-colors hover:bg-soft max-sm:border-b sm:border-r sm:border-b sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(n+4)]:border-b-0"
          >
            <span className="grid size-9 place-items-center rounded-lg border border-coin/30 text-coin transition-colors group-hover:bg-coin group-hover:text-white">
              <Icon className="size-4" />
            </span>
            <h3 className="mt-6 font-sans text-sm font-bold normal-case">{title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-body">{copy}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}

const qualityPoints = [
  [
    'Silver contacts',
    'Exclusive silver contacts in every switch for durability and reliable conductivity over years of use.',
  ],
  [
    'Clip-lock body',
    'A reinforced locking mechanism fastens the body to the base more securely than conventional clips.',
  ],
  ['Premium resin', 'Polycarbonate resin sourced from SABIC for a safe, long-lasting finish.'],
]

const marks = ['ISI mark', 'ISO certified', 'CE marked', 'BIS registered', 'JAS-ANZ']

export function CertifiedQuality() {
  return (
    <section className="border-t border-line bg-soft py-12 md:py-16">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Certified quality" title="Tested." muted="Marked. Trusted." />
          <ul className="flex max-w-md flex-wrap gap-2 lg:justify-end" aria-label="Certifications">
            {marks.map((mark) => (
              <li
                key={mark}
                className="rounded-full border border-line bg-white px-4 py-2 eyebrow text-[9px] text-body"
              >
                {mark}
              </li>
            ))}
          </ul>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {qualityPoints.map(([title, copy], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <li className="h-full rounded-xl border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:border-coin/40 hover:shadow-soft">
                <span className="text-[10px] font-bold tracking-widest text-muted">
                  0{i + 1} / 03
                </span>
                <h3 className="mt-6 text-2xl font-bold text-coin">{title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-body">{copy}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

const faqs: FAQItem[] = [
  {
    question: 'Do you offer dealer and bulk pricing?',
    answer: `Yes. Coin Electricals works with a nationwide dealer network. Call ${site.phoneDisplay} or send an enquiry for current pricing and dealership terms.`,
  },
  {
    question: 'Are Coin products certified?',
    answer:
      'Our modular switches and sockets are ISI marked and made to IS 3854 / IS 1293. The company is ISO certified, and Atrio magnetic lights carry CE and RoHS.',
  },
  {
    question: 'Can I get the full catalogue and price list?',
    answer: `Use "Request price" on any product, or write to ${site.email}. We send the latest catalogue and price list for your region.`,
  },
  {
    question: 'Where are your products manufactured?',
    answer:
      'At our own facility at 145, Functional Industrial Estate, Patparganj, Delhi, with an in-house testing lab.',
  },
]

export function HomeFAQ() {
  return (
    <section className="container-page grid gap-12 pb-12 md:pb-16 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <SectionHeading eyebrow="A few good answers" title="Common" muted="questions." />
        <Button href="/contact" variant="ghost" className="mt-8">
          Ask us something else
        </Button>
      </div>
      <Reveal delay={0.1}>
        <FAQ items={faqs} />
      </Reveal>
    </section>
  )
}
