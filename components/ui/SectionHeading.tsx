import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion/Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: React.ReactNode
  /** Second line, shown in grey — the two-tone headline style. */
  muted?: React.ReactNode
  copy?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  muted,
  copy,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Eyebrow className={cn(align === 'center' && 'justify-center')}>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-[clamp(44px,6vw,84px)] leading-[0.9] font-bold tracking-[-0.015em]">
        <span className="block">{title}</span>
        {muted && <span className="block text-stone">{muted}</span>}
      </h2>
      {copy && <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-body">{copy}</p>}
    </Reveal>
  )
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p className={cn('flex items-center gap-2.5 eyebrow text-[10px] text-coin', className)}>
      <span className="size-1.5 rounded-full bg-coin" />
      {children}
    </p>
  )
}
