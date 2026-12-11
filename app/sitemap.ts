import type { MetadataRoute } from 'next'
import { categories } from '@/data/categories'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/about',
    '/products',
    '/contact',
    '/privacy',
    '/terms',
    ...categories.map((c) => `/products/${c.slug}`),
  ]
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified: new Date() }))
}
