# AquaZone — Next.js ecommerce app (no backend)

A full working Next.js App Router shop for an ornamental-fish seller.
All wording, prices and photos are sample content stored in local files.
Nothing was copied from any outside template site.

## Reuse this shop for another business

This project is a template. See **CUSTOMIZE.md** for the exact steps:
copy the folder, edit only `src/lib/site.ts` for brand, hero, contact,
delivery, currency, owner email and colours, edit `src/lib/products.ts`
for products, categories and testimonials (journal posts are `.md`
files in `content/blog/`), swap the photos in
`public/images/`, then run `npm install`, `npm run dev` and
`npm run build`.

## Run it

```bash
nvm use          # reads .nvmrc → Node 24 (skip if already on Node 20.9+)
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build
npm start
```

This project uses **npm**: `package-lock.json` is the only lockfile, so
install with `npm install` (or `npm ci`).

Requires Node 20.9 or newer — Next.js 16 no longer runs on Node 18.
Node 22 or 24 is recommended; `.nvmrc` pins Node 24, so `nvm use`
selects it automatically.

`next.config.mjs` sets `turbopack.root` to this project folder, so the
build does not warn about a `package-lock.json` in a parent folder.

## Routes

- `/` — home: centred blue hero (80% of the screen height, with the navbar
  on it on desktop), ribbon, Fish-only preview (first four fish),
  aquarium panel, Fish Food / Medicine / Accessories preview (max four;
  a "coming soon" note when empty), care panel, testimonials and
  journal preview
- `/products` — all categories in grouped sections, with search, sort
  and "Jump to" category links
- `/fish`, `/fish-food`, `/medicine`, `/accessories` — the four
  category pages (Fish grouped by Guppies / Mollies / Community fish)
- `/products/[slug]` — product detail for any category: price,
  description, size/sizeLabel, age (fish), quantity, add to cart,
  related products. Fish show "Care notes", other categories "Details"
- `/cart` — quantities, remove, subtotal, delivery and total (fallback
  page; the cart icon opens the sidebar instead)
- `/checkout` — delivery only: name, delivery address and phone number
  (all required). Placing an order saves it in the browser and shows a
  confirmation with an order number (for example `AZ-…`)
- `/about` — care story, facts and a three-step packing text
- `/blog` — the three aquarium notes
- `/contact` — contact form; the message is saved in the browser only

To add products in any category, see **ADDING-PRODUCTS.md** (copy one
block in `src/lib/products.ts`, put the photo in `public/images/`,
run `npm run build`). Items marked `sample: true` are examples: they
show in your own `npm run dev` preview but are hidden on the live
site.

## Currency and delivery — Tk

- Every price is shown in **Tk**. These are **sample prices** for the
  placeholder fish — replace them with real values in `src/lib/products.ts`
  (a plain Tk amount, e.g. Tk 180.00 is `180`; `formatPrice` in the
  same file renders every price with two decimals).
- Delivery is a **flat Tk 120 on every delivery order**, with no
  free-delivery threshold. Subtotal + Tk 120 = total, in the cart
  sidebar, on `/cart` and at checkout. An extra fish is Tk 80 (`80`).

## Cart — sidebar, not a page

- The cart icon sits in the **right-hand action group in the header**
  (search, hamburger, cart, Order Now). It shows a live count badge for the
  total items in the cart.
- Clicking the cart icon opens a **slide-in cart sidebar** (not the cart
  page): every added fish with its photo, name, price, quantity
  − / + controls and remove, plus subtotal, Tk 120 delivery and total.
  It has a Checkout button, a close button and a dimmed overlay, and
  works on phone width with no horizontal overflow. `/cart` still exists
  as a fallback page.
- Add to cart is on every `/products/[slug]` product page. Cards on the
  home page and `/products` are links to that page (home cards also show
  the fish's description and price on hover) and do not add to the cart
  directly. Adding the same fish again increases its quantity instead of
  adding a duplicate line, and you can add as many different fish as you
  like.
- Cart is a React context (`src/lib/cart.tsx`, drawer state included)
  persisted to `localStorage` under a key derived from the brand slug
  in `src/lib/site.ts` (`aquazone-cart-v1` for this shop), so it
  survives a reload.

## Checkout and email to the shop owner

- Checkout asks for **name, delivery address and phone number** — all
  required. There is no payment step.
- Orders are saved to `localStorage` under a key derived from the
  brand slug in `src/lib/site.ts` (`aquazone-orders-v1` for this
  shop). Contact messages are saved the same
  way (`aquazone-contact-v1`).
- **No backend, no API, no database and no payment provider — so the
  app itself cannot send email.** The shop-owner email is a single
  setting in `src/lib/site.ts` (`siteConfig.shopOwnerEmail`, re-exported
  as `SHOP_OWNER_EMAIL` from `src/lib/shop.ts`), currently empty
  because no address was given.
  - If you set it to the shop owner's real address, the order
    confirmation shows an **"Email order to the shop"** button. That
    opens the visitor's own email app with a pre-filled email
    (subject `New order <order number>`, with every line item,
    quantity and price, subtotal, Tk 120 delivery, total, and the
    customer's name, delivery address and phone). The visitor still
    has to press Send in their email app.
  - If it is not set, no address is invented. The confirmation
    instead shows a **copyable order email text** and a note saying
    to set `SHOP_OWNER_EMAIL` in `src/lib/site.ts` to enable the
    email button.
- Do not describe the mailto button as the app sending the email: it
  only opens the visitor's email app.

## Ecommerce, all client-side

- Search filters by product name, keywords and category label across
  all categories. Sorting: featured, price low/high, size low/high
  (fish groups only).
- No backend, no API, no database and no payment provider.

## Images in this build

- Simple local SVG fish illustrations and aquarium scenes in
  `public/images/` — placeholders only. Replace them with real fish
  photos when available; no external hotlinks are used.

## What could not be carried over

- **A working checkout / payment:** there is no payment flow; checkout
  saves the order locally and takes no payment.
- **Phone / email for the shop:** no phone number or email address was
  provided, so none was invented for the contact page.
