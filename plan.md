# Verdant Bowl — Project Plan

## Status

Live as a working no-backend shop (Next.js app + hosted preview).
The shop works end to end: browse, search, filter, add to cart,
checkout, get an order number. Two things are still open: real Tk
prices and the shop-owner email.

## What is done

### 2026-11-20 — Build

- Studied the Saladify template the owner liked; built an inspired
  (not copied) static site, "Verdant Bowl", with a lime hero.
- Converted it to a full Next.js 14 ecommerce app (since upgraded to
  Next.js 16 — see `project.md`), no backend:
  16 static pages, 6 product pages, menu search/filters/sorting,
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
- The 3 hero claims moved into their own 3-card section after the
  hero. Hero padding was restored to its original value after an
  extra-padding mistake left an empty lime gap (lesson: never add
  hero padding to compensate — the photo set the hero height).
- Scrolling ribbon moved inside the hero, behind all hero content;
  width made symmetric (same 5% overhang each side); then placed on
  a steep -35deg diagonal from a screenshot the owner sent; then
  turned into a water wave (SVG textPath).
- Hamburger popup layering fixed (header z-index 30, popup 100).
- Hero product chip removed, then the whole hero bowl photo
  removed — hero is now centred text only.
- Ribbon text corrected back to "FRESH • CHOPPED • DAILY •" after
  the preview builder changed it.

### 2026-11-22 — Ribbon back to normal

- Wave removed; the original straight ribbon restored under the
  hero, before the 3-card claims section.

### 2026-11-23 — Ribbon seam, hero height, navbar fix

- Ribbon moved up to straddle the hero/claims seam: right end into
  the hero's bottom-right, left end into the next section's
  top-left, crossing no component in either section.
- Hero height set to 70% of the screen (`min-height: 70vh`, copy
  vertically centred).
- That change collapsed the preview navbar into a centred cluster
  (the hero became a flex column and the nav wrapper shrank to
  fit); fixed by giving the nav wrapper full width again.

## Open decisions (need the owner)

### 1. Real Tk prices — awaiting a pick

The bowls still show the old dollar numbers relabelled as Tk
(Tk 10.95–13.25). Two ready menus were offered on 2026-11-21;
no answer yet, no prices changed.

- **Option A — straight FX conversion** (1 USD = 124.38 BDT,
  rounded to nearest Tk 10): Market Garden 1,360; Rainbow Crunch
  1,430; Sesame Noodle 1,490; Avocado Green 1,520; Golden Grain
  1,590; Charred Chicken Caesar 1,650; topping Tk 95. One Rainbow
  Crunch delivered = Tk 1,550.
- **Option B — market-based (recommended):** Market Garden 350;
  Rainbow Crunch 380; Sesame Noodle 390; Avocado Green 420; Golden
  Grain 450; Charred Chicken Caesar 480; topping Tk 40. One Rainbow
  Crunch delivered = Tk 500 exactly. Based on listed Dhaka salad
  menus, not the shop's food costs.
- Or the owner gives their own prices.

When decided: update the 6 `price` values in
`src/lib/products.ts` (plain Tk amounts, e.g. Tk 11.50 is `11.5`)
and `extraToppingPrice` in `src/lib/site.ts` (Tk 0.75 is `0.75`),
re-run `npm run build`, check no price is below the Tk 120 delivery
charge (`120`), rebuild the zip, apply the same prices to the
preview.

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
| Soups / powercups | Categories the original template had; deliberately not copied — only add if the owner wants them |
| Real name, bowls, prices, photos | Swap in the owner's own content via `site.ts` / `products.ts` / `public/images/` |
| Automated tests | None yet — see `testing.md` for the current verification approach |

## Out of scope (deliberate)

- No backend, accounts, or database.
- No copying of the original template's wording, images or logo.
- No invented prices, email addresses or business details.
