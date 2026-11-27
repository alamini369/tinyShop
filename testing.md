# Verdant Bowl — Testing

There is **no automated test suite** yet — no unit tests, no
end-to-end tests, no test runner in `package.json`. Verification
is: production build + local smoke tests + a manual checklist,
run after every change. This file records that procedure so a
change can be checked the same way every time.

## 1. Production build

In the project folder:

```bash
nvm use          # reads .nvmrc → Node 24 (skip if already on Node 20.9+)
npm run build
```

Must pass with **15 pre-rendered routes** generated (13 pages plus the
404 and error pages) and no errors. It must also print no
`package-lock.json` / `turbopack.root` warning — `next.config.mjs` sets
`turbopack.root` to this project folder. A
failed build blocks everything else — fix it before testing
further.

## 2. Local smoke test

```bash
npm run start -- -p 3110
curl -s -o /dev/null -w "home %{http_code}\n" http://localhost:3110/
curl -s -o /dev/null -w "products %{http_code}\n" http://localhost:3110/products
```

Home and menu must return **200**. Kill the server afterwards
(`fuser -k 3110/tcp` or equivalent) so the port is free next time.

For a content change, fetch the home page HTML and check the
expected markers, e.g.:

- the ribbon is present (`ribbon-track`) and sits after the hero
  section and before the claims cards;
- no leftover markup from a removed feature (e.g. no `ribbonWave`
  / `textPath` after the wave was removed);
- the hero has no product figcaption / photo markup after the
  photo was removed.

## 3. Manual checklist

### Home

- [ ] Hero: lime gradient, headline "Fresh salads, chopped to
      order, every morning.", intro, two buttons, vertically
      centred, hero is ~70% of screen height.
- [ ] Ribbon: straight orange strip, "FRESH • CHOPPED • DAILY •"
      scrolling straight along it, no dark border, background 50%
      transparent with the text still solid white, straddling the
      hero/claims seam — right end in the hero's bottom-right, left
      end in the next section's top-left, crossing no headline,
      button or claim card.
- [ ] Claim cards: "Greens cut this morning" / "Ready in about
      five minutes" / "Dressings made in-house", each with its
      supporting line.
- [ ] Menu preview, how-it-works, farm section, testimonials,
      journal preview all render.

### Navbar (all screen sizes)

- [ ] Brand name only on the left.
- [ ] Right side, one sharp-square bordered group, in order:
      search icon (no label), hamburger (3 uneven lines), cart
      icon only (no label), Order Now last.
- [ ] Hamburger opens the popup (19rem, fade/slide-down) with
      Menu, How it works, Our farms, Stories, Journal; the popup
      sits above the hero, not behind it.
- [ ] Search icon focuses/opens menu search.

### Products (`/products`)

- [ ] All 6 bowls listed.
- [ ] Search finds bowls by name and ingredient keywords.
- [ ] Category filters: All bowls / Greens / Grains / Noodles.
- [ ] Sorting: featured, price low→high, price high→low,
      calories low→high, protein high→low.
- [ ] Each card shows image, name, price in Tk, tag, calories.

### Product page (`/products/[slug]`, all 6)

- [ ] Ingredients, calories, protein, price, quantity picker,
      add to cart, related bowls.

### Cart

- [ ] Add to cart from a card and from a product page; header
      cart count increases.
- [ ] Re-adding the same bowl increases its quantity (no
      duplicate line).
- [ ] Cart drawer opens: items with images, quantity +/-, remove,
      subtotal, Tk 120 delivery, total.
- [ ] Example: 1 × Rainbow Crunch Bowl = Tk 11.50 (`11.5`) + Tk 120 (`120`)
      = Tk 131.50 (`131.5`).
- [ ] Cart survives a page reload (localStorage); `/cart` page
      shows the same content.
- [ ] Empty cart shows Tk 0 delivery (no delivery charge on an
      empty cart).

### Checkout

- [ ] Name, delivery address, phone are all required.
- [ ] Placing an order shows a confirmation with an order number
      starting `VB-`, and clears the cart.
- [ ] Order is saved in the browser (localStorage).
- [ ] With no owner email set: copyable order text is shown.
      (With an owner email set: the mailto button appears.)

### About / blog / contact

- [ ] About renders farm story and facts.
- [ ] Blog shows the 3 journal notes.
- [ ] Contact form saves the message in the browser only.

## 4. Regression notes (mistakes already made once)

- **Hero padding:** never add hero bottom padding to compensate
  for moved content — it leaves an empty lime gap. Hero height
  now comes from `min-height: 70vh`, not padding.
- **Ribbon text:** the preview builder once changed the ribbon
  wording; always check the ribbon still reads
  "FRESH • CHOPPED • DAILY •".
- **Navbar in a flex hero:** making `.hero` a flex column once
  collapsed the preview navbar into a centred cluster. After any
  hero layout change, check the navbar is still brand-left /
  actions-right across the full width.
- **Prices:** the Tk numbers are relabelled, not converted; they are
  stored as plain Tk amounts (Tk 120 delivery = `120`). After any
  price change, check no bowl is priced below the Tk 120 delivery
  charge, and re-check the Tk 131.50 example above.

## 5. What is not tested

- Real payments (none exist), real email delivery (mailto only),
  performance, accessibility audit, and cross-browser rendering
  beyond the builder's own checks. The preview artifact's builder
  runs its own build audit with screenshots; that is the builder's
  check, not a substitute for looking at the page.
