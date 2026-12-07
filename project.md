# AquaZone — Project

A no-backend ecommerce shop for an ornamental-fish seller, built with Next.js
(App Router, TypeScript). It is also a reusable template: the same
codebase can become another shop by editing two files.

## What it is

- **Shop:** AquaZone — guppies, mollies and other ornamental fish, plus
  Fish Food, Medicine and Accessories categories. The non-fish categories
  currently contain only preview-only `sample: true` example items (hidden
  on the live site) until the owner adds real products.
- **Origin:** built from a previous food-shop template and rebranded
  for this fish seller. No wording, images, logo or code was
  copied from any outside template.
- **Stack:** Next.js 16.4.6, React 19.3.1, TypeScript 5.5.4, plain
  CSS (no framework), plus `framer-motion` and `react-icons` (home
  testimonials) and `gray-matter` + `marked` (blog `.md` files). No
  backend, no database, no accounts.
- **Data:** everything is local. Products, copy and config live in
  TypeScript files in `src/lib/`; the cart, orders and messages are
  saved in the browser's localStorage.
- **Pages:** 20 pages pre-rendered at build time (11 top-level pages,
  6 product pages, 3 blog post pages); with the generated 404 and
  error pages that is 22 routes in all (see `architecture.md`). Blog
  post pages grow by one per `.md` file in `content/blog/`. The 11 top-level pages are:
  home, products, the four category pages (`/fish`, `/fish-food`,
  `/medicine`, `/accessories`), cart, checkout, about, blog and contact.

## Features

- Home page: blue hero (80% of screen height, centred copy) with the
  navbar sitting on the hero gradient on desktop, straight scrolling-text
  ribbon as its own section between hero and fish, a Fish-only preview
  section (first four Fish-category products; hovering a card shows its
  description and price and the whole card links to the product page), a
  dark/photo split aquarium panel, a second preview section in the same
  style showing only Fish Food / Medicine / Accessories (max four), a care
  panel, testimonials and a journal preview. The former "After Order
  Confirmation" home section and its `HowSteps` component were removed.
- Categories: four own pages — `/fish` (grouped under Guppies, Mollies and
  Community fish), `/fish-food`, `/medicine`, `/accessories` — sharing the
  `CategoryPage` component. The `/products` page lists every category in
  grouped sections with "Jump to" anchors, live search (matches name,
  search keywords and category label) and sorting (featured, price
  low→high, price high→low, size small→large for fish groups only).
- Product pages: works for all four categories — price, description,
  size/sizeLabel, age (fish), tag, quantity, add to cart, related products
  (same main category first). Fish show "Care notes"; other categories
  show "Details". All catalogue helpers filter out `sample: true` items
  on the live site (`isVisibleOnSite()`), and sample product pages 404
  there, while samples show in the owner's `npm run dev` preview.
- Cart: add to cart from a product page, header cart icon with count, cart
  sidebar (drawer) with quantities, remove, subtotal, flat Tk 120
  delivery, total. Re-adding the same item increases its quantity.
  `/cart` is a fallback page with the same behaviour.
- Checkout (delivery only): name, delivery address and phone — all
  required. Placing an order saves it in the browser and shows an
  order number (e.g. `AZ-…`). No payment is taken.
- Order email: if `shopOwnerEmail` is set in `src/lib/site.ts`,
  checkout shows an "Email order to the shop" button that opens the
  visitor's own email app with a pre-filled order (mailto). If it is
  not set, checkout shows copyable order text instead.
- About, blog (one `.md` file per post in `content/blog/`, each with
  its own page; see `ADDING-BLOG-POSTS.md`), contact (form saved in
  the browser only).

## Money — Tk

- Every price is shown in **Tk**. These are **sample prices** for the fish
  placeholder products; replace them with real prices when known.
- Money is stored as **plain amounts in Tk**, not as whole
  hundredths: Tk 11.50 is stored as `11.5`, the Tk 120 delivery fee as
  `120`, a Tk 80 extra fish as `80`. Every money value is only
  formatted for display via `formatPrice()`, which adds the currency
  label and always shows two decimals (`11.5` becomes `Tk 11.50`,
  `120` becomes `Tk 120.00`).
- Delivery is a **flat Tk 120** on every delivery order, no
  free-delivery threshold. Extra fish: Tk 80.
- Example: 1 × Rainbow Guppy = Tk 180.00 (`180`) + Tk 120 (`120`)
  = Tk 300.00 (`300`).

## Run it

Requires Node 20.9 or newer — Next.js 16 no longer runs on Node 18.
Node 22 or 24 is recommended. `.nvmrc` pins Node 24, so `nvm use`
selects it automatically.

```bash
nvm use          # reads .nvmrc → Node 24 (skip if already on Node 20.9+)
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (22 pre-rendered routes today)
npm start        # serve the production build
```

This project uses **npm**: `package-lock.json` is the only lockfile,
so run `npm install` (or `npm ci`) and never add a `pnpm-lock.yaml`.

`next.config.mjs` sets `turbopack.root` to this project folder, so the
build does not warn about a `package-lock.json` in a parent folder.

## Project layout

```
src/app/            Routes: page.tsx, products/, products/[slug]/, fish/,
                    fish-food/, medicine/, accessories/, cart/, checkout/,
                    about/, blog/, contact/, layout.tsx, globals.css
                    (all styling, theme variables)
src/components/     Header, Footer, ProductCard, ProductDetail,
                    CategoryPage, ArrowWindow, CartButton, CartDrawer,
                    FishDoodles
src/lib/site.ts     THE config file — brand, hero, contact, money,
                    owner email, theme reference (edit this to rebrand)
src/lib/products.ts Catalogue — products, categories, testimonials,
                    price formatting
src/lib/blog.ts     Blog posts — reads `content/blog/*.md` files
content/blog/       Blog posts, one `.md` file per post (see
                    ADDING-BLOG-POSTS.md)
src/lib/shop.ts     Thin re-export from site.ts (do not set the
                    email here)
src/lib/cart.tsx    Cart state (React context + localStorage),
                    PlacedOrder type, saveOrder()
public/images/      All local images, including simple SVG fish placeholders
CUSTOMIZE.md        Step-by-step reuse guide for another business
ADDING-PRODUCTS.md  Owner guide: add unlimited products (copy a block,
                    photo in public/images/, rebuild)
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

1. **Real fish details and prices** — images, prices and care notes are
   placeholder/sample content and need the owner's real information.
   Fish Food, Medicine and Accessories still need real products, photos
   and prices; today they have only `sample: true` examples (visible in
   the owner's preview, hidden on the live site). See
   `ADDING-PRODUCTS.md` for the add-a-product steps.
2. **Shop-owner email** — `shopOwnerEmail` in `src/lib/site.ts` is
   still empty, so the email-order button is not active yet.
3. **No automated tests** — verification is build + smoke tests +
   manual checklists; see `testing.md`.
