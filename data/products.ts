import { categories, getCategory } from './categories'

/** Prices in the Artize list (1 Apr 2018) are outdated. Flip only after updating every `mrp`. */
export const SHOW_PRICES = false

export type Product = {
  id: string
  category: string
  group: string
  code: string
  name: string
  specs: string[]
  image: string
  finishes?: string[]
  featured?: boolean
  mrp?: number
}

type Row = { code: string; name: string; spec?: string; featured?: boolean }

const images = {
  switches: '/products/artize-switches.png',
  accessories: '/products/modular-accessories.png',
  plates: '/products/designer-plates.png',
  atrio: '/products/atrio-magnetic.png',
  led: '/products/coin-led.png',
}

const plateFinishes = ['White', 'Metallic', 'Fenny', 'Wooden']
const modularCommon = ['240V', 'Grey / White']
const atrioLight = [
  'DC 42V',
  'Beam 120°',
  '3000K / 4000K / 5000K',
  'CRI >90',
  '80 lm/W',
  'Black',
  '2.4G wireless',
]

const products: Product[] = []

function addGroup(
  category: string,
  group: string,
  image: string,
  common: string[],
  rows: Row[],
  finishes?: string[],
) {
  for (const row of rows) {
    const slug = (row.code || row.name).toLowerCase().replace(/[^a-z0-9]+/g, '-')
    products.push({
      id: `${category}--${slug}`,
      category,
      group,
      code: row.code,
      name: row.name,
      specs: row.spec ? [row.spec, ...common] : common,
      image,
      finishes,
      featured: row.featured,
    })
  }
}

/* ---------- 1. Artize switches & sockets ---------- */
const artize = 'artize-switches'
addGroup(
  artize,
  '6A/10AX Switches (1M)',
  images.switches,
  ['6A / 10AX', '1 Module', ...modularCommon],
  [
    { code: 'CA 10101', name: '1 Way Switch', featured: true },
    { code: 'CA 10102', name: '1 Way Switch with LED Indicator' },
    { code: 'CA 10103', name: '2 Way Switch' },
    { code: 'CA 10104', name: 'Bell Push' },
    { code: 'CA 10105', name: 'Bell Push with LED' },
  ],
)
addGroup(
  artize,
  '20A Switches (1M)',
  images.switches,
  ['20A', '1 Module', ...modularCommon],
  [
    { code: 'CA 10121', name: '20A 1 Way Switch' },
    { code: 'CA 10122', name: '20A 1 Way Switch with LED' },
    { code: 'CA 10123', name: '20A 2 Way Switch' },
  ],
)
addGroup(
  artize,
  '10AX Switches (2M)',
  images.switches,
  ['10AX', '2 Module', ...modularCommon],
  [
    { code: 'CA 10131', name: '1 Way Switch' },
    { code: 'CA 10132', name: '1 Way Switch with LED' },
    { code: 'CA 10133', name: '2 Way Switch' },
    { code: 'CA 10134', name: 'Bell Push' },
    { code: 'CA 10135', name: 'Bell Push with LED' },
  ],
)
addGroup(
  artize,
  '20A Switches (2M)',
  images.switches,
  ['20A', '2 Module', ...modularCommon],
  [
    { code: 'CA 10136', name: '20A 1 Way Switch' },
    { code: 'CA 10137', name: '20A 1 Way Switch with LED' },
    { code: 'CA 10138', name: '20A 2 Way Switch' },
  ],
)
addGroup(
  artize,
  '25A/32A DP Switches (2M)',
  images.switches,
  ['2 Module', ...modularCommon],
  [
    { code: 'CA 10140', name: '25A DP Switch with LED', spec: '25A DP' },
    { code: 'CA 10141', name: '32A DP Switch with LED', spec: '32A DP', featured: true },
  ],
)
addGroup(artize, 'Sockets', images.switches, modularCommon, [
  { code: 'CA 10201', name: '6A 2-Pin Socket with Shutter', spec: '1 Module' },
  { code: 'CA 10202', name: '6A 2-in-1 Socket', spec: '1 Module' },
  { code: 'CA 10203', name: 'Multi Socket', spec: '1 Module' },
  { code: 'CA 10204', name: '13A International Socket', spec: '1 Module' },
  { code: 'CA 10301', name: '6&16A Universal Socket', spec: '2 Module', featured: true },
  { code: 'CA 10302', name: '25A Multi Socket', spec: '2 Module' },
  { code: 'CA 10303', name: '6&16A Universal Socket', spec: '3 Module' },
  { code: 'CA 10304', name: '25A Multi Socket', spec: '3 Module' },
])

/* ---------- 2. Dimmers, regulators & accessories ---------- */
const acc = 'modular-accessories'
addGroup(acc, 'Dimmers / Regulators', images.accessories, modularCommon, [
  { code: 'CA 10501', name: 'Mini Dimmer 450W', spec: '1 Module' },
  { code: 'CA 10502', name: '4-Step Fan Regulator', spec: '1 Module' },
  { code: 'CA 10503', name: 'Dimmer 650W', spec: '2 Module' },
  { code: 'CA 10504', name: '5-Step Fan Regulator', spec: '2 Module', featured: true },
  { code: 'CA 10505', name: 'Dimmer 1000W', spec: '2 Module' },
  { code: 'CA 10506', name: '5-Step Fan Regulator Chrome', spec: '2 Module' },
])
addGroup(acc, 'Protection & Power', images.accessories, modularCommon, [
  { code: 'CA 10514', name: '6–32A SP MCB' },
  { code: 'CA 10515', name: 'DP MCB' },
  { code: 'CA 10516', name: 'SP MCCB' },
  { code: 'CA 10517', name: 'DP MCCB' },
  {
    code: 'CA 10518',
    name: 'USB Charger with LED',
    spec: '1 Module · In 85–240V 50/60Hz · Out 5V DC',
    featured: true,
  },
  { code: 'CA 10231', name: '10A Fuse Unit' },
  { code: 'CA 10232', name: '16A Fuse Unit' },
  { code: 'CA 10511', name: 'A/C Starter 6–25A' },
  { code: 'CA 10512', name: 'A/C Starter 32A' },
  { code: 'CA 10601', name: 'Key Tag with DP Switch' },
  { code: 'CA 10602', name: 'Key Tag' },
])
addGroup(acc, 'Comms & Indicators', images.accessories, modularCommon, [
  { code: 'CA 10205', name: 'Neon Indicator Red' },
  { code: 'CA 10206', name: 'TV Coaxial Socket' },
  { code: 'CA 10207', name: 'RJ-11 Telephone Socket' },
  { code: 'CA 10208', name: 'RJ-45 CAT-6 Socket' },
  { code: 'CA 10209', name: 'RJ-45 CAT-5e Socket' },
  { code: 'CA 10210', name: 'RJ-45 Socket' },
  { code: 'CA 10211', name: 'RJ-11 Screw Terminal' },
  { code: 'CA 10212', name: 'RJ-11 Double Socket' },
  { code: 'CA 10401', name: 'Dummy Plate' },
  { code: 'CA 10402', name: 'LED Indicator Red' },
])
addGroup(
  acc,
  'Lamp & Bell',
  images.accessories,
  ['2 Module', ...modularCommon],
  [
    { code: 'CA 10603', name: 'Night Lamp LED' },
    { code: 'CA 10604', name: 'Foot Light LED' },
    { code: 'CA 10605', name: 'Parrot Bell' },
    { code: 'CA 10606', name: 'Buzzer Bell' },
  ],
)

/* ---------- 3. Designer plates ---------- */
const plates = 'plates'
const plateSizes = (
  prefix: string,
  start: number,
  sizes: { modules: string; spec?: string }[],
): Row[] =>
  sizes.map((size, i) => ({
    code: `${prefix} ${start + i}`,
    name: `${size.modules} Module Plate`,
    spec: size.spec ?? `${size.modules} Module`,
  }))

const standardSizes = ['1', '2', '3', '4', '6', '8 (V)', '8 (H)', '12', '18'].map((modules) => ({
  modules,
}))

addGroup(
  plates,
  'Smart Plates',
  images.plates,
  ['Smart frame'],
  plateSizes('CP', 20101, standardSizes),
  plateFinishes,
)
addGroup(
  plates,
  'Nexa Plates',
  images.plates,
  ['Premium bevelled frame'],
  plateSizes('CP', 20201, standardSizes),
  plateFinishes,
)
addGroup(
  plates,
  'Conversion Plates',
  images.plates,
  ['Advanced safety for your home'],
  plateSizes(
    'CP',
    20401,
    ['1', '2', '3', '4', '6', '8', '10', '12', '16', '18'].map((modules) => ({ modules })),
  ),
)
addGroup(
  plates,
  'Glair Plates',
  images.plates,
  ['Mirror / glass finish'],
  [{ code: '', name: 'Glair Mirror Plate', spec: 'Bronze mirror look', featured: true }],
)
const smartSix = products.find((p) => p.code === 'CP 20105')
if (smartSix) smartSix.featured = true

/* ---------- 4. Atrio smart magnetic light ---------- */
const atrio = 'atrio-magnetic-lights'
addGroup(
  atrio,
  'Tracks',
  images.atrio,
  ['DC 42V', 'Up to 300W', 'Up to 50 m run', 'Matt black'],
  [
    {
      code: 'AT-ST-20',
      name: 'Surface Mounted / Suspension Track',
      spec: '27 × 55mm · 1 / 2 / 3 m',
    },
    { code: 'AT-TT-25', name: 'Embedded Trimless Track', spec: '35 × 56mm · 1 / 2 / 3 m' },
  ],
)
addGroup(atrio, 'Diffuser Profile', images.atrio, atrioLight, [
  { code: 'AT-DIF-10', name: 'Diffuser Profile 10W', spec: '10W · 300mm' },
  { code: 'AT-DIF-20', name: 'Diffuser Profile 20W', spec: '20W · 600mm', featured: true },
])
addGroup(atrio, 'Linia Profile', images.atrio, atrioLight, [
  { code: 'AT-LINA-6', name: 'Linia Profile 6W', spec: '6W · 117mm' },
  { code: 'AT-LINA-12', name: 'Linia Profile 12W', spec: '12W · 225mm' },
])
addGroup(atrio, 'Horizon Movable Linia', images.atrio, atrioLight, [
  { code: 'AT-HORZ-6', name: 'Horizon Movable Linia 6W', spec: '6W · 127 × 72mm' },
  { code: 'AT-HORZ-12', name: 'Horizon Movable Linia 12W', spec: '12W · 234 × 72mm' },
])
addGroup(atrio, 'Halo 360 Track Light', images.atrio, atrioLight, [
  { code: 'AT-H360-7', name: 'Halo 360 Track Light 7W', spec: '7W · 110 × 109mm' },
  { code: 'AT-H360-14', name: 'Halo 360 Track Light 14W', spec: '14W · 145 × 118mm' },
  {
    code: 'AT-H360-21',
    name: 'Halo 360 Track Light 21W',
    spec: '21W · 145 × 130mm',
    featured: true,
  },
])
addGroup(
  atrio,
  'Accessories',
  images.atrio,
  [],
  [
    { code: 'TRC-20-1', name: 'Concealed Corner', spec: '80 × 80mm' },
    { code: 'TRC-20-2', name: 'Concealed Corner (Vertical)', spec: '80 × 80mm' },
    { code: 'TRS-20-1', name: 'Surface Horizontal Corner', spec: '80 × 80mm' },
    { code: 'TRS-20-2', name: 'Surface Vertical Corner', spec: '80 × 80mm' },
    { code: 'TRL-20-1', name: 'Direct Conductive Module', spec: '162 × 20 × 19mm' },
    { code: 'TRL-20-2', name: 'Bidirectional Module', spec: '187 × 20 × 19mm' },
    { code: 'RMG-01', name: 'Remote Control', spec: '2.4G wireless' },
    { code: 'MLD-02', name: 'Smart Driver', spec: '100W / 200W · DC 42V · Flicker-free' },
  ],
)

/* ---------- 5. Coin LED (families from the catalogue; specs on request) ---------- */
const led = 'coin-led'
addGroup(
  led,
  'Indoor',
  images.led,
  [],
  [
    { code: '', name: 'COB Light', featured: true },
    { code: '', name: 'Junction Light' },
    { code: '', name: 'Wall Light' },
    { code: '', name: 'Linear Light' },
  ],
)
addGroup(
  led,
  'Outdoor',
  images.led,
  [],
  [
    { code: '', name: 'Street Light' },
    { code: '', name: 'Flood Light' },
  ],
)
addGroup(
  led,
  'Strip & Power',
  images.led,
  [],
  [
    { code: '', name: 'COB Strip Light' },
    { code: '', name: 'SMPS' },
  ],
)

export const allProducts = products
export const featuredProducts = products.filter((product) => product.featured)

export function getProducts(categorySlug: string) {
  return products.filter((product) => product.category === categorySlug)
}

export { categories, getCategory }
