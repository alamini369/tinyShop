# Verdant Bowl — Project

A no-backend ecommerce shop for a small salad bar, built with Next.js
(App Router, TypeScript). It is also a reusable template: the same
codebase can become another shop by editing two files.

## What it is

- **Shop:** Verdant Bowl — fresh salads, chopped daily.
- **Origin:** built from an exported static site inspired by a salad
  template the owner liked. No wording, images, logo or code was
  copied from that template.
- **Stack:** Next.js 16.4.6, React 19.3.1, TypeScript 5.5.4, plain
  CSS (no framework). No backend, no database, no accounts.
- **Data:** everything is local. Products, copy and config live in
  TypeScript files in `src/lib/`; the cart, orders and messages are
  saved in the browser's localStorage.
- **Pages:** 13 pages pre-rendered at build time (7 top-level pages
  plus 6 product pages); with the generated 404 and error pages that is
  15 routes in all (see `architecture.md`).

## Features

- Home page: lime hero (70% of screen height, centred copy), straight
  scrolling-text ribbon straddling the hero/next-section seam, menu
  preview, 3 claim cards ("Why Verdant Bowl"), how-it-works, farm
  section, testimonials, journal preview.
- Menu: 6 bowls with live search, category filters (Greens / Grains /
  Noodles) and sorting (featured, price low→high, price high→low,
  calories low→high, protein high→low).
- Product pages: ingredients, calories, protein, price, quantity,
  add to cart, related bowls.
- Cart: add-to-cart everywhere, header cart icon with count, cart
  sidebar (drawer) with quantities, remove, subtotal, flat Tk 120
  delivery, total. Re-adding the same bowl increases its quantity.
  `/cart` is a fallback page with the same behaviour.
- Checkout (delivery only): name, delivery address and phone — all
  required. Placing an order saves it in the browser and shows an
  order number (e.g. `VB-…`). No payment is taken.
- Order email: if `shopOwnerEmail` is set in `src/lib/site.ts`,
  checkout shows an "Email order to the shop" button that opens the
  visitor's own email app with a pre-filled order (mailto). If it is
  not set, checkout shows copyable order text instead.
- About, blog (3 journal notes), contact (form saved in the browser
  only), footer newsletter signup (saved in the browser only).

## Money — Tk

- Every price is shown in **Tk**. The numbers were only relabelled,
  not converted: bowls are Tk 10.95–13.25 (the old dollar numbers).
  Real Tk prices are still needed — see `plan.md`.
- Money is stored as **plain amounts in Tk**, not as whole
  hundredths: Tk 11.50 is stored as `11.5`, the Tk 120 delivery fee as
  `120`, a Tk 0.75 topping as `0.75`. Every money value is only
  formatted for display via `formatPrice()`, which adds the currency
  label and always shows two decimals (`11.5` becomes `Tk 11.50`,
  `120` becomes `Tk 120.00`).
- Delivery is a **flat Tk 120** on every delivery order, no
  free-delivery threshold. Extra topping: Tk 0.75.
- Example: 1 × Rainbow Crunch Bowl = Tk 11.50 (`11.5`) + Tk 120 (`120`)
  = Tk 131.50 (`131.5`).

## Run it

Requires Node 20.9 or newer — Next.js 16 no longer runs on Node 18.
Node 22 or 24 is recommended. `.nvmrc` pins Node 24, so `nvm use`
selects it automatically.

```bash
nvm use          # reads .nvmrc → Node 24 (skip if already on Node 20.9+)
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (15 pre-rendered routes)
npm start        # serve the production build
```

This project uses **npm**: `package-lock.json` is the only lockfile,
so run `npm install` (or `npm ci`) and never add a `pnpm-lock.yaml`.

`next.config.mjs` sets `turbopack.root` to this project folder, so the
build does not warn about a `package-lock.json` in a parent folder.

## Project layout

```
src/app/            Routes: page.tsx, products/, products/[slug]/, cart/,
                    checkout/, about/, blog/, contact/, layout.tsx,
                    globals.css (all styling, theme variables)
src/components/     Header, Footer, ProductCard, ProductDetail,
                    CartButton, CartDrawer
src/lib/site.ts     THE config file — brand, hero, contact, money,
                    owner email, theme reference (edit this to rebrand)
src/lib/products.ts Catalogue — products, categories, testimonials,
                    journal posts, price formatting
src/lib/shop.ts     Thin re-export from site.ts (do not set the
                    email here)
src/lib/cart.tsx    Cart state (React context + localStorage),
                    PlacedOrder type, saveOrder()
public/images/      All 10 photos, local — no external hotlinks
CUSTOMIZE.md        Step-by-step reuse guide for another business
architecture.md     How the app is put together
data-schema.md      Every data type and storage key
testing.md          How to verify the shop
plan.md             What is done, open decisions, next steps
content.md          Every word on the site and where it lives
```

## Reuse for another business

Copy the whole project folder, then edit only `src/lib/site.ts`
(brand, hero, contact, currency, delivery fee, owner email) and
`src/lib/products.ts` (products, categories, testimonials, journal),
swap the photos in `public/images/`, and follow `CUSTOMIZE.md`.
Storage keys are derived from the brand slug, so two shops copied
from this template never share a cart.

## Known open items

1. **Real Tk prices** — two ready menus were prepared (straight FX
   conversion, and market-based Dhaka prices); the owner has not
   picked one yet, and no prices were changed.
2. **Shop-owner email** — `shopOwnerEmail` in `src/lib/site.ts` is
   still empty, so the email-order button is not active yet.
3. **No automated tests** — verification is build + smoke tests +
   manual checklists; see `testing.md`.
