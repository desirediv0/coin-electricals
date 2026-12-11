'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { ProductModal } from '@/components/ProductModal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { Product } from '@/data/products'

export function FeaturedProducts({ products }: { products: Product[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<Product | null>(null)

  const [paused, setPaused] = useState(false)

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const step =
      (el.querySelector('[data-slide]')?.clientWidth ?? 280) + (window.innerWidth < 640 ? 12 : 16)
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
    const atStart = el.scrollLeft <= 8
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    else el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  // Auto-slide every 3s; pauses on hover/focus, the modal, and reduced motion.
  useEffect(() => {
    if (paused || selected || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => scroll(1), 3000)
    return () => clearInterval(id)
  }, [paused, selected])

  return (
    <section className="py-12 md:py-16">
      <div className="container-page flex items-end justify-between gap-6">
        <SectionHeading eyebrow="Featured" title="Customer" muted="favourites." />
        <div className="hidden gap-2 sm:flex">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => scroll(dir)}
              aria-label={dir === -1 ? 'Previous products' : 'Next products'}
              className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-coin hover:bg-coin hover:text-white"
            >
              {dir === -1 ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={track}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="container-page mt-8 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto pb-2 sm:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div
            key={product.id}
            data-slide
            className="w-[calc((100vw-52px)/2)] shrink-0 snap-start sm:w-64"
          >
            <ProductCard product={product} onOpen={setSelected} />
          </div>
        ))}
      </div>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
