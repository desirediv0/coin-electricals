import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Coin Electricals home"
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <span className="inline-flex h-11 items-center rounded-md bg-coin px-3 transition-transform group-hover:scale-[1.04] md:h-12 md:px-3.5">
        <Image
          src="/logo-wordmark.png"
          alt="COIN"
          width={766}
          height={275}
          priority
          className="h-[22px] w-auto md:h-6"
        />
      </span>
      <span className="hidden eyebrow text-[11px] leading-none text-coin sm:block">
        Electricals
      </span>
    </Link>
  )
}
