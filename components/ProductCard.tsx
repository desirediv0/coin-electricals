'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/data/products'
import { ProductImage } from './ProductImage'

type ProductCardProps = {
  product: Product
  onOpen: (product: Product) => void
  finish?: string
  highlight?: string
}

export function ProductCard({ product, onOpen, finish, highlight }: ProductCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-white text-left transition-all duration-500 hover:-translate-y-1 hover:border-ink/15 hover:shadow-lift"
    >
      <motion.div layoutId={`img-${product.id}`} className="w-full">
        <ProductImage
          src={product.image}
          alt={product.name}
          finish={finish}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="aspect-square [&_img]:group-hover:rotate-[-1.5deg]"
        />
      </motion.div>
      <div className="relative flex flex-1 flex-col gap-2 p-3 sm:p-4">
        {product.code && (
          <p className="font-display text-xs font-bold tracking-wider text-coin uppercase">
            <Highlight text={product.code} query={highlight} />
          </p>
        )}
        <h3 className="text-[15px] leading-tight font-bold sm:text-base">
          <Highlight text={product.name} query={highlight} />
        </h3>
        {product.specs.length > 0 && (
          <ul className="flex min-w-0 flex-wrap gap-1.5">
            {product.specs.slice(0, 3).map((spec) => (
              <li
                key={spec}
                className="max-w-full truncate rounded-full bg-soft px-2.5 py-1 text-[11px] text-body [&:nth-child(3)]:hidden sm:[&:nth-child(3)]:block"
              >
                {spec}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 text-xs font-semibold whitespace-nowrap transition-colors group-hover:text-coin md:translate-y-1 md:opacity-70 md:transition-all md:group-hover:translate-y-0 md:group-hover:opacity-100">
          View details
          <span className="grid size-7 place-items-center rounded-full bg-soft transition-all group-hover:rotate-45 group-hover:bg-coin group-hover:text-white">
            <ArrowUpRight className="size-3.5" />
          </span>
        </span>
      </div>
    </button>
  )
}

export function Highlight({ text, query }: { text: string; query?: string }) {
  const q = query?.trim()
  if (!q) return <>{text}</>
  const i = text.toLowerCase().indexOf(q.toLowerCase())
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-coin/15 px-0.5 text-inherit">
        {text.slice(i, i + q.length)}
      </mark>
      {text.slice(i + q.length)}
    </>
  )
}
