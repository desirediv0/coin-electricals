'use client'

import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'framer-motion'
import { Mail, MessageCircle, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { getCategory } from '@/data/categories'
import { SHOW_PRICES, type Product } from '@/data/products'
import { enquiryMessage, mailtoLink, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { ease } from './motion/ease'
import { ProductImage } from './ProductImage'

/** Selected product kept in sync with `?product=CODE`, so a product can be shared. */
export function useProductParam(products: Product[]) {
  const [selected, setSelected] = useState<Product | null>(null)
  const keyOf = (p: Product) => p.code || p.id

  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('product')
    if (key) setSelected(products.find((p) => keyOf(p) === key) ?? null)
  }, [products])

  const setParam = (value: string | null) => {
    const url = new URL(window.location.href)
    if (value) url.searchParams.set('product', value)
    else url.searchParams.delete('product')
    window.history.replaceState(null, '', url)
  }

  const open = useCallback((p: Product) => {
    setSelected(p)
    setParam(keyOf(p))
  }, [])
  const close = useCallback(() => {
    setSelected(null)
    setParam(null)
  }, [])

  return { selected, open, close }
}

type ProductModalProps = { product: Product | null; onClose: () => void; initialFinish?: string }

export function ProductModal({ product, onClose, initialFinish }: ProductModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <ModalBody
          key={product.id}
          product={product}
          onClose={onClose}
          initialFinish={initialFinish}
        />
      )}
    </AnimatePresence>
  )
}

function ModalBody({ product, onClose, initialFinish }: ProductModalProps & { product: Product }) {
  const reduce = useReducedMotion()
  const dialog = useRef<HTMLDivElement>(null)
  const dragControls = useDragControls()
  const finishes = product.finishes ?? []
  const [finish, setFinish] = useState(
    finishes.includes(initialFinish ?? '') ? initialFinish : finishes[0],
  )
  const category = getCategory(product.category)
  const message = enquiryMessage(product.code, product.name)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !dialog.current) return
      const items = dialog.current.querySelectorAll<HTMLElement>('button, a[href]')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [onClose])

  const rows: [string, string][] = [
    ['Code', product.code || 'On request'],
    ['Range', category?.name ?? ''],
    ['Group', product.group],
    ...product.specs.map((spec, i): [string, string] => [i === 0 ? 'Specifications' : '', spec]),
  ]
  if (category?.certifications.length)
    rows.push(['Certification', category.certifications.join(' · ')])
  if (SHOW_PRICES && product.mrp) rows.push(['MRP', `₹${product.mrp}`])

  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-end bg-ink/30 backdrop-blur-sm sm:place-items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        initial={reduce ? false : { y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.45, ease }}
        drag={reduce ? false : 'y'}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        dragListener={false}
        dragControls={dragControls}
        onDragEnd={(_, info) => info.offset.y > 120 && onClose()}
        className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-white shadow-lift sm:rounded-2xl md:grid-cols-2"
      >
        <div
          aria-hidden="true"
          onPointerDown={(e) => dragControls.start(e)}
          className="absolute inset-x-0 top-0 z-10 flex h-8 cursor-grab touch-none justify-center pt-2.5 sm:hidden"
        >
          <span className="h-1 w-10 rounded-full bg-line" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          autoFocus
          className="absolute top-4 right-4 z-20 grid size-10 place-items-center rounded-full border border-line bg-white transition-colors hover:border-coin hover:bg-coin hover:text-white"
        >
          <X className="size-4" />
        </button>

        <div className="flex flex-col border-line md:border-r">
          <motion.div layoutId={`img-${product.id}`} className="w-full md:flex-1">
            <ProductImage
              src={product.image}
              alt={finish ? `${product.name} — ${finish}` : product.name}
              finish={finish}
              sizes="(max-width: 768px) 100vw, 450px"
              className="aspect-square md:aspect-auto md:h-full md:min-h-96"
            />
          </motion.div>
          {finishes.length > 0 && (
            <div className="border-t border-line p-4">
              <p className="mb-3 eyebrow text-[9px] text-muted">Finish · {finish}</p>
              <div className="flex gap-2">
                {finishes.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    aria-pressed={finish === f}
                    aria-label={`${f} finish`}
                    className={cn(
                      'size-14 overflow-hidden rounded-lg border-2 transition-colors',
                      finish === f ? 'border-coin' : 'border-line hover:border-ink/30',
                    )}
                  >
                    <ProductImage
                      src={product.image}
                      alt=""
                      finish={f}
                      sizes="56px"
                      className="size-full"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 md:p-8">
          {product.code && (
            <p className="font-display text-sm font-bold tracking-wider text-coin">
              {product.code}
            </p>
          )}
          <h2 id="product-modal-title" className="mt-1 pr-10 text-4xl leading-[0.95] font-bold">
            {product.name}
          </h2>
          {category && (
            <p className="mt-3 text-sm leading-relaxed text-body">{category.description}</p>
          )}
          <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
            {rows.map(([label, value], i) => (
              <div key={i} className="grid grid-cols-[110px_1fr] gap-3 py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row">
            <a
              href={mailtoLink(`Price request — ${product.code || product.name}`, message)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-coin px-5 text-[13px] font-semibold text-white transition-colors hover:bg-coin-dark sm:flex-1"
            >
              <Mail className="size-4" /> Request price
            </a>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 px-5 text-[13px] font-semibold transition-colors hover:border-ink sm:flex-1"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
          <p className="mt-3 text-[11px] text-muted">
            Prices vary by region and quantity — we reply with the current list.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
