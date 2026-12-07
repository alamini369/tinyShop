# AquaZone — Content

Every word on the site, and where it lives in the code. Edit the
copy in the file listed — not in the rendered page.

## Brand — `src/lib/site.ts`

- Brand name: **AquaZone**
- Tagline: **Healthy Ornamental Fish, Delivered** (stored in `site.ts`, not shown
  in the UI — the browser tab title comes from `siteTitle`)
- Site title: "AquaZone — Ornamental Fish & Aquarium Care"
- Site description: "Healthy guppies, mollies and other ornamental fish, packed carefully and delivered with simple care advice for your home aquarium."
- Address: Narayanganj, Bangladesh
- Hours: Contact us for delivery times
- Footer tagline: "A small ornamental-fish seller in Narayanganj. Healthy guppies and mollies, packed carefully for delivery."
- Footer note: "Healthy fish, happy tanks"

## Hero — `src/lib/site.ts` (copy), `src/app/page.tsx` (layout)

- Eyebrow: "Ornamental fish · Delivery in Narayanganj" (stored in `site.ts`,
  not currently shown in the hero)
- Headline: "Healthy fish, **delivered with care**" (two lines; the orange
  part sits on the second line)
- Intro: "Choose guppies, mollies and other ornamental fish from a small local seller. Each fish is packed carefully for the journey, with simple care tips included."
- Button: "Order from AquaZone" (→ /products) — there is no second hero
  button. Under the intro, three taglines with inline icons:
  "Healthy fish", "Carefully packed", "Care tips included". The arrow
  on this button and on the two pink "Order Now" buttons plays a short
  loop on hover and a mirror loop on pointer-leave (shared rule; no
  wording change).
- The hero fish photo and its "Packed with care" badge are stored in
  `site.ts` but not shown — the hero is centred text only. The SVG fish
  illustration is available at `/images/guppy-rainbow.svg`.

## Scrolling ribbon — `src/lib/site.ts` (`ribbonText`)

- Text, repeated: **"GUPPIES • MOLLIES • DELIVERY •"**
- Straight solid-orange strip, no border, in its own section
  between the hero and the fish section (no overlap). The text is
  repeated 32 times so the scroll never runs out of text.

## Home fish section — `src/app/page.tsx` (`.fish-intro`)

Centred on the page: a round blue badge with a decorative fish icon
(inline SVG, hidden from screen readers), then two short lines. The
fish count comes from the Fish-category products
(`getFishProducts().length`), so it updates by itself. **Rule
(owner): this home section shows Fish-category products only.**

1. "{n} fish available, packed carefully and delivered to your door."
2. "Guppies, mollies and peaceful community fish, all chosen for
   health and temperament."

Below the two lines, still centred, a button: **"See all products"** →
`/products` (the same orange `.btn` as the hero button).

The four fish cards below are each a single link to that fish's page. On
hover or keyboard focus, the photo is replaced by the fish's `description`
(from `src/lib/products.ts`) and `formatPrice(price)` (e.g. "Tk 180.00"),
and the plus icon becomes an × on a black circle. No new wording is
needed — both values come from the existing product data.

## Home other-categories section — Fish Food / Medicine / Accessories

Same layout and style as the Fish section above, in the position where
the former "After Order Confirmation" section used to be (after the
dark-blue aquarium panel, before the care panel). **Rule (owner): this
section shows only the other categories — Fish Food, Medicine and
Accessories — via `getNonFishProducts()`, never Fish products.** The
former "After Order Confirmation" stacking-cards section (the
`HowSteps` component) was deleted; its step images in
`public/images/` are now unused.

1. "{n} items available in Fish Food, Medicine and Accessories, packed
   carefully and delivered to your door." ("item" when n is 1)
2. "Food, treatments and everyday aquarium essentials."

Below the two lines, a button: **"See all products"** → `/products`.
Up to four cards, each a single link to its product page, with the
same hover reveal (`description` + `formatPrice(price)`) as the Fish
cards. When there are no such products on the live site yet, the
section instead shows: "No fish food, medicine or accessories yet —
new items will appear here soon."

## Products — `src/lib/products.ts`

Four main categories, each with its own page (`MAIN_CATEGORIES` in
`src/lib/products.ts`): Fish (`/fish`, grouped by the sub-categories
Guppies / Mollies / Community fish), Fish Food (`/fish-food`),
Medicine (`/medicine`) and Accessories (`/accessories`). The Products
page (`/products`) lists all four in grouped sections with "Jump to"
links.

| Fish | Sample price | Tag | Description |
| --- | --- | --- | --- |
| Rainbow Guppy | Tk 180.00 | Colourful | Bright mixed-colour guppy with an active, friendly temperament. Good for a planted community tank. |
| Neon Guppy | Tk 200.00 | Live bearer | Neon green and purple guppy, lively and easy to keep. A good choice for a first aquarium. |
| Black Molly | Tk 260.00 | Hardy | Glossy black molly that suits a peaceful community tank and is known for being hardy. |
| Silver Molly | Tk 250.00 | Peaceful | Silver molly with pale fins. A calm, active fish that does well in groups. |
| Neon Tetra | Tk 120.00 | Schooling | Small schooling fish with a blue and red stripe. Best kept in a group in a planted tank. |
| Orange Platy | Tk 160.00 | Live bearer | Bright orange platy, peaceful and easy to keep with guppies and mollies. |

Full care notes, sizes and ages are in `src/lib/products.ts` (see
`data-schema.md`). Prices are sample prices only; replace them with
real prices. Prices are stored as plain Tk amounts (e.g. Tk 180.00 is
`180`) and rendered through `formatPrice()`.

Three example items (`sample: true`, preview-only on the owner's own
computer, hidden on the live site) stand in for the new categories:

| Item | Sample price | Tag | Description |
| --- | --- | --- | --- |
| Sample — Tropical Flake Food | Tk 250.00 | For guppies & mollies | Sample item: everyday flake food for guppies, mollies and other community fish. |
| Sample — Water Conditioner | Tk 320.00 | Water care | Sample item: a water conditioner for new tank water. |
| Sample — Small Aquarium Filter | Tk 1450.00 | Everyday gear | Sample item: a small filter for a home aquarium. |

How to add real products in any category: see `ADDING-PRODUCTS.md`.

## Aquarium panel — `src/lib/site.ts` (copy), `src/app/page.tsx` (layout)

A dark-blue / photo split panel with `id="how"` (no longer the menu-link target):

- Heading: "Healthy Fish For An Easy, Colourful Aquarium"
- Text: "Pick your favourite guppies and mollies, get them home safely, and settle them into your tank with the simple care steps we send with every order."
- Button: "Order Now →" (→ /products), in pink
- Circular seal: "HEALTHY FISH • CAREFULLY PACKED • " (decorative,
  hidden from screen readers)
- Photo: `/images/fish-tank.svg` — simple placeholder illustration; swap
  in a real aquarium photo whenever available.

## Care / about — `src/app/page.tsx`, `src/app/about/page.tsx`

- About kicker: "About AquaZone"
- About title: "Small seller, healthy fish, careful packing"
- About intro: "A small ornamental-fish seller in Narayanganj. We keep guppies, mollies and other community fish, and pack each order for a safe trip home."

## Testimonials — `src/lib/products.ts` (`TESTIMONIALS`)

1. "The guppies arrived active and bright. The packing was simple and safe, and the care note made setup easy." — Maya R., first aquarium owner (circle initials "MR")
2. "Our mollies settled in the same evening. The fish were healthy and the delivery was well handled." — Daniel K., community tank keeper (circle initials "DK")
3. "Good healthy fish and clear care tips. The neon tetras are now the brightest part of my planted tank." — Priya S., planted tank hobbyist (circle initials "PS")

Shown one at a time in the home `#stories` section (`CircularTestimonials`
component): five stars, name, note and quote for the active review, with
Previous/Next arrow buttons labelled "Previous review" / "Next review".
The initials in the big circle come from the name automatically.

## Journal — `content/blog/` (one `.md` file per post)

Posts live in `content/blog/`, one file per post; the file name is the
web address. Shown newest-first on `/blog` (each with its own page at
`/blog/<file-name>`) and as the newest 3 on the home page. How to add
one: see `ADDING-BLOG-POSTS.md`.

1. "Settle new fish in gently" (2026-01-05, `/blog/settle-new-fish`) — "Float the sealed bag in the tank for fifteen minutes, then add a little tank water at a time before releasing the fish."
2. "A simple weekly water routine" (2026-01-12, `/blog/simple-water-routine`) — "A partial water change, a gentle filter clean and a consistent temperature do more than any quick fix."
3. "Community tank basics" (2026-01-19, `/blog/community-tank-basics`) — "Match water temperature, choose peaceful tank mates and give schooling fish enough space to swim together."

## Checkout / order — `src/app/checkout/page.tsx`, `src/lib/cart.tsx`

- Delivery only. Required fields: name, delivery address, phone.
- Order number format: `AZ-…` (prefix from `site.ts`).
- Order email subject (when an owner email is set):
  "New order `AZ-…`".
- No payment copy anywhere — no payment is taken.

## Navigation labels

- Header: brand name; search, hamburger, cart, Order Now.
- Hamburger links: Products (expandable — chevron reveals Fish (all
  fish), Fish Food, Medicine, Accessories), Our care, Stories,
  Journal. (The "After Order Confirmation" link was removed with its
  section.)
- Footer: brand name, tagline, "Visit" (address and the hours line,
  which links to the Contact page), then the links Products, Fish,
  Fish Food, Medicine, Accessories, Our care and Journal, then the
  copyright and the footer note.
