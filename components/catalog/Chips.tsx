'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type ChipsProps = {
  /** Unique per chip row so pills don't fly between rows. */
  id: string
  label: string
  items: string[]
  active: string
  onSelect: (value: string) => void
  count?: (value: string) => number
  dark?: boolean
}

export function Chips({ id, label, items, active, onSelect, count, dark }: ChipsProps) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex [scrollbar-width:none] gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => {
        const on = active === item
        return (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onSelect(item)}
            className={cn(
              'relative shrink-0 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors',
              on
                ? 'border-transparent text-white'
                : 'border-line bg-white text-body hover:text-ink',
            )}
          >
            {on && (
              <motion.span
                layoutId={`chip-${id}`}
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                className={cn('absolute inset-0 rounded-full', dark ? 'bg-ink' : 'bg-coin')}
              />
            )}
            <span className="relative">
              {item}
              {count && <span className="ml-1.5 opacity-60">{count(item)}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}
