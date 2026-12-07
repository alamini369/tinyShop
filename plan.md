# AquaZone — Project Plan

## Status

Live as a working no-backend shop (Next.js app + hosted preview).
The shop works end to end: browse by category, search, sort, add to
cart, checkout, get an order number. Three things are still open:
real products/prices for Fish Food, Medicine and Accessories (today
only preview-only samples), real fish prices/photos, and the
shop-owner email.

## What is done

### 2026-11-20 — Build

- Studied the Saladify template the owner liked; built an inspired
  (not copied) static site, "Verdant Bowl", with a lime hero. (This is
  the shop's origin history; the shop was later rebranded to
  AquaZone — see `project.md`.)
- Converted it to a full Next.js 14 ecommerce app (since upgraded to
  Next.js 16 — see `project.md`), no backend:
  static pages, 6 product pages, menu search/filters/sorting,
  on-device cart, mock checkout issuing an order number.
- Cart: add-to-cart everywhere, header count, cart drawer with
  subtotal + Tk 120 delivery + total; checkout asks name, address,
  phone.
- All currency switched to Tk (numbers relabelled, not converted).
- Template refactor: one config file (`src/lib/site.ts`), catalogue
  in `src/lib/products.ts`, reuse guide in `CUSTOMIZE.md`.
- Hosted preview artifact built for the owner to look at.

### 2026-11-21 — Navbar, ribbon, hero

- Navbar redesigned: brand name only on the left; right side is one
  sharp-square bordered group — search icon, organic hamburger
  (3 uneven lines), cart icon 3rd, Order Now last. Links live behind
  the hamburger on all screens; popup enlarged (19rem) with a
  fade/slide-down animation.
  hero. Hero padding was restored to its original value after an
  extra-padding mistake left an empty lime gap (lesson: never add
  hero padding to compensate — the photo set the hero height).
- Scrolling ribbon moved inside the hero, behind all hero content;
  width made symmetric (same 5% overhang each side); then placed on
  a steep -35deg diagonal from a screenshot the owner sent; then
  turned into a water wave (SVG textPath).
- The 3 hero claims moved into their own 3-card section after the
- Hero product chip removed, then the whole hero bowl photo
  removed — hero is now centred text only.
- Ribbon text corrected back to "FRESH • CHOPPED • DAILY •" after
  the preview builder changed it.
- Hamburger popup layering fixed (header z-index 30, popup 100).
- Hero product chip removed, then the whole hero bowl photo
  removed — hero is now centred text only.
- Ribbon text corrected back to "FRESH • CHOPPED • DAILY •" after
  the preview builder changed it.

### 2026-11-22 — Ribbon back to normal

- Wave removed; the original straight ribbon restored under the

### 2026-11-22 — Ribbon back to normal

- Wave removed; the original straight ribbon restored under the

### 2026-11-23 — Ribbon seam, hero height, navbar fix

  the hero's bottom-right, left end into the next section's
  top-left, crossing no component in either section.
- Hero height set to 70% of the screen (`min-height: 70vh`, copy
  vertically centred). (The hero is now 80% — see `project.md`.)
- That change collapsed the preview navbar into a centred cluster
  (the hero became a flex column and the nav wrapper shrank to
  fit); fixed by giving the nav wrapper full width again.

### 2026-12-05 — Categories, home sections, arrow animation

- Category restructure: four category pages (`/fish`, `/fish-food`,
  `/medicine`, `/accessories`), Products page grouped by category,
  expandable "Products" menu group, footer category links.
- Home sections split by rule: first section Fish only, second
  section Fish Food / Medicine / Accessories only (replacing the
  deleted "After Order Confirmation" cards).
- Shared arrow hover/leave loop on the three arrow buttons
  (`ArrowWindow` + `arrow-loop` / `arrow-loop-back`).
- Owner guide `ADDING-PRODUCTS.md`: add unlimited products by editing
  `src/lib/products.ts` + `public/images/` + rebuild.

## Open decisions (need the owner)

### 1. Real products, prices and photos — awaiting the owner

The 6 fish show sample Tk prices (120–260). Fish Food, Medicine and
Accessories have only three `sample: true` examples (Tk 250 / 320 /
1450) that show in the owner's preview but are hidden on the live
site. Add real items with `ADDING-PRODUCTS.md`; remove `sample: true`
(or delete the example block) for each real item.

When the owner supplies real prices: update the `price` values in
`src/lib/products.ts` (plain Tk amounts, e.g. Tk 11.50 is `11.5`) and
`extraFishPrice` in `src/lib/site.ts` if needed, re-run
`npm run build`, check no price is below the Tk 120 delivery charge
(`120`), and apply the same prices to the preview.

### 2. Shop-owner email — still missing

`shopOwnerEmail` in `src/lib/site.ts` is empty. Until a real
address is provided, the "Email order to the shop" button stays
inactive and checkout shows copyable order text. Do not invent
an address.

## Next steps (only when the owner asks)

| Idea | Notes |
| --- | --- |
| Deploy | Vercel or any static host; no backend to provision |
| Real payments | Needs a payment provider; checkout currently takes no payment |
| Soups / powercups | Categories the original food-shop template had; deliberately not copied — the shop's categories are now Fish, Fish Food, Medicine, Accessories |
| Real name, fish, prices, photos | Swap in the owner's own content via `site.ts` / `products.ts` / `public/images/` (see `ADDING-PRODUCTS.md`) |
| Automated tests | None yet — see `testing.md` for the current verification approach |

## Out of scope (deliberate)

- No backend, accounts, or database.
- No copying of the original template's wording, images or logo.
- No invented prices, email addresses or business details.
