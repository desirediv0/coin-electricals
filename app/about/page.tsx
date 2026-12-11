import {
  Award,
  Factory,
  Gem,
  Handshake,
  Headset,
  Lock,
  MapPinned,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { StoryBlocks, Timeline } from '@/components/about/AboutMotion'
import { CTABand } from '@/components/CTABand'
import { CountUp } from '@/components/motion/CountUp'
import { Reveal } from '@/components/motion/Reveal'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import { PageHero } from '@/components/PageHero'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { categories } from '@/data/categories'
import { whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Since 1989 Coin Electricals has made switches, sockets and lighting at its own Delhi plant, with an in-house testing lab and a dealer network across India.',
  openGraph: { title: 'About | Coin Electricals', images: ['/products/modular-accessories.png'] },
}

const story = [
  {
    label: 'Delhi plant & in-house lab',
    title: 'Made and tested under one roof.',
    copy: 'Our Patparganj plant runs precision machinery alongside a dedicated testing laboratory, so every batch is checked before it leaves.',
    image: '/products/modular-accessories.png',
    alt: 'Artize modules made at the Delhi plant',
  },
  {
    label: 'The Artize switch',
    title: 'Four parts. One clip-lock.',
    copy: 'Artize switches are built in four parts, with a clip-lock mechanism that secures the body to its base and silver contacts inside.',
    image: '/products/artize-switches.png',
    alt: 'Artize modular switch plate',
  },
  {
    label: 'Coin LED',
    title: 'Smart magnetic light.',
    copy: 'The same manufacturing discipline now powers Coin LED and the Atrio smart magnetic track system — tunable, dimmable, app-controlled.',
    image: '/products/atrio-magnetic.png',
    alt: 'Atrio smart magnetic track light',
  },
]

const timeline = [
  {
    year: '1989',
    title: 'The beginning',
    copy: 'Coin Electricals starts making electrical accessories in Delhi.',
  },
  {
    year: '25 yrs',
    title: 'Accessories expertise',
    copy: 'A quarter-century of switches, sockets and fittings for Indian homes.',
  },
  {
    year: 'Artize',
    title: 'Modular range',
    copy: 'Four-part, clip-lock switches, sockets, dimmers and designer plates.',
  },
  {
    year: 'Atrio',
    title: 'Smart magnetic LED',
    copy: 'A 42V magnetic track system under Coin LED, with app control.',
  },
  {
    year: 'Today',
    title: '35+ years on',
    copy: 'Five ranges and a dealer network across every state.',
  },
]

const craft = [
  {
    icon: Zap,
    title: 'Silver contacts',
    copy: 'Exclusive silver contacts in every switch for reliable conductivity over years of use.',
  },
  {
    icon: Lock,
    title: 'Clip-lock body',
    copy: 'A reinforced lock fastens the body to the base more securely than conventional clips.',
  },
  {
    icon: Gem,
    title: 'SABIC polycarbonate',
    copy: 'Premium polycarbonate resin sourced from SABIC for a strong, lasting finish.',
  },
]

const certifications = ['ISI', 'ISO', 'CSI', 'CE', 'BIS', 'JAS-ANZ']

const fundamentals = [
  {
    icon: Factory,
    title: 'Advanced manufacturing',
    copy: 'Precision machinery and an in-house testing lab at our Delhi plant.',
    span: 'md:col-span-2 md:row-span-2',
    big: true,
  },
  {
    icon: ShieldCheck,
    title: 'Certified quality',
    copy: 'ISI, ISO, CSI and CE marked across the range.',
    span: '',
  },
  {
    icon: MapPinned,
    title: 'Nationwide dealers',
    copy: 'A dealer network in every state of India.',
    span: '',
  },
  {
    icon: Award,
    title: '35+ years',
    copy: 'Making electrical essentials since 1989.',
    span: 'md:col-span-2',
  },
  {
    icon: Handshake,
    title: 'OEM & private label',
    copy: 'Manufacturing partnerships for brands and projects.',
    span: 'md:col-span-2',
  },
  {
    icon: Headset,
    title: 'After-sales care',
    copy: 'A customer-care team that is always a call away.',
    span: 'md:col-span-2',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About' }]}
        eyebrow="The Coin story"
        title="Precision in"
        muted="every detail."
        copy="Since 1989, Coin Electricals has made electrical essentials for the places people call home — engineered with care at our Delhi plant and tested in our own lab."
        aside={
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl border border-line shadow-lift studio">
              <Image
                src="/products/artize-switches.png"
                alt="Artize modular switch plate"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 grid size-28 animate-float place-items-center rounded-full bg-coin text-center text-white shadow-lift sm:-left-6">
              <span>
                <span className="block eyebrow text-[8px] text-white/80">Since</span>
                <span className="block font-display text-4xl leading-none font-extrabold">
                  1989
                </span>
              </span>
            </div>
          </div>
        }
      />

      {/* Stats */}
      <section className="container-page py-12 md:py-16">
        <Reveal className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-soft md:grid-cols-4">
          {[
            <CountUp key="y" value={35} suffix="+" label="Years of making" />,
            <CountUp key="f" value={1989} label="Founded in Delhi" plain />,
            <CountUp key="d" text="Pan-India" label="Dealer network" />,
            <CountUp key="c" value={categories.length} label="Product categories" />,
          ].map((stat, i) => (
            <div
              key={i}
              className={cn(
                'border-line p-6 md:p-8',
                i % 2 === 0 && 'border-r',
                i < 2 && 'border-b md:border-b-0',
                i === 1 && 'md:border-r',
              )}
            >
              {stat}
            </div>
          ))}
        </Reveal>
      </section>

      {/* Sticky story split */}
      <section className="border-t border-line bg-soft py-12 md:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="How we make"
              title="Good things are"
              muted="built slowly."
              copy="Three decades of careful making, from the first switch body to smart magnetic light. Scroll through what goes into every Coin product."
            />
          </div>
          <StoryBlocks items={story} />
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Our journey" title="From one plant" muted="to five ranges." />
          <Timeline items={timeline} />
        </div>
      </section>

      {/* Manufacturing & quality */}
      <section className="border-t border-line bg-soft py-12 md:py-16">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Manufacturing & quality"
              title="What's inside"
              muted="counts most."
            />
            <ul
              className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end"
              aria-label="Certifications"
            >
              {certifications.map((mark) => (
                <li
                  key={mark}
                  className="grid h-11 min-w-16 cursor-default place-items-center rounded-lg border border-line bg-white px-4 font-display text-base font-bold text-muted grayscale transition-all hover:border-coin hover:text-coin hover:grayscale-0"
                >
                  {mark}
                </li>
              ))}
            </ul>
          </div>
          <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
            {craft.map(({ icon: Icon, title, copy }, i) => (
              <StaggerItem key={title}>
                <div className="group relative h-full overflow-hidden rounded-xl border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-coin transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-lg bg-coin/10 text-coin">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[10px] font-bold tracking-widest text-muted">
                      0{i + 1} / 03
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-bold">{title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body">{copy}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Why Coin bento */}
      <section className="py-12 md:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Why Coin" title="Built on six" muted="fundamentals." />
          <StaggerGroup className="mt-10 grid auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 md:grid-cols-4">
            {fundamentals.map(({ icon: Icon, title, copy, span, big }) => (
              <StaggerItem
                key={title}
                className={cn(
                  'group flex min-w-0 flex-col justify-between rounded-xl border p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft',
                  big ? 'border-coin bg-coin text-white' : 'border-line bg-white',
                  span,
                )}
              >
                <span
                  className={cn(
                    'grid size-10 place-items-center rounded-lg',
                    big ? 'bg-white/15' : 'border border-coin/30 text-coin',
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <div className="mt-8">
                  <h3
                    className={cn(
                      'font-bold',
                      big ? 'text-4xl leading-[0.9] break-words sm:text-5xl' : 'text-2xl',
                    )}
                  >
                    {title}
                  </h3>
                  <p
                    className={cn(
                      'mt-2 text-[13px] leading-relaxed',
                      big ? 'max-w-xs text-white/85' : 'text-body',
                    )}
                  >
                    {copy}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Dealer + OEM */}
      <section className="border-t border-line bg-soft py-12 md:py-16">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {[
            {
              eyebrow: 'Dealer network',
              title: 'Sell Coin in your city.',
              copy: 'Join a nationwide dealer network with dealer pricing, the full catalogue and direct support from our sales team.',
              image: '/products/modular-accessories.png',
              msg: 'Hello Coin Electricals, I would like to become a dealer.',
            },
            {
              eyebrow: 'OEM & private label',
              title: 'Built by Coin, your brand.',
              copy: 'Switches, sockets and lighting manufactured at our Delhi plant under your brand — tested in our own lab.',
              image: '/products/designer-plates.png',
              msg: 'Hello Coin Electricals, I have an OEM / private-label enquiry.',
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08}>
              <div className="group grid h-full overflow-hidden rounded-xl border border-line bg-white sm:grid-cols-[1fr_0.8fr]">
                <div className="flex flex-col p-7">
                  <p className="eyebrow text-[9px] text-coin">{card.eyebrow}</p>
                  <h2 className="mt-3 text-4xl leading-[0.92] font-bold">{card.title}</h2>
                  <p className="mt-3 text-sm text-body">{card.copy}</p>
                  <div className="mt-auto pt-6">
                    <Button href={whatsappLink(card.msg)} variant="dark">
                      Start the conversation
                    </Button>
                  </div>
                </div>
                <div className="relative min-h-48 overflow-hidden studio">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="300px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  )
}
