# Verdant Bowl — Next.js ecommerce app (no backend)

A full working Next.js App Router shop built from the exported Verdant Bowl
static site (`workspace/your_files/fresh-salad-site/fresh-salad-site.html`).
All wording, prices, nutrition and photos come from that exported site.
Nothing was copied from the original Saladify template site.

## Reuse this shop for another business

This project is a template. See **CUSTOMIZE.md** for the exact steps:
copy the folder, edit only `src/lib/site.ts` for brand, hero, contact,
delivery, currency, owner email and colours, edit `src/lib/products.ts`
for products, categories, testimonials and journal, swap the photos in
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

- `/` — home: lime hero with the Rainbow Crunch Bowl photo, ribbon, menu
  preview, why-it-works facts, how-it-works steps, farm section,
  testimonials and journal preview
- `/products` — all six bowls, with search, category filters and sorting
- `/products/[slug]` — product detail: ingredients, calories and protein,
  price, quantity, add to cart, related bowls
- `/cart` — quantities, remove, subtotal, delivery and total (fallback
  page; the cart icon opens the sidebar instead)
- `/checkout` — delivery only: name, delivery address and phone number
  (all required). Placing an order saves it in the browser and shows a
  confirmation with an order number (for example `VB-…`)
- `/about` — farm story, facts and how-it-works
- `/blog` — the three journal notes from the exported site
- `/contact` — contact form; the message is saved in the browser only

## Currency and delivery — Tk

- Every price is shown in **Tk**. The numbers are the same as before —
  for example 11.50 is now **Tk 11.50** — with no FX conversion and no
  new prices invented. To set real Tk prices, edit the `price` of each
  bowl in `src/lib/products.ts` (stored as a plain Tk amount, e.g.
  Tk 11.50 is `11.5`; `formatPrice` in the same file is what renders
  every price, adding the currency label and two decimals).
- Delivery is a **flat Tk 120 on every delivery order**, with no
  free-delivery threshold. Subtotal + Tk 120 = total, in the cart
  sidebar, on `/cart` and at checkout. The old 3.95 / free-over-25
  rule is gone. Extra toppings are Tk 0.75 each (`0.75` — the same
  0.75 number as before, in Tk).

## Cart — sidebar, not a page

- The cart icon sits on the **left side of the menu**, next to the
  Verdant Bowl brand in the header, and at the left of the toolbar on
  `/products`. It shows a live count badge for the total items in the cart.
- Clicking the cart icon opens a **slide-in cart sidebar** (not the cart
  page): every added product with its photo, name, price, quantity
  − / + controls and remove, plus subtotal, Tk 120 delivery and total.
  It has a Checkout button, a close button and a dimmed overlay, and
  works on phone width with no horizontal overflow. `/cart` still exists
  as a fallback page.
- Add to cart is on every product: every card on home and on `/products`,
  and on every `/products/[slug]` product page. Adding the same product
  again increases its quantity instead of adding a duplicate line, and
  you can add as many different products as you like.
- Cart is a React context (`src/lib/cart.tsx`, drawer state included)
  persisted to `localStorage` under a key derived from the brand slug
  in `src/lib/site.ts` (`verdant-bowl-cart-v1` for this shop), so it
  survives a reload.

## Checkout and email to the shop owner

- Checkout asks for **name, delivery address and phone number** — all
  required. There is no payment step.
- Orders are saved to `localStorage` under a key derived from the
  brand slug in `src/lib/site.ts` (`verdant-bowl-orders-v1` for this
  shop). Contact messages and newsletter signups are saved the same
  way (`verdant-bowl-contact-v1`, `verdant-bowl-newsletter-v1`).
- **No backend, no API, no database and no payment provider — so the
  app itself cannot send email.** The shop-owner email is a single
  setting in `src/lib/site.ts` (`siteConfig.shopOwnerEmail`, re-exported
  as `SHOP_OWNER_EMAIL` from `src/lib/shop.ts`), currently empty
  because no address was given.
  - If you set it to the shop owner's real address, the order
    confirmation shows an **“Email order to the shop”** button. That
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

- Search filters by bowl name and ingredient. Sorting: featured, price
  low/high, calories low/high, protein high/low.
- No backend, no API, no database and no payment provider.

## What came from the exported site

- Colours: lime `#eef7cf` / `#dcefb2`, deep green `#14401f` / `#0c2c14`,
  orange `#ff4b1e`, cream `#fdf8ec`, paper `#fffdf6`
- All six bowls, with their exact names, prices, descriptions, calories
  and protein, and their tags (Vegan, Filling, High protein, Served
  cold, Changes daily)
- All 10 photos, extracted from the exported file's inlined images into
  `public/images/` — no external hotlinks
- Hero copy, claims, ribbon, farm text, testimonials and journal notes,
  word for word from the exported site

## What could not be carried over

- **Soups / Powercups categories:** the exported HTML has no soups or
  powercups at all — its real categories are All bowls, Greens, Grains
  and Noodles, and those are the filters in `/products`. Soup and powercup
  dishes from the original template site were deliberately not copied.
- **A working checkout / payment:** the exported site had no cart,
  checkout or payment flow (its order buttons led to a contact page), so
  checkout here is a mock that saves the order locally and takes no
  payment.
- **Phone / email for the shop:** the exported site lists only
  14 Market Lane and opening hours (daily 10 am – 9 pm), so no phone
  number or email address was invented for the contact page.
- **The dark foil-cloth hero:** the exported file that was converted
  already had the lime hero with a bowl photo, so that is what this app
  uses. The foil cloth is not in this app.
