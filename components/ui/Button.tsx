import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'dark' | 'outline' | 'white' | 'ghost'
  className?: string
}

const variants = {
  primary: 'bg-coin text-white shadow-[0_10px_30px_-10px_rgb(227_30_36/0.6)] hover:bg-coin-dark',
  dark: 'bg-ink text-white hover:bg-coin',
  outline: 'border border-ink/15 bg-white text-ink hover:border-ink',
  white: 'bg-white text-ink hover:bg-ink hover:text-white',
  ghost: 'px-0 text-ink hover:text-coin',
}

export function Button({ href, children, variant = 'primary', className }: ButtonProps) {
  const ghost = variant === 'ghost'
  const classes = cn(
    'group inline-flex items-center gap-2.5 rounded-full text-[13px] font-semibold transition-all duration-300',
    !ghost && 'h-12 px-6',
    variants[variant],
    className,
  )
  const content = ghost ? (
    <>
      <span className="grid size-9 place-items-center rounded-full border border-line transition-colors group-hover:border-coin">
        <ArrowUpRight className="size-3.5" />
      </span>
      {children}
    </>
  ) : (
    <>
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  )
  return /^(tel:|mailto:|https?:)/.test(href) ? (
    <a
      href={href}
      className={classes}
      {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}
