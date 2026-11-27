# Use this shop for another business

This project is a template. Copy it, change two files, swap the photos,
and it is a new shop — same pages, same cart, same checkout, no backend.

## Steps, in order

### (a) Copy the project folder and rename it

Copy the whole project folder to a new folder, for example
`my-new-shop/`, and work in the copy. Do not edit the original if you
still want it.

```bash
cp -r nextjs-salad-app my-new-shop
cd my-new-shop
rm -rf node_modules .next
```

### (b) Edit ONLY `src/lib/site.ts` for the new shop

Open `src/lib/site.ts` and change these fields. Every field is listed
here — change the ones that apply, leave the rest:

| Field | What it is | Current value |
| --- | --- | --- |
| `brandName` | Shop name, shown in the header, footer and order emails | Verdant Bowl |
| `brandSlug` | Lowercase, hyphenated name, e.g. `green-plate`. Used for the saved-cart and saved-orders keys, so the new shop does not share a cart with the old one | verdant-bowl |
| `tagline` | Short line after the brand name in the browser title | Fresh Salads, Chopped Daily |
| `siteTitle` | Browser tab title | Verdant Bowl — Fresh Salads, Chopped Daily |
| `siteDescription` | Short description used by search engines and as the hero intro fallback | Greens cut before we open… |
| `heroEyebrow` | Small line above the hero headline | Salad bar · Open daily 10 am – 9 pm |
| `heroTitleBefore`, `heroTitleEm`, `heroTitleAfter` | Hero headline in three parts; the middle part is shown in orange | Fresh salads, / chopped to order / , every morning. |
| `heroIntro` | Paragraph under the hero headline | Greens cut before we open… |
| `heroBadge` | Small badge on the hero photo | Cut this morning |
| `heroCaptionLabel` | Label in the hero photo caption | Today |
| `heroProductSlug` | Which product is shown in the hero photo. Must match a `slug` in `src/lib/products.ts` | rainbow-crunch-bowl |
| `heroImage`, `heroImageAlt` | Hero photo path and its alt text | /images/rainbow-crunch.jpg |
| `claims` | The three short claims under the hero buttons | Greens cut this morning, Ready in about five minutes, Dressings made in-house |
| `ribbonText` | Text repeated in the diagonal ribbon under the hero | FRESH • CHOPPED • DAILY • |
| `aboutKicker` | Small heading on the About page | About Verdant Bowl |
| `aboutTitle` | Main heading on the About page | Picked yesterday, chopped today |
| `aboutIntro` | Short paragraph on the About page | A small salad bar… |
| `address` | Shop address, shown in the footer, About and Contact pages | 14 Market Lane |
| `hours` | Opening hours, full form | Open daily, 10 am – 9 pm |
| `hoursShort` | Opening hours, short form | 10 am – 9 pm |
| `pickupAddress` | Where pickup orders are collected | 14 Market Lane |
| `currencyLabel` | Currency shown on every price | Tk |
| `deliveryFee` | Flat delivery charge on every delivery order, in the currency above | 120 (Tk 120) |
| `extraToppingPrice` | Price of one extra topping | 0.75 (Tk 0.75) |
| `orderPrefix` | Prefix for order numbers, e.g. `VB-XXXXXX` | VB |
| `shopOwnerEmail` | Address order emails go to. Leave it empty if you do not have one yet — no address is invented. See “Orders” below | (empty) |
| `socialLinks` | List of `{ label, href }` links, shown in the footer. Empty for this shop | [] |
| `footerTagline` | Short line under the brand name in the footer | A small salad bar… |
| `footerNote` | Short line at the bottom of the footer | Made fresh daily |
| `newsletterTitle`, `newsletterText` | Heading and text for the newsletter box in the footer | The Sunday menu letter… |
| `theme` | Reference copy of the palette (lime, deep green, orange, cream, paper, leaf, price). The live colours are the CSS variables in `src/app/globals.css` (`:root`, marked “Theme”) — change both together so they stay in sync | see file |

Do not edit any other file for branding. The header, footer, page
titles, hero, About and Contact pages, order emails and saved-cart keys
all read from this file.

### (c) Edit `src/lib/products.ts` to replace the catalogue

This is the second — and only other — file you need to edit for content:

- `PRODUCTS` — replace each bowl with your own products. Each one needs
  a `slug` (lowercase, hyphenated, unique), `name`, `price`, `calories`,
  `protein`, `tag`, `category`, `categoryLabel`, `description`,
  `ingredients`, `image` and `alt`. Delete products you do not sell and
  add new ones the same way.
- `CATEGORIES` — replace the category list to match your products, for
  example All dishes / Starters / Mains / Drinks. A product's `category`
  must match a category `id` here.
- `TESTIMONIALS` — replace the three customer quotes, names and notes.
- `JOURNAL` — replace the three journal notes, titles, text and images.

Prices in `PRODUCTS` are plain numbers. The currency shown next to them
comes from `currencyLabel` in `src/lib/site.ts`, and the delivery fee
comes from `deliveryFee` in the same file — do not hardcode a currency
or a delivery fee in `products.ts`.

Note: two short passages still name a product by name — the farm
section on the home page and the About page mention the Market Garden
Bowl. If you delete that product, update those two passages in
`src/app/page.tsx` and `src/app/about/page.tsx`.

### (d) Replace the images in `public/images/`

Replace the photos in `public/images/` with your own. Either:

- keep the same filenames (for example `rainbow-crunch.jpg`), so
  nothing else needs to change, or
- use new filenames and update the `image` path in `src/lib/products.ts`
  (for a product photo), or `heroImage` in `src/lib/site.ts` (for the
  hero photo).

Keep photos roughly square for product photos (they are cropped to
4:3 on cards and 1:1 on the product page).

### (e) Run it and check

Run `nvm use` first if you use nvm — `.nvmrc` pins Node 24, and
Next.js 16 does not run on Node 18.

```bash
nvm use
npm install
npm run dev
```

Open http://localhost:3000 and check: the home page, the menu
(search, filters, sorting), a product page, adding items to the cart,
the cart sidebar, and checkout. Then build it to catch errors:

```bash
npm run build
```

## Checklist

- [ ] Project copied to a new folder, old folder untouched
- [ ] `src/lib/site.ts` — brand, hero, address, hours, currency,
      delivery fee, order prefix and owner email updated
- [ ] `src/lib/products.ts` — products, categories, testimonials and
      journal replaced
- [ ] `public/images/` — photos replaced, filenames updated where needed
- [ ] Colours updated in `src/app/globals.css` (`:root`, “Theme”) if
      the new shop needs a different palette
- [ ] `npm run build` passes with no errors
- [ ] Cart, cart sidebar, checkout and order email tested in the browser

## Orders — no backend

There is no backend, no database and no payment provider in this
template, and none is needed to run it.

- The cart is saved in the visitor's browser only.
- At checkout the visitor enters a name, delivery address and phone
  number. The order is saved in that visitor's browser only, with an
  order number.
- If `shopOwnerEmail` is set in `src/lib/site.ts`, the confirmation
  page shows an “Email order to the shop” button. It opens the
  visitor's own email app with the order already written — the visitor
  still has to press Send, and the app itself does not send email.
- If it is not set, the confirmation page shows a copyable order email
  text instead, so the visitor can send it to the shop owner
  themselves.
- Contact messages and newsletter signups are also saved in the
  visitor's browser only. For real orders that reach the shop, add a
  backend or a form/email service later — the checkout and contact
  pages are the only places that would need to change.
