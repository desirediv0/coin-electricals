'use client'

import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { finishFilters } from '@/components/ProductImage'
import { ProductCard } from '@/components/ProductCard'
import { ProductModal, useProductParam } from '@/components/ProductModal'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import type { Category } from '@/data/categories'
import type { Product } from '@/data/products'
import { cn, groupId } from '@/lib/utils'
import { Chips } from './Chips'

/** Products shown section-by-section, with sticky tabs that follow the scroll (scroll-spy). */
export function ProductBrowser({
  category,
  products,
}: {
  category: Category
  products: Product[]
}) {
  const groups = useMemo(
    () => category.groups.filter((g) => products.some((p) => p.group === g)),
    [category.groups, products],
  )
  const [active, setActive] = useState(groups[0])
  const [finish, setFinish] = useState('White')
  const { selected, open, close } = useProductParam(products)
  const hasFinishes = products.some((p) => p.finishes)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.getAttribute('data-group') ?? groups[0])
      },
      { rootMargin: '-140px 0px -60% 0px' },
    )
    groups.forEach((g) => {
      const el = document.getElementById(groupId(g))
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [groups])

  const jump = (group: string) => {
    setActive(group)
    document.getElementById(groupId(group))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <div className="sticky top-16 z-30 border-b border-line bg-white/85 backdrop-blur-xl">
        <div className="container-page flex flex-col gap-2 py-2 lg:flex-row lg:items-center lg:justify-between">
          <nav
            aria-label={`${category.shortName} groups`}
            className="flex [scrollbar-width:none] gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden"
          >
            {groups.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => jump(group)}
                aria-current={active === group}
                className={cn(
                  'relative shrink-0 px-3 py-3 text-[13px] font-semibold whitespace-nowrap transition-colors',
                  active === group ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {group}
                <span className="ml-1.5 text-[11px] font-normal text-muted">
                  {products.filter((p) => p.group === group).length}
                </span>
                {active === group && (
                  <motion.span
                    layoutId="group-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-coin"
                  />
                )}
              </button>
            ))}
          </nav>
          {hasFinishes && (
            <Chips
              id="finish"
              label="Plate finish"
              items={Object.keys(finishFilters)}
              active={finish}
              onSelect={setFinish}
              dark
            />
          )}
        </div>
      </div>

      <div className="container-page flex flex-col gap-14 py-10 md:py-14">
        {groups.map((group) => {
          const items = products.filter((p) => p.group === group)
          return (
            <section
              key={group}
              id={groupId(group)}
              data-group={group}
              className="scroll-mt-36"
              aria-labelledby={`${groupId(group)}-title`}
            >
              <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <h2 id={`${groupId(group)}-title`} className="text-3xl font-bold md:text-4xl">
                  {group}
                </h2>
                <span className="text-xs text-muted">{items.length} products</span>
              </div>
              <StaggerGroup className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
                {items.map((product) => (
                  <StaggerItem key={product.id} layout>
                    <ProductCard
                      product={product}
                      onOpen={open}
                      finish={product.finishes ? finish : undefined}
                    />
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </section>
          )
        })}
      </div>

      <ProductModal product={selected} onClose={close} initialFinish={finish} />
    </div>
  )
}
