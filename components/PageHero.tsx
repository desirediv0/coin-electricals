import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { TextReveal } from '@/components/motion/TextReveal'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Eyebrow } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/utils'

type PageHeroProps = {
  crumbs: { label: string; href?: string }[]
  eyebrow: string
  /** First line ink, second line grey — the Home headline style. */
  title: string
  muted?: string
  copy: string
  /** Visual on the right; gets a parallax drift. */
  aside?: React.ReactNode
  /** Extra content under the copy (buttons, chips, quick actions). */
  children?: React.ReactNode
  size?: 'lg' | 'md'
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  muted,
  copy,
  aside,
  children,
  size = 'lg',
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-[60%] bg-[radial-gradient(ellipse_at_70%_30%,rgb(227_30_36/0.06),transparent_60%)]"
      />
      <div
        className={cn(
          'relative container-page grid grid-cols-1 items-center gap-10 pt-8 pb-12 md:pt-10 md:pb-16',
          aside && 'lg:grid-cols-[1.15fr_1fr]',
        )}
      >
        <div className="min-w-0">
          <Breadcrumb items={crumbs} />
          <Reveal delay={0.05} className="mt-8">
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <TextReveal
            delay={0.1}
            className={cn(
              size === 'lg' ? 'text-[clamp(52px,7vw,108px)]' : 'text-[clamp(44px,6.5vw,92px)]',
              'mt-5 leading-[0.86] font-extrabold tracking-[-0.02em] break-words',
            )}
            lines={[{ text: title }, ...(muted ? [{ text: muted, className: 'text-stone' }] : [])]}
          />
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-body">{copy}</p>
          </Reveal>
          {children && (
            <Reveal delay={0.4} className="mt-8">
              {children}
            </Reveal>
          )}
        </div>
        {aside && (
          <Reveal delay={0.2} direction="left">
            <Parallax speed={40}>{aside}</Parallax>
          </Reveal>
        )}
      </div>
    </section>
  )
}
