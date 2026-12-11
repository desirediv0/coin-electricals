import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CategoryExtras } from '@/components/catalog/CategoryExtras'
import { ProductBrowser } from '@/components/catalog/ProductBrowser'
import { groupId } from '@/lib/utils'
import { CategoryCard } from '@/components/CategoryCard'
import { CTABand } from '@/components/CTABand'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/PageHero'
import { ProductImage } from '@/components/ProductImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { categories, getCategory } from '@/data/categories'
import { getProducts } from '@/data/products'

type Props = { params: Promise<{ category: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category)
  if (!category) return {}
  return {
    title: category.name,
    description: category.description,
    openGraph: { title: `${category.name} | Coin Electricals`, images: [category.image] },
  }
}

export default async function CategoryPage({ params }: Props) {
  const slug = (await params).category
  const category = getCategory(slug)
  if (!category) notFound()

  const products = getProducts(slug)
  const index = categories.indexOf(category)
  const at = (offset: number) =>
    categories[(index + offset + categories.length) % categories.length]
  const prev = at(-1)
  const next = at(1)
  const groups = category.groups.filter((g) => products.some((p) => p.group === g))
  const words = category.name.split(' ')
  const split = Math.ceil(words.length / 2)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Products', href: '/products' }, { label: category.shortName }]}
        eyebrow={`${String(index + 1).padStart(2, '0')} · ${category.eyebrow}`}
        title={words.slice(0, split).join(' ')}
        muted={`${words.slice(split).join(' ')}.`}
        copy={category.description}
        size="md"
        aside={
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgb(227_30_36/0.08),transparent_65%)]"
            />
            <ProductImage
              src={category.image}
              alt={category.name}
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="aspect-[5/4] rounded-xl border border-line shadow-lift"
            />
            <span className="absolute -bottom-4 left-6 rounded-full border border-line bg-white px-4 py-2 text-xs font-bold shadow-soft">
              <span className="text-coin">{products.length}</span> products
              {category.certifications.length > 0 && (
                <span className="font-normal text-muted">
                  {' '}
                  · {category.certifications.join(' · ')}
                </span>
              )}
            </span>
          </div>
        }
      >
        <ul className="flex flex-wrap gap-2" aria-label="Jump to group">
          {groups.map((group) => (
            <li key={group}>
              <a
                href={`#${groupId(group)}`}
                className="inline-block rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-body transition-colors hover:border-coin hover:text-coin"
              >
                {group}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <ProductBrowser category={category} products={products} />

      <CategoryExtras slug={slug} />

      <section className="border-t border-line py-12 md:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Keep exploring" title="Related" muted="collections." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[next, at(2)].map((c) => (
              <Reveal key={c.slug}>
                <CategoryCard
                  category={c}
                  index={categories.indexOf(c)}
                  count={getProducts(c.slug).length}
                />
              </Reveal>
            ))}
          </div>

          <nav aria-label="Previous and next collection" className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              { item: prev, label: 'Previous', Icon: ArrowLeft },
              { item: next, label: 'Next', Icon: ArrowRight },
            ].map(({ item, label, Icon }) => (
              <Link
                key={label}
                href={`/products/${item.slug}`}
                className="group flex items-center justify-between gap-4 rounded-xl border border-line p-5 transition-all hover:border-ink/20 hover:shadow-soft sm:last:flex-row-reverse sm:last:text-right"
              >
                <span>
                  <span className="block eyebrow text-[9px] text-coin">{label}</span>
                  <span className="mt-1 block font-display text-2xl font-bold uppercase">
                    {item.name}
                  </span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-soft transition-colors group-hover:bg-coin group-hover:text-white">
                  <Icon className="size-4" />
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <CTABand
        title="Need help choosing"
        muted={`the right ${category.shortName.toLowerCase()}?`}
        copy="Share your project and our team will suggest the right products and send current prices."
      />
    </>
  )
}
