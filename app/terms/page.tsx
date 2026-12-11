import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage, type LegalSection } from '@/components/LegalPage'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `Terms for using the ${site.name} website and its product information.`,
}

const sections: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Using this website',
    body: (
      <p>
        This website is run by {site.legalName}. By using it you agree to these terms. If you do not
        agree, please do not use the site.
      </p>
    ),
  },
  {
    id: 'products',
    title: 'Product information',
    body: (
      <>
        <p>
          We try to keep product names, codes, images and specifications accurate, but they are for
          general information only.
        </p>
        <ul>
          <li>Images are representative; actual colour and finish may vary slightly.</li>
          <li>Designs and specifications may change without notice.</li>
          <li>Please confirm details with us or your dealer before ordering or installing.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'pricing',
    title: 'Prices & orders',
    body: (
      <p>
        Prices are not listed on this website and vary by region and quantity. Sending an enquiry is
        not an order. Orders, prices, delivery and payment are agreed directly with {site.name} or
        an authorised dealer.
      </p>
    ),
  },
  {
    id: 'installation',
    title: 'Installation & safety',
    body: (
      <p>
        Electrical products must be installed by a qualified electrician, following applicable
        Indian standards and the instructions supplied with the product. We are not responsible for
        damage caused by incorrect installation, misuse or unauthorised modification.
      </p>
    ),
  },
  {
    id: 'warranty',
    title: 'Warranty',
    body: (
      <p>
        Any warranty is governed by the terms supplied with the product or agreed at the time of
        purchase, not by this website.
      </p>
    ),
  },
  {
    id: 'ip',
    title: 'Trademarks & content',
    body: (
      <p>
        The Coin name and logo, Artize, Atrio and all text, images and designs on this site belong
        to {site.legalName}. You may not copy, reuse or reproduce them for commercial purposes
        without our written permission.
      </p>
    ),
  },
  {
    id: 'links',
    title: 'Links to other sites',
    body: (
      <p>
        Links to WhatsApp, maps, email or social media are provided for convenience. We are not
        responsible for the content or policies of those services.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        The website is provided &ldquo;as is&rdquo;. To the extent permitted by law, we are not
        liable for any loss arising from use of the site or reliance on its content.
      </p>
    ),
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: (
      <p>
        How we handle information you share with us is explained in our{' '}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of India, and courts in Delhi have jurisdiction over
        any dispute. We may update these terms at any time; the date at the top shows the latest
        version.
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      label="Terms of Use"
      title="Terms of"
      muted="use."
      copy="The ground rules for using this website and the product information on it."
      updated="December 2026"
      sections={sections}
    />
  )
}
