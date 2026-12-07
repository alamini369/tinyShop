# Use this shop for another business

This project is a template. Copy it, change two files, swap the photos,
and it is a new shop — same pages, same cart, same checkout, no backend.

## Steps, in order

### (a) Copy the project folder and rename it

Copy the whole project folder to a new folder, for example
`my-new-shop/`, and work in the copy. Do not edit the original if you
still want it.

```bash
cp -r tinyshop my-new-shop
cd my-new-shop
rm -rf node_modules .next
```

### (b) Edit ONLY `src/lib/site.ts` for the new shop

Open `src/lib/site.ts` and change these fields. Every field is listed
here — change the ones that apply, leave the rest:

| Field | What it is | Current value |
| --- | --- | --- |
| `brandName` | Shop name, shown in the header, footer and order emails | AquaZone |
| `brandSlug` | Lowercase, hyphenated name, e.g. `green-plate`. Used for the saved-cart and saved-orders keys, so the new shop does not share a cart with the old one | aquazone |
| `tagline` | Kept as reference, but not shown in the UI (the tab title uses `siteTitle`) | Healthy Ornamental Fish, Delivered |
| `siteTitle` | Browser tab title | AquaZone — Ornamental Fish & Aquarium Care |
| `siteDescription` | Page description used by search engines (the hero uses `heroIntro` directly) | Healthy guppies, mollies and other ornamental fish… |
| `heroEyebrow` | Kept as reference, not rendered in the hero | Ornamental fish · Delivery in Narayanganj |
| `heroTitleBefore`, `heroTitleEm`, `heroTitleAfter` | Hero headline in three parts; the middle part is shown in orange on its own line, the third is currently empty | Healthy fish, / delivered with care / (empty) |
| `heroIntro` | Paragraph under the hero headline | Choose guppies, mollies and other ornamental fish… |
| `heroBadge` | Kept as reference, unused since the hero photo was removed | Packed with care |
| `heroCaptionLabel` | Kept as reference, unused since the hero photo was removed | Today |
| `heroProductSlug` | Kept as reference, unused since the hero photo was removed (was a `slug` in `src/lib/products.ts`) | rainbow-guppy |
| `heroImage`, `heroImageAlt` | Kept as reference, unused since the hero photo was removed | /images/guppy-rainbow.svg |
| `panelTitle`, `panelText`, `panelBadge`, `panelImage`, `panelImageAlt` | Copy and photo for the split aquarium panel | see file |
| `ribbonText` | Text repeated in the straight ribbon under the hero | GUPPIES • MOLLIES • DELIVERY • |
| `aboutKicker` | Small heading on the About page | About AquaZone |
| `aboutTitle` | Main heading on the About page | Small seller, healthy fish, careful packing |
| `aboutIntro` | Short paragraph on the About page | A small ornamental-fish seller… |
| `address` | Shop address, shown in the footer, About and Contact pages | Narayanganj, Bangladesh |
| `hours` | Opening hours, full form | Contact us for delivery times |
| `hoursShort` | Kept as reference, not shown (delivery only) | Delivery by arrangement |
| `pickupAddress` | Kept as reference, unused — there is no pickup option | Narayanganj, Bangladesh |
| `currencyLabel` | Currency shown on every price | Tk |
| `deliveryFee` | Flat delivery charge on every delivery order, in the currency above | 120 (Tk 120) |
| `extraFishPrice` | Price of one extra fish | 80 (Tk 80) |
| `orderPrefix` | Prefix for order numbers, e.g. `AZ-XXXXXX` | AZ |
| `shopOwnerEmail` | Address order emails go to. Leave it empty if you do not have one yet — no address is invented. See “Orders” below | (empty) |
| `socialLinks` | List of `{ label, href }` links, shown in the footer. Empty for this shop | [] |
| `footerTagline` | Short line under the brand name in the footer | A small ornamental-fish seller… |
| `footerNote` | Short line at the bottom of the footer | Healthy fish, happy tanks |
| `theme` | Reference copy of the palette (blues, cream, paper, ink, panel and button colours, price, and the focus ring colours). The live colours are the CSS variables in `src/app/globals.css` (`:root`) — change both together so they stay in sync | see file |

Do not edit any other file for branding. The header, footer, page
titles, hero, About and Contact pages, order emails and saved-cart keys
all read from this file. The hero button label "Order from AquaZone"
in `src/app/page.tsx` is hard-coded and must be changed by hand if
you rebrand again.

### (c) Edit `src/lib/products.ts` to replace the catalogue

This is the second — and only other — file you need to edit for content:

- `PRODUCTS` — replace each item with your own products. Each one needs
  a `slug` (lowercase, hyphenated, unique), `name`, `price`,
  `mainCategory` (`"fish"`, `"fish-food"`, `"medicine"` or
  `"accessories"`), optional `subCategory` (fish only: `"guppies"`,
  `"mollies"`, `"community"`), `tag`, `categoryLabel`, `description`,
  `care`, `image`, `alt` and `searchText`. Fish also use `size` (cm)
  and `age`; the other categories use `sizeLabel` (e.g. pack size)
  instead. Delete products you do not sell and add new ones the same
  way — see **ADDING-PRODUCTS.md** for copy-ready examples. Items with
  `sample: true` are preview-only examples and are hidden on the live
  site; remove that line for real products.
- `MAIN_CATEGORIES` / `FISH_SUB_CATEGORIES` — if your shop's pages or
  labels differ, change the ids/labels here (the category pages,
  Products page sections and menu links read from them). `CATEGORIES`
  is a backwards-compatible fish filter list built from
  `FISH_SUB_CATEGORIES`.
- `TESTIMONIALS` — replace the three customer quotes, names and notes.
- Blog posts — one `.md` file per post in `content/blog/`; replace
  those files (title/date/image lines at the top, text below). See
  `ADDING-BLOG-POSTS.md`.

Prices in `PRODUCTS` are plain numbers. The currency shown next to them
comes from `currencyLabel` in `src/lib/site.ts`, and the delivery fee
comes from `deliveryFee` in the same file — do not hardcode a currency
or a delivery fee in `products.ts`.

The home-page cards (Fish preview, and the Fish Food / Medicine /
Accessories preview below the aquarium panel) are single links to
their product pages; hovering one replaces the photo with that
product's `description` and price from `src/lib/products.ts`. The
cards on `/products`, the category pages and the related cards on
product pages keep the plain style with a separate plus-button link.
No extra copy is needed to rebrand them.

### (d) Replace the images in `public/images/`

Replace the placeholder SVG illustrations in `public/images/` with your
own photos. Either:

- keep the same filenames (for example `guppy-rainbow.svg`), so
  nothing else needs to change, or
- use new filenames and update the `image` path in `src/lib/products.ts`
  (for a product photo), or `heroImage` / `panelImage` in `src/lib/site.ts`.

Keep fish photos roughly square for product cards (they are cropped to
4:3 on cards and 1:1 on the product page).

### (e) Run it and check

Run `nvm use` first if you use nvm — `.nvmrc` pins Node 24, and
Next.js 16 does not run on Node 18.

```bash
nvm use
npm install
npm run dev
```

Open http://localhost:3000 and check: the home page, a category page,
the products page (search, sorting), a product page, adding items to
the cart, the cart sidebar, and checkout. Then build it to catch errors:

```bash
npm run build
```

## Checklist

- [ ] Project copied to a new folder, old folder untouched
- [ ] `src/lib/site.ts` — brand, hero, address, hours, currency,
      delivery fee, order prefix and owner email updated
- [ ] `src/lib/products.ts` — products, categories and testimonials
      replaced; `content/blog/` — journal `.md` files replaced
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
- Contact messages are also saved in the
  visitor's browser only. For real orders that reach the shop, add a
  backend or a form/email service later — the checkout and contact
  pages are the only places that would need to change.
