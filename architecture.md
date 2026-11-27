# Verdant Bowl — Architecture

## Overview

A static, no-backend Next.js 16 App Router shop. All pages are
pre-rendered at build time (`next build` → 15 pre-rendered routes:
13 pages plus the generated 404 and error pages). There
is no server code, no API route, no database and no authentication.
Anything that changes at runtime (cart, orders, contact messages,
newsletter signups) lives in the visitor's browser, in localStorage.

```
Visitor
  └─ Static pages (Next.js, pre-rendered)
       ├─ src/app/**        routes + layout + global CSS
       ├─ src/components/** Header, Footer, cards, cart drawer
       └─ src/lib/**        config, catalogue, cart state
  └─ Browser localStorage  cart, orders, contact messages,
                            newsletter signups
```

## Rendering

- **Framework:** Next.js 16.4.6, React 19.3.1, App Router, `src/`
  layout, TypeScript 5.5.4 with `strict: true` (`tsconfig.json`).
- **Pages:** every route is a static page. `/products/[slug]` uses
  `generateStaticParams()` over the 6 products, so all 6 product
  pages exist at build time.
- **Client vs server:** pages are server components by default.
  Interactivity lives in client components (`"use client"`):
  `src/lib/cart.tsx` (cart context), `CartDrawer`, `CartButton`,
  `Header` (search, hamburger menu), `ProductDetail`, the menu
  page (search/filter/sort state) and the checkout/contact forms.
- **No data fetching:** no `fetch`, no API routes, no external
  requests at runtime. The catalogue is imported as a constant.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, ribbon, menu preview, claim cards, how-it-works, farm, testimonials, journal |
| `/products` | All 6 bowls: search, category filter, sort |
| `/products/[slug]` | One bowl: ingredients, nutrition, quantity, add to cart, related bowls |
| `/cart` | Cart page (fallback; the header cart icon opens the drawer instead) |
| `/checkout` | Delivery form → order confirmation with order number |
| `/about` | Farm story, facts, how-it-works |
| `/blog` | The 3 journal notes |
| `/contact` | Contact form (saved in the browser only) |

## Configuration-driven template

The app is built to be rebranded by editing two files:

- `src/lib/site.ts` — `siteConfig`: brand name/slug, tagline, hero
  copy, claims, ribbon text, about copy, address/hours, currency
  label, delivery fee, extra topping price, order prefix, owner
  email, footer copy, theme reference. `storageKeys` are derived
  from `brandSlug`, so a copied shop never shares a cart with the
  original.
- `src/lib/products.ts` — `PRODUCTS`, `CATEGORIES`, `TESTIMONIALS`,
  `JOURNAL`, plus `formatPrice()` (reads currency from `site.ts`).
- `src/lib/shop.ts` — thin re-export from `site.ts`. Never set the
  owner email there.
- `CUSTOMIZE.md` — the step-by-step reuse guide; `README.md`
  points to it.

A grep check confirms the brand name and slug appear in `src/`
only in `site.ts`.

## State: cart

`src/lib/cart.tsx` — `CartProvider` (React context, wraps the app
in `src/app/layout.tsx`):

- `lines: CartLine[]` (`{ slug, qty }`), loaded from localStorage
  on mount; unknown slugs are dropped, a damaged saved cart is
  ignored and the cart starts empty. Saved back on every change.
- Derived values: `lines` (with product + line total), `count`,
  `subtotal`, `deliveryFee` (0 when the cart is empty, otherwise
  the flat fee), `total`.
- Actions: `add(slug, qty?)` (re-adding increases quantity, capped
  at 99), `remove(slug)`, `setQty(slug, qty)` (0 removes the line),
  `clear()`, plus drawer state `isCartOpen/openCart/closeCart` and
  `lastAdded` (for the "added" feedback).
- Orders: `saveOrder(order)` prepends a `PlacedOrder` to the
  orders list in localStorage. No order is ever sent anywhere by
  the app itself.

## Checkout flow

1. Visitor fills name, delivery address, phone (all required).
2. On submit the app builds a `PlacedOrder`:
   `orderNumber = <orderPrefix>-<Date.now().toString(36).toUpperCase()>`
   (e.g. `VB-…`), `placedAt = new Date().toISOString()`,
   `fulfilment: "delivery"`, lines with name/qty/price snapshot,
   subtotal, delivery fee, total.
3. The order is saved with `saveOrder()` and the cart is cleared.
4. Confirmation page shows the order number and total.
5. If `shopOwnerEmail` is set, a mailto button opens the visitor's
   email app with a pre-filled order email (subject
   `New order <orderNumber>`). The visitor still has to press Send.
   If it is not set, the page shows copyable order text instead.

## Styling and layout

- One stylesheet: `src/app/globals.css` (~350 lines). Theme colours
  are CSS variables in `:root` (marked "Theme"); `site.ts` carries
  a reference copy — change both together.
- Palette: lime hero gradient (`#f4fade → #eef7cf → #dcefb2`),
  deep green headlines (`#14401f`), orange accents (`#ff4b1e`),
  cream sections (`#fdf8ec`), paper cards (`#fffdf6`).
- Header: brand name only on the left; on the right, one bordered
  group with sharp square corners (border-radius 0) in this order:
  search icon (no label), hamburger (3 uneven-length lines),
  cart icon only (no label), Order Now last. Nav links live behind
  the hamburger on all screen sizes; the popup is 19rem wide with a
  fade/slide-down animation. Header z-index 30, popup z-index 100
  (above the hero), below the cart drawer overlay (40) / drawer (50).
- Hero: `min-height: 70vh`, flex column, copy vertically centred.
  The bowl photo was removed, so the hero is centred text only.
- Ribbon: a straight orange strip with no border, background at 50%
  transparency (white text stays solid), text scrolling straight
  along it. It sits between the hero and the bowls section (the
  centred icon + four sales lines) and straddles the seam (negative
  margins pull it over the hero's bottom padding and that section's
  top padding), so it crosses no component.
- Hero copy is centred, max-width 48rem. Responsive breakpoint
  760px (stacked hero grid, adjusted paddings).
- `prefers-reduced-motion`: ribbon scroll and nav popup animation
  are disabled.

## Images

10 photos in `public/images/` (jpg/webp), all local. No external
hotlinks. The hero bowl photo still appears in the menu as a product
image, even though it was removed from the hero.

## Deployment

Any static host works: `npm run build` then serve `.next`
(`npm start`), or deploy to Vercel/Netlify as a normal Next.js app.
No environment variables, no secrets, no backend to provision.
`next.config.mjs` is minimal; `.gitignore` excludes
`node_modules/` and `.next/`.
