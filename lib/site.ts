export const site = {
  name: 'Coin Electricals',
  legalName: 'Coin Electrical Products Pvt. Ltd.',
  url: 'https://www.coinelectrical.com',
  phoneDisplay: '011-42141142',
  phoneHref: 'tel:+911142141142',
  email: 'coinelectrical@gmail.com',
  whatsapp: '911142141142',
  address: ['145, Functional Industrial Estate', 'Patparganj, Delhi – 110092', 'India'],
  social: {
    facebook: 'https://www.facebook.com/coinelectrical',
    linkedin: 'https://www.linkedin.com/company/coin-electrical',
    twitter: 'https://x.com/coin_electrical',
  },
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
]

export function enquiryMessage(code: string, name: string) {
  const item = code ? `${code} — ${name}` : name
  return `Hello Coin Electricals, please share the current price and details for ${item}.`
}

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function mailtoLink(subject: string, body: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
