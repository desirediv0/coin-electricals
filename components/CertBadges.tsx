import { cn } from '@/lib/utils'

const marks = ['ISI', 'ISO', 'CE', 'BIS', 'JAS-ANZ']

export function CertBadges({ items = marks, className }: { items?: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)} aria-label="Certifications">
      {items.map((mark) => (
        <li
          key={mark}
          className="grid h-11 min-w-16 place-items-center rounded-xl border border-line bg-white px-4 font-display text-sm font-semibold tracking-wide"
        >
          {mark}
        </li>
      ))}
    </ul>
  )
}
