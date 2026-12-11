import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { StaggerGroup, StaggerItem } from '@/components/motion/Stagger'
import { ProductImage } from '@/components/ProductImage'
import { categories } from '@/data/categories'
import { getProducts } from '@/data/products'
import { cn } from '@/lib/utils'

// Editorial rhythm: big + small, then small + big, then three-up.
const layout = [
  { span: 'lg:col-span-4', image: 'lg:aspect-auto lg:min-h-64 lg:flex-1', wide: true },
  { span: 'lg:col-span-2', image: 'lg:aspect-auto lg:min-h-64 lg:flex-1' },
  { span: 'lg:col-span-2', image: 'lg:aspect-auto lg:min-h-64 lg:flex-1' },
  { span: 'lg:col-span-4', image: 'lg:aspect-auto lg:min-h-64 lg:flex-1', wide: true },
  { span: 'lg:col-span-6', image: 'lg:aspect-auto lg:min-h-64 lg:flex-1', wide: true },
]

export function CategoryBento() {
  return (
    <StaggerGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {categories.map((category, i) => {
        const l = layout[i % layout.length]
        return (
          <StaggerItem key={category.slug} className={cn(l.span, i === 4 && 'md:col-span-2')}>
            <Link
              href={`/products/${category.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
            >
              <ProductImage
                src={category.image}
                alt={category.name}
                sizes={
                  l.wide ? '(max-width: 1024px) 100vw, 66vw' : '(max-width: 1024px) 100vw, 33vw'
                }
                className={cn('aspect-[4/3] [&_img]:group-hover:scale-[1.06]', l.image)}
              />
              <span className="absolute top-4 left-4 font-display text-5xl leading-none font-extrabold text-ink/10 transition-colors duration-500 group-hover:text-coin">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex items-end justify-between gap-4 p-5 md:p-6">
                <div>
                  <p className="eyebrow text-[9px] text-coin">
                    {category.eyebrow} · {getProducts(category.slug).length} products
                  </p>
                  <h3 className="mt-2 text-3xl leading-[0.95] font-bold md:text-4xl">
                    {category.name}
                  </h3>
                  <p className="mt-2 max-w-md text-[13px] leading-relaxed text-body">
                    {category.tagline}
                  </p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:translate-x-1 group-hover:rotate-45 group-hover:border-coin group-hover:bg-coin group-hover:text-white">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        )
      })}
    </StaggerGroup>
  )
}
