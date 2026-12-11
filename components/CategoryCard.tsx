import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { Category } from '@/data/categories'
import { ProductImage } from './ProductImage'

type CategoryCardProps = { category: Category; index: number; count?: number }

export function CategoryCard({ category, index, count }: CategoryCardProps) {
  return (
    <Link
      href={`/products/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift"
    >
      <div className="relative">
        <ProductImage
          src={category.image}
          alt={category.name}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-[4/3]"
        />
        <span className="absolute top-4 left-4 eyebrow text-[9px] text-body">
          {category.eyebrow}
        </span>
        <span className="absolute top-4 right-4 text-[10px] font-bold text-coin">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl leading-[0.95] font-bold">{category.tagline}</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-body">{category.name}</p>
        <span className="mt-auto flex items-center justify-between border-t border-line pt-4 text-xs font-semibold transition-colors group-hover:text-coin">
          <span>
            Explore collection
            {count !== undefined && <span className="ml-2 font-normal text-muted">{count}</span>}
          </span>
          <ArrowUpRight className="size-4 text-coin transition-transform group-hover:rotate-45" />
        </span>
      </div>
    </Link>
  )
}
