import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import type { Metadata } from 'next'
import { ContactSection } from '@/components/ContactSection'
import { FAQ, type FAQItem } from '@/components/FAQ'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/PageHero'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Coin Electrical Products Pvt. Ltd., Patparganj, Delhi — product enquiries, current pricing, dealership and OEM partnerships.',
  openGraph: { title: 'Contact | Coin Electricals', images: ['/products/artize-switches.png'] },
}

const quickActions = [
  { icon: Phone, label: 'Call us', value: site.phoneDisplay, href: site.phoneHref },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with our team',
    href: whatsappLink('Hello Coin Electricals, I have an enquiry.'),
  },
]

const mapQuery = 'Functional Industrial Estate, Patparganj, Delhi 110092'

const faqs: FAQItem[] = [
  {
    question: 'How quickly will you reply?',
    answer:
      'Usually within one working day. For anything urgent, call us on ' + site.phoneDisplay + '.',
  },
  {
    question: 'Can I get current prices and the catalogue?',
    answer:
      'Yes — send an enquiry or WhatsApp us and we share the latest catalogue and price list for your region.',
  },
  {
    question: 'How do I become a Coin dealer?',
    answer:
      'Choose "Dealership" in the form with your city and business details. Our sales team will walk you through dealer pricing and terms.',
  },
  {
    question: 'Do you take OEM and private-label orders?',
    answer:
      'Yes. We manufacture switches, sockets and lighting at our Delhi plant under partner brands. Pick "OEM & Private label" and tell us what you need.',
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Let's talk"
        title="Let's make"
        muted="something last."
        copy="Product details, current pricing, dealer enquiries or your next project — reach us whichever way suits you."
      >
        <div className="grid gap-3 sm:grid-cols-3 lg:max-w-4xl">
          {quickActions.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              className="group flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition-all hover:-translate-y-1 hover:border-coin/40 hover:shadow-soft"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-coin/10 text-coin transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-8deg]">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] text-muted">{label}</span>
                <span className="block truncate text-sm font-semibold">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </PageHero>

      <ContactSection />

      <section className="container-page py-12 md:py-16">
        <Reveal className="relative overflow-hidden rounded-xl border border-line">
          <iframe
            title="Coin Electricals on Google Maps"
            src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-80 w-full md:h-[420px]"
          />
          <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] flex-col gap-3 rounded-xl border border-line bg-white/95 p-4 shadow-lift backdrop-blur sm:flex-row sm:items-center">
            <span className="flex items-start gap-2 text-sm">
              <MapPin className="mt-0.5 size-4 shrink-0 text-coin" />
              <span>
                <strong className="block">{site.legalName}</strong>
                <span className="text-body">{site.address.slice(0, 2).join(', ')}</span>
              </span>
            </span>
            <Button
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`}
              variant="dark"
              className="shrink-0"
            >
              <Navigation className="size-4" /> Get directions
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="container-page grid gap-10 pb-12 md:pb-16 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="Before you write" title="Good to" muted="know." />
        <Reveal delay={0.1}>
          <FAQ items={faqs} />
        </Reveal>
      </section>
    </>
  )
}
