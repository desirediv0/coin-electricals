import { Phone, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Magnetic } from '@/components/motion/Magnetic'
import { Reveal } from '@/components/motion/Reveal'
import { site } from '@/lib/site'

type CTABandProps = { title?: string; muted?: string; copy?: string }

export function CTABand({
  title = 'Ready to light up',
  muted = 'your next project?',
  copy = 'Talk to our team about product ranges, dealer pricing or your next project.',
}: CTABandProps) {
  return (
    <section className="container-page py-12 md:py-16">
      <Reveal className="relative overflow-hidden rounded-2xl bg-coin px-7 py-14 text-white md:px-14 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute -top-40 right-[-8%] size-[30rem] rounded-full border border-white/20" />
          <span className="absolute right-[-20%] -bottom-56 size-[34rem] rounded-full border border-white/15" />
          <span className="absolute top-1/2 right-[18%] hidden size-64 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_220_160/0.45),transparent_65%)] md:block" />
          <span className="absolute top-1/2 right-[18%] hidden size-64 -translate-y-1/2 md:block">
            <span className="absolute inset-[38%] grid place-items-center rounded-full border border-white/60">
              <Zap className="size-5 fill-amber-200 text-amber-200" />
            </span>
            <span className="absolute inset-[30%] rotate-[20deg] [transform:rotateX(65deg)] rounded-[50%] border border-white/40" />
          </span>
        </div>
        <div className="relative max-w-xl">
          <p className="flex items-center gap-2.5 eyebrow text-[10px] text-white/80">
            <span className="size-1.5 rounded-full bg-white" />
            Let&apos;s make something last
          </p>
          <h2 className="mt-5 text-[clamp(44px,6vw,84px)] leading-[0.9] font-bold">
            <span className="block">{title}</span>
            <span className="block text-white/60">{muted}</span>
          </h2>
          <p className="mt-6 text-sm text-white/85">{copy}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Magnetic>
              <Button href="/contact" variant="white">
                Talk to our team
              </Button>
            </Magnetic>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 text-[13px] font-semibold hover:underline"
            >
              <Phone className="size-4" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
