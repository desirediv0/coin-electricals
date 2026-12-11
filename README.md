# Coin Electricals — website

Static product website for Coin Electrical Products Pvt. Ltd. Built with Next.js (App Router, static export), Tailwind CSS v4, framer-motion and lucide-react. No backend.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site in ./out
pnpm format       # Prettier (+ Tailwind class sorting)
pnpm lint         # TypeScript check
```

## Deploy

`pnpm build` writes a plain static site to `out/`. Upload that folder to any static host (Netlify, Vercel, Cloudflare Pages, S3).

nginx on a VPS:

```nginx
server {
  server_name coinelectrical.com www.coinelectrical.com;
  root /var/www/coin/out;
  location / { try_files $uri $uri.html $uri/ =404; }
}
```

## Add a product

Open `data/products.ts`, find the right `addGroup(...)` call and add a row:

```ts
{ code: 'CA 10107', name: 'New Switch', spec: '10AX' },
```

- `group` must be one of the category's `groups` in `data/categories.ts`.
- Add `featured: true` to show it in the home carousel.
- Images live in `public/products/`.
- Prices are hidden; set `SHOW_PRICES = true` only after filling current `mrp` values.

Contact details (phone, email, address, social links) are in `lib/site.ts`.
