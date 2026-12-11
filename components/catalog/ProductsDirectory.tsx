'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { PackageSearch, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import { ProductModal, useProductParam } from '@/components/ProductModal'
import { Button } from '@/components/ui/Button'
import { categories } from '@/data/categories'
import type { Product } from '@/data/products'
import { mailtoLink } from '@/lib/site'
import { Chips } from './Chips'

const ALL = 'All'

/** Sticky search + category filter. Results appear in place of `children` while searching. */
export function ProductsDirectory({
  products,
  children,
}: {
  products: Product[]
  children: React.ReactNode
}) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState(ALL)
  const { selected, open, close } = useProductParam(products)

  const slugByName = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.shortName, c.slug])),
    [],
  )
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (filter === ALL || p.category === slugByName[filter]) &&
        (!q || `${p.code} ${p.name} ${p.group}`.toLowerCase().includes(q)),
    )
  }, [products, query, filter, slugByName])

  const searching = query.trim() !== '' || filter !== ALL

  return (
    <>
      <div className="sticky top-16 z-30 border-b border-line bg-white/85 backdrop-blur-xl">
        <div className="container-page flex flex-col gap-3 py-3 lg:flex-row lg:items-center">
          <label className="relative lg:w-96">
            <span className="sr-only">Search products by code or name</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code or name — CA 10101, dimmer…"
              className="h-11 w-full rounded-full border border-line bg-white pr-10 pl-11 text-sm transition-colors outline-none focus:border-coin focus:ring-4 focus:ring-coin/10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-soft hover:text-ink"
              >
                <X className="size-3.5" />
              </button>
            )}
          </label>
          <Chips
            id="directory"
            label="Filter by category"
            items={[ALL, ...categories.map((c) => c.shortName)]}
            active={filter}
            onSelect={setFilter}
          />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {searching ? (
          <motion.section
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container-page min-h-[60vh] py-10"
            aria-live="polite"
          >
            <p className="text-sm text-body">
              <strong className="text-ink">{results.length}</strong>{' '}
              {results.length === 1 ? 'product' : 'products'}
              {query && (
                <>
                  {' '}
                  for “<span className="text-ink">{query}</span>”
                </>
              )}
            </p>
            {results.length > 0 ? (
              <motion.div
                layout
                className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4"
              >
                <AnimatePresence>
                  {results.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard product={product} onOpen={open} highlight={query} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-line bg-soft px-6 py-16 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-white text-coin shadow-soft">
                  <PackageSearch className="size-7" />
                </span>
                <h2 className="mt-6 text-3xl font-bold">Nothing matches yet.</h2>
                <p className="mt-2 max-w-sm text-sm text-body">
                  Try a code like <strong>CA 10301</strong> or a word like <strong>socket</strong>.
                  Looking for something specific? Ask us — we may make it.
                </p>
                <Button
                  href={mailtoLink(
                    'Product request',
                    `Hello Coin Electricals, I am looking for: ${query}`,
                  )}
                  className="mt-6"
                >
                  Request a product
                </Button>
              </div>
            )}
          </motion.section>
        ) : (
          <motion.div
            key="browse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
      <ProductModal product={selected} onClose={close} />
    </>
  )
}
