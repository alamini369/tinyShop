# Verdant Bowl — Content

Every word on the site, and where it lives in the code. Edit the
copy in the file listed — not in the rendered page.

## Brand — `src/lib/site.ts`

- Brand name: **Verdant Bowl**
- Tagline: **Fresh Salads, Chopped Daily**
- Site title: "Verdant Bowl — Fresh Salads, Chopped Daily"
- Site description: "Greens cut before we open, bowls built at the
  counter while you watch, and dressings whisked in-house — never
  bottled. Ready in about five minutes."
- Address: 14 Market Lane
- Hours: Open daily, 10 am – 9 pm
- Footer tagline: "A small salad bar. Greens cut each morning,
  bowls chopped to order, dressings made in-house."
- Footer note: "Made fresh daily"

## Hero — `src/lib/site.ts` (copy), `src/app/page.tsx` (layout)

- Eyebrow: "Salad bar · Open daily 10 am – 9 pm"
- Headline: "Fresh salads, **chopped to order**, every morning."
- Intro: "Greens cut before we open, bowls built at the counter
  while you watch, and dressings whisked in-house — never bottled.
  Ready in about five minutes."
- Buttons: "See today's bowls" (→ /products), "How it works" (→ /#how).
- The hero bowl photo and its "Cut this morning" badge were
  removed on 2026-11-21 — the hero is now centred text only. The
  photo still appears in the menu as a product image.

## Scrolling ribbon — `src/lib/site.ts` (`ribbonText`)

- Text, repeated: **"FRESH • CHOPPED • DAILY •"**
- Straight orange strip, no border, orange background at 50%
  transparency (the white text stays solid), straddling the seam
  between the hero and the claims section.

## Home bowls section — `src/app/page.tsx` (`.bowls-intro`)

Centred on the page: a round green badge with a decorative bowl-and-leaves
icon (inline SVG, hidden from screen readers), then four short lines. The
bowl count comes from the product list (`PRODUCTS.length`), so it updates
by itself.

1. "{n} bowls, chopped to order at the counter while you watch."
2. "Greens are cut each morning and every dressing is whisked in-house,
   never bottled."
3. "Calories and protein are printed on every card, so you know exactly
   what is in the bowl."
4. "Most bowls are ready in about five minutes."

Below the four lines, still centred, a button: **"See all products"** →
`/products` (the same orange `.btn` as the hero button).

This replaced the old heading "Today's bowls" and the line "{n} bowls,
built at the counter while you watch." on 2026-11-27. The hero button
still reads "See today's bowls".

## Claim cards — titles in `src/lib/site.ts` (`claims`), card text in `src/app/page.tsx` (`claims-sec`)

| Title | Supporting line |
| --- | --- |
| Greens cut this morning | Greens are washed three times and spun dry before we open. |
| Ready in about five minutes | Chopped on the board and tossed with dressing in front of you. |
| Dressings made in-house | Each dressing is whisked in the kitchen that morning, never bottled. |

Keep the `claims` list in `site.ts` in sync with the card titles
in `page.tsx`.

## Menu — `src/lib/products.ts`

Categories: All bowls / Greens / Grains / Noodles.

| Bowl | Price | Tag | Description |
| --- | --- | --- | --- |
| Rainbow Crunch Bowl | Tk 11.50 | Vegan | Purple cabbage, carrot, cherry tomato, cucumber and basil over chopped romaine. |
| Golden Grain Bowl | Tk 12.75 | Filling | Quinoa, roasted chickpeas, avocado, spinach and shredded carrot with lemon tahini. |
| Charred Chicken Caesar | Tk 13.25 | High protein | Romaine, grilled chicken, sourdough croutons and shaved parmesan in a yogurt Caesar dressing. |
| Sesame Noodle Toss | Tk 11.95 | Served cold | Chilled wheat noodles, bell pepper, carrot, cucumber and scallion in a sesame-lime dressing. |
| Market Garden Bowl | Tk 10.95 | Changes daily | Whatever arrived this morning: today it is tomato, cucumber, sweet pepper, herbs and young greens. |
| Avocado Green Bowl | Tk 12.25 | Vegan | Spinach, fanned avocado, chia and hemp seeds, mint and a green herb dressing. |

Full ingredient lists, calories and protein are in
`src/lib/products.ts` (see `data-schema.md`). Prices are shown in Tk
but stored as plain Tk amounts (e.g. Tk 11.50 is `11.5`) and
rendered through `formatPrice()`. Real Tk prices are still needed
(see `plan.md`).

## How it works / farm / about — `src/app/page.tsx`, `src/app/about/page.tsx`

- About kicker: "About Verdant Bowl"
- About title: "Picked yesterday, chopped today"
- About intro: "A small salad bar. Greens cut each morning, bowls
  chopped to order, dressings made in-house."

## Testimonials — `src/lib/products.ts` (`TESTIMONIALS`)

1. "The Caesar is the first one I've had where I can taste the
   lemon. I get it twice a week." — Maya R., office lunch regular
2. "My kids pick their own toppings and actually finish the bowl.
   The five-minute wait helps." — Daniel K., Saturday visitor
3. "I train at noon and need protein without a heavy meal. The
   grain bowl does exactly that." — Priya S., runner

## Journal — `src/lib/products.ts` (`JOURNAL`)

1. "Chop herbs last, so they stay green" — "Herbs bruise fast. We
   chop them after everything else and fold them through at the
   end."
2. "A house dressing in four ingredients" — "Yogurt, lemon, garlic
   and mustard. That is the whole Caesar dressing, whisked each
   morning."
3. "What November brings to the counter" — "Cabbage, carrots and
   the last tomatoes. The Market Garden Bowl leans on all three
   this month."

## Newsletter — `src/lib/site.ts`

- Title: "The Sunday menu letter"
- Text: "One email each Sunday: next week's Market Garden Bowl and
  one dressing recipe."
- Signups are saved in the browser only; no email is sent.

## Checkout / order — `src/app/checkout/page.tsx`, `src/lib/cart.tsx`

- Delivery only. Required fields: name, delivery address, phone.
- Order number format: `VB-…` (prefix from `site.ts`).
- Order email subject (when an owner email is set):
  "New order `VB-…`".
- No payment copy anywhere — no payment is taken.

## Navigation labels

- Header: brand name; search, hamburger, cart, Order Now.
- Hamburger links: Menu, How it works, Our farms, Stories,
  Journal.
