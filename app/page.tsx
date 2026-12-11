import { CTABand } from '@/components/CTABand'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { Hero } from '@/components/home/Hero'
import {
  CertifiedQuality,
  Collection,
  Fundamentals,
  HomeFAQ,
  StatsStrip,
  StoryTeaser,
} from '@/components/home/Sections'
import { categories } from '@/data/categories'
import { featuredProducts, getProducts } from '@/data/products'

export default function HomePage() {
  const counts = Object.fromEntries(categories.map((c) => [c.slug, getProducts(c.slug).length]))
  return (
    <>
      <Hero />
      <StatsStrip />
      <StoryTeaser />
      <Collection counts={counts} />
      <FeaturedProducts products={featuredProducts} />
      <Fundamentals />
      <CertifiedQuality />
      <CTABand />
      <HomeFAQ />
    </>
  )
}
