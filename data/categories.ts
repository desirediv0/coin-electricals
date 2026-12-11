export type Category = {
  slug: string
  name: string
  shortName: string
  eyebrow: string
  tagline: string
  description: string
  image: string
  groups: string[]
  certifications: string[]
}

export const categories: Category[] = [
  {
    slug: 'artize-switches',
    name: 'Artize Switches & Sockets',
    shortName: 'Switches & Sockets',
    eyebrow: 'Artize modular range',
    tagline: 'Beautifully built, right down to the last connection.',
    description:
      'Modular switches and sockets with silver contacts, a clip-lock body and premium polycarbonate — in 1, 2 and 3 module sizes, from 6A to 32A.',
    image: '/products/artize-switches.png',
    groups: [
      '6A/10AX Switches (1M)',
      '20A Switches (1M)',
      '10AX Switches (2M)',
      '20A Switches (2M)',
      '25A/32A DP Switches (2M)',
      'Sockets',
    ],
    certifications: ['ISI', 'IS 3854', 'IS 1293'],
  },
  {
    slug: 'modular-accessories',
    name: 'Dimmers, Regulators & Accessories',
    shortName: 'Accessories',
    eyebrow: 'Everyday control',
    tagline: 'The thoughtful details behind a more connected home.',
    description:
      'Dimmers, fan regulators, MCBs, USB chargers, data and TV sockets, indicators, night lamps and bells — all in the Artize modular format.',
    image: '/products/modular-accessories.png',
    groups: ['Dimmers / Regulators', 'Protection & Power', 'Comms & Indicators', 'Lamp & Bell'],
    certifications: ['ISI', 'IS 3854', 'IS 1293'],
  },
  {
    slug: 'plates',
    name: 'Designer Plates',
    shortName: 'Designer Plates',
    eyebrow: 'Artize finishes',
    tagline: 'A finishing touch that belongs in your space.',
    description:
      'Smart, Nexa, Conversion and Glair plates from 1 to 18 modules, in White, Metallic, Fenny and Wooden finishes.',
    image: '/products/designer-plates.png',
    groups: ['Smart Plates', 'Nexa Plates', 'Conversion Plates', 'Glair Plates'],
    certifications: ['ISI'],
  },
  {
    slug: 'atrio-magnetic-lights',
    name: 'Atrio Smart Magnetic Light',
    shortName: 'Atrio Magnetic',
    eyebrow: 'Smart magnetic light',
    tagline: 'Light that clicks into place — and moves when you do.',
    description:
      'A 42V magnetic track system with diffuser, linia, horizon and Halo 360 lights. Tunable 3000–6000K, dimmable 5–100%, controlled over 2.4G wireless.',
    image: '/products/atrio-magnetic.png',
    groups: [
      'Tracks',
      'Diffuser Profile',
      'Linia Profile',
      'Horizon Movable Linia',
      'Halo 360 Track Light',
      'Accessories',
    ],
    certifications: ['CE', 'RoHS'],
  },
  {
    slug: 'coin-led',
    name: 'Coin LED',
    shortName: 'Coin LED',
    eyebrow: 'LED lighting',
    tagline: "We don't just light up spaces — we illuminate possibilities.",
    description:
      'COB and junction downlights, wall and linear lights, LED strip, SMPS drivers, street and flood lights for homes, offices and outdoor spaces.',
    image: '/products/coin-led.png',
    groups: ['Indoor', 'Outdoor', 'Strip & Power'],
    certifications: [],
  },
]

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}
