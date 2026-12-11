import type { Metadata } from 'next'
import { Reveal } from '@/components/motion/Reveal'
import { TextReveal } from '@/components/motion/TextReveal'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/SectionHeading'
import { categories } from '@/data/categories'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center py-16">
      <Eyebrow>Error 404</Eyebrow>
      <TextReveal
        className="mt-5 text-[clamp(64px,12vw,168px)] leading-[0.82] font-extrabold tracking-[-0.03em]"
        lines={[{ text: 'Lost the' }, { text: 'connection.', className: 'text-stone' }]}
      />
      <Reveal delay={0.3}>
        <p className="mt-6 max-w-md text-body">
          This page doesn&apos;t exist or has moved. Try one of our ranges instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/products" variant="outline">
            All products
          </Button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.slug}>
              <a
                href={`/products/${c.slug}`}
                className="inline-block rounded-full border border-line px-4 py-2 text-xs font-semibold text-body transition-colors hover:border-coin hover:text-coin"
              >
                {c.shortName}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
