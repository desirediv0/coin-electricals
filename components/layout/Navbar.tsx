'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ScrollProgress } from '@/components/motion/ScrollProgress'
import { Logo } from '@/components/ui/Logo'
import { categories } from '@/data/categories'
import { getProducts } from '@/data/products'
import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMenu(false)
  }, [pathname])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-white/80 backdrop-blur-xl transition-all',
        scrolled
          ? 'border-line shadow-[0_8px_30px_-20px_rgb(22_24_29/0.25)]'
          : 'border-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isProducts = link.href === '/products'
            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={isProducts ? () => setMenu(true) : undefined}
                onMouseLeave={isProducts ? () => setMenu(false) : undefined}
              >
                <Link
                  href={link.href}
                  aria-haspopup={isProducts || undefined}
                  aria-expanded={isProducts ? menu : undefined}
                  onFocus={isProducts ? () => setMenu(true) : undefined}
                  onKeyDown={(e) => isProducts && e.key === 'Escape' && setMenu(false)}
                  className={cn(
                    'group relative flex items-center gap-1 px-4 py-2 text-[15px] font-medium transition-colors',
                    isActive(link.href) ? 'text-ink' : 'text-body hover:text-ink',
                  )}
                >
                  {link.label}
                  {isProducts && (
                    <ChevronDown
                      className={cn('size-3.5 transition-transform', menu && 'rotate-180')}
                    />
                  )}
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-coin"
                    />
                  )}
                </Link>
                {isProducts && (
                  <AnimatePresence>
                    {menu && <ProductsMenu onNavigate={() => setMenu(false)} />}
                  </AnimatePresence>
                )}
              </div>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="group hidden h-10 items-center gap-2 rounded-full border border-ink/15 px-5 text-[14px] font-semibold transition-colors hover:border-coin hover:bg-coin hover:text-white sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-line md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <ScrollProgress />
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
          >
            <div className="container-page flex flex-col py-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-bold uppercase"
                  >
                    <span>
                      <span className="mr-3 text-xs text-coin">0{i + 1}</span>
                      {link.label}
                    </span>
                    <ArrowUpRight className="size-5 text-muted" />
                  </Link>
                  {link.href === '/products' && (
                    <ul className="grid grid-cols-2 gap-2 border-b border-line py-3">
                      {categories.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/products/${c.slug}`}
                            className="block rounded-lg bg-soft px-3 py-2.5 text-sm font-medium"
                          >
                            {c.shortName}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
              <a
                href={site.phoneHref}
                className="mt-4 rounded-full bg-coin py-3.5 text-center text-sm font-medium text-white"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function ProductsMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-1/2 w-[600px] -translate-x-1/2 pt-3"
    >
      <div className="grid grid-cols-[1fr_190px] overflow-hidden rounded-xl border border-line bg-white shadow-lift">
        <ul className="p-2">
          {categories.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={`/products/${c.slug}`}
                onClick={onNavigate}
                className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-soft"
              >
                <span className="relative size-12 shrink-0 overflow-hidden rounded-md border border-line studio">
                  <Image src={c.image} alt="" fill sizes="48px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold group-hover:text-coin">
                    {c.name}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    0{i + 1} · {getProducts(c.slug).length} products
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-muted opacity-0 transition-all group-hover:rotate-45 group-hover:text-coin group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/products"
          onClick={onNavigate}
          className="group flex flex-col justify-between bg-coin p-5 text-white"
        >
          <span className="eyebrow text-[9px] text-white/70">Full catalogue</span>
          <span>
            <span className="block font-display text-3xl leading-[0.92] font-bold uppercase">
              All
              <br />
              products
            </span>
            <span className="mt-4 flex items-center gap-1.5 text-xs font-semibold">
              Search by code
              <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
            </span>
          </span>
        </Link>
      </div>
    </motion.div>
  )
}
