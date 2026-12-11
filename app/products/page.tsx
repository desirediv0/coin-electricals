import { Download, Mail } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { CategoryBento } from '@/components/catalog/CategoryBento'
import { FeaturedStrip } from '@/components/catalog/FeaturedStrip'
import { ProductsDirectory } from '@/components/catalog/ProductsDirectory'
import { CTABand } from '@/components/CTABand'
import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/PageHero'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { categories } from '@/data/categories'
import { allProducts, featuredProducts } from '@/data/products'
import { mailtoLink, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Browse every Coin product: Artize switches & sockets, dimmers & accessories, designer plates, Atrio smart magnetic lights and Coin LED. Search by code or name.',
  openGraph: { title: 'Products | Coin Electricals', images: ['/products/designer-plates.png'] },
}

const collage = [
  {
    src: '/products/designer-plates.png',
    alt: 'Artize designer plate',
    className: 'top-0 left-0 w-[62%]',
    speed: 30,
  },
  {
    src: '/products/atrio-magnetic.png',
    alt: 'Atrio magnetic track light',
    className: 'top-[18%] right-0 w-[48%]',
    speed: 70,
  },
  {
    src: '/products/coin-led.png',
    alt: 'Coin LED lights',
    className: 'bottom-0 left-[14%] w-[52%]',
    speed: 50,
  },
]

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Products' }]}
        eyebrow="The Coin collection"
        title="Everything your"
        muted="walls need."
        copy={`${allProducts.length}+ products across ${categories.length} ranges — from the switch you press every morning to the light that sets the evening.`}
        aside={
          <div className="relative aspect-[5/4.4]">
            {collage.map((img) => (
              <Parallax key={img.src} speed={img.speed} className={`absolute ${img.className}`}>
                <div className="relative aspect-square overflow-hidden rounded-xl border border-line shadow-lift studio">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority
                    sizes="300px"
                    className="object-cover"
                  />
                </div>
              </Parallax>
            ))}
          </div>
        }
      />

      <ProductsDirectory products={allProducts}>
        <section className="bg-soft py-12 md:py-16">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading eyebrow="Five ranges" title="Choose your" muted="collection." />
              <p className="max-w-xs text-sm leading-relaxed text-body">
                Each range opens into its full product list, specs and finishes.
              </p>
            </div>
            <div className="mt-10">
              <CategoryBento />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-page flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Featured" title="Customer" muted="favourites." />
            <p className="hidden text-xs text-muted sm:block">Drag to explore →</p>
          </div>
          <div className="container-page mt-8">
            <FeaturedStrip products={featuredProducts} />
          </div>
        </section>
      </ProductsDirectory>

      <section className="container-page pb-4">
        <Reveal className="grid items-center gap-8 rounded-xl border border-line bg-soft p-7 md:grid-cols-[auto_1fr_auto] md:p-10">
          <span className="grid size-14 place-items-center rounded-xl bg-white text-coin shadow-soft">
            <Download className="size-6" />
          </span>
          <div>
            <h2 className="text-3xl leading-none font-bold md:text-4xl">
              Want the full catalogue &amp; price list?
            </h2>
            <p className="mt-2 text-sm text-body">
              We share the latest PDF catalogue and regional price list on request — usually the
              same working day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={mailtoLink(
                'Catalogue request',
                'Hello Coin Electricals, please send me the latest catalogue and price list.',
              )}
            >
              <Mail className="size-4" /> Email us
            </Button>
            <Button
              href={whatsappLink('Hello Coin Electricals, please send me the latest catalogue.')}
              variant="outline"
            >
              WhatsApp
            </Button>
          </div>
        </Reveal>
      </section>
      <CTABand />
    </>
  )
}
