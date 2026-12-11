'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { ProductModal } from '@/components/ProductModal'
import type { Product } from '@/data/products'

/** Draggable product strip; a drag never opens the card. */
export function FeaturedStrip({ products }: { products: Product[] }) {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [limit, setLimit] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)

  useEffect(() => {
    const measure = () =>
      setLimit(
        Math.max(0, (track.current?.scrollWidth ?? 0) - (viewport.current?.clientWidth ?? 0)),
      )
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [products])

  return (
    <div ref={viewport} className="overflow-hidden">
      <motion.div
        ref={track}
        drag="x"
        dragConstraints={{ left: -limit, right: 0 }}
        dragElastic={0.08}
        onDragStart={() => setDragging(true)}
        onDragEnd={() => setTimeout(() => setDragging(false), 50)}
        className="flex w-max cursor-grab gap-3 active:cursor-grabbing sm:gap-4"
      >
        {products.map((product) => (
          <div key={product.id} className="w-[calc((100vw-52px)/2)] shrink-0 sm:w-64">
            <ProductCard product={product} onOpen={(p) => !dragging && setSelected(p)} />
          </div>
        ))}
      </motion.div>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
