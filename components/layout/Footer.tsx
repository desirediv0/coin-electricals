import Link from 'next/link'
import { categories } from '@/data/categories'
import { Logo } from '@/components/ui/Logo'
import { navLinks, site, whatsappLink } from '@/lib/site'

export function Footer() {
  return (
    <footer className="border-t border-line bg-soft">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:py-16 lg:grid-cols-[1.4fr_0.8fr_1fr_0.9fr_1.3fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-body">
            Precision switches, sockets &amp; lighting — manufactured in Delhi since 1989.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              ['Facebook', site.social.facebook],
              ['LinkedIn', site.social.linkedin],
              ['X', site.social.twitter],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-body transition-colors hover:border-coin hover:text-coin"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="Explore">
          {navLinks.map((link) => (
            <FooterLink key={link.href} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Collection">
          <FooterLink href="/products">All products</FooterLink>
          {categories.map((category) => (
            <FooterLink key={category.slug} href={`/products/${category.slug}`}>
              {category.shortName}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Legal">
          <FooterLink href="/privacy">Privacy Policy</FooterLink>
          <FooterLink href="/terms">Terms of Use</FooterLink>
          <FooterLink href="/contact">Support</FooterLink>
        </FooterColumn>

        <FooterColumn title="Visit us">
          <address className="text-sm leading-relaxed text-body not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={site.phoneHref}
            className="w-fit text-sm font-medium break-all transition-colors hover:text-coin"
          >
            {site.phoneDisplay}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="w-fit text-sm font-medium break-all transition-colors hover:text-coin"
          >
            {site.email}
          </a>
          <a
            href={whatsappLink('Hello Coin Electricals, I have an enquiry.')}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-sm font-medium break-all transition-colors hover:text-coin"
          >
            WhatsApp us
          </a>
        </FooterColumn>
      </div>

      <div className="container-page flex flex-col gap-3 border-t border-line py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link
            href="/privacy"
            className="py-1 font-medium text-body transition-colors hover:text-coin"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="py-1 font-medium text-body transition-colors hover:text-coin"
          >
            Terms of Use
          </Link>
          <span className="w-full sm:w-auto">ISI · ISO · CE certified · Made in India</span>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="mb-1 eyebrow text-coin">{title}</p>
      {children}
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="w-fit py-0.5 text-sm text-body transition-colors hover:text-coin">
      {children}
    </Link>
  )
}
