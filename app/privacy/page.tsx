import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/LegalPage'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.legalName} collects, uses and protects information shared through this website.`,
}

const sections: LegalSection[] = [
  {
    id: 'scope',
    title: 'Who we are',
    body: (
      <p>
        This website is operated by {site.legalName}, {site.address.join(', ')}. This policy
        explains what information we receive when you use the site, and how we handle it.
      </p>
    ),
  },
  {
    id: 'collect',
    title: 'What we collect',
    body: (
      <>
        <p>We only receive information you choose to send us, for example when you:</p>
        <ul>
          <li>fill in the enquiry form (name, phone, email, city, company, message),</li>
          <li>email us, call us, or message us on WhatsApp,</li>
          <li>request a price, catalogue, dealership or OEM discussion.</li>
        </ul>
        <p>
          Like most websites, our hosting provider may also log basic technical data such as IP
          address, browser type and pages visited, to keep the site secure and working.
        </p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <ul>
        <li>to reply to your enquiry and share prices, catalogues or product details,</li>
        <li>to process dealership, project and OEM requests,</li>
        <li>to improve our products, service and this website,</li>
        <li>to meet legal or regulatory obligations.</li>
      </ul>
    ),
  },
  {
    id: 'sharing',
    title: 'Sharing',
    body: (
      <p>
        We do not sell or rent your personal information. We may share it with our authorised
        dealers or distributors only to serve your enquiry, with service providers who help us run
        the business, or where the law requires it.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    body: (
      <p>
        Some links open other services, such as WhatsApp, your email app, Google Maps or our social
        media pages. Information you share there is handled under those services&apos; own privacy
        policies.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: (
      <p>
        This website does not use advertising or tracking cookies. If we add analytics in the
        future, this policy will be updated first.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'Storage & security',
    body: (
      <p>
        We keep enquiry details only as long as needed to respond and maintain business records, and
        take reasonable steps to protect them. No method of sending data over the internet is
        completely secure.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your choices',
    body: (
      <p>
        You can ask us to see, correct or delete the personal information you have shared with us,
        or to stop contacting you, by writing to <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. The date at the top of this page shows when it
        was last changed.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy Policy"
      title="Privacy"
      muted="policy."
      copy="What we collect when you contact us, why, and how we keep it safe. Short and plain."
      updated="December 2026"
      sections={sections}
    />
  )
}
