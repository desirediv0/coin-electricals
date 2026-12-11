import Link from 'next/link'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/PageHero'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export type LegalSection = { id: string; title: string; body: React.ReactNode }

/** Shared layout for Terms and Privacy: hero, sticky contents list, numbered sections. */
export function LegalPage({
  label,
  title,
  muted,
  copy,
  updated,
  sections,
}: {
  label: string
  title: string
  muted: string
  copy: string
  updated: string
  sections: LegalSection[]
}) {
  return (
    <>
      <PageHero
        size="md"
        crumbs={[{ label: 'Home', href: '/' }, { label }]}
        eyebrow={`Last updated · ${updated}`}
        title={title}
        muted={muted}
        copy={copy}
      />

      <section className="container-page grid grid-cols-1 gap-10 py-12 md:py-16 lg:grid-cols-[240px_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="eyebrow">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-body transition-colors hover:border-coin hover:text-ink"
                  >
                    <span className="mr-2 font-display font-bold text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl min-w-0">
          {sections.map((s, i) => (
            <Reveal key={s.id}>
              <article
                id={s.id}
                className={cn('scroll-mt-28 py-8', i > 0 && 'border-t border-line')}
              >
                <h2 className="flex items-baseline gap-3 text-2xl font-bold md:text-3xl">
                  <span className="text-coin">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                <div className="legal mt-4 space-y-3 text-[15px] leading-relaxed text-body [&_a]:font-semibold [&_a]:text-coin [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
                  {s.body}
                </div>
              </article>
            </Reveal>
          ))}

          <div className="mt-6 rounded-xl border border-line bg-soft p-6">
            <p className="font-display text-xl font-bold uppercase">Questions about this page?</p>
            <p className="mt-2 text-sm text-body">
              Write to{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-coin hover:underline">
                {site.email}
              </a>
              , call {site.phoneDisplay}, or use our{' '}
              <Link href="/contact" className="font-semibold text-coin hover:underline">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
