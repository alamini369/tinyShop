# AquaZone — Testing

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

Must pass with **22 pre-rendered routes** generated (20 pages plus the
404 and error pages; the 3 blog post pages grow with `content/blog/`)
and no errors. It must also print no
`package-lock.json` / `turbopack.root` warning — `next.config.mjs` sets
`turbopack.root` to this project folder. A
failed build blocks everything else — fix it before testing
further.

## 2. Local smoke test

```bash
npm run start -- -p 3110
curl -s -o /dev/null -w "home %{http_code}\n" http://localhost:3110/
curl -s -o /dev/null -w "products %{http_code}\n" http://localhost:3110/products
curl -s -o /dev/null -w "fish %{http_code}\n" http://localhost:3110/fish
curl -s -o /dev/null -w "fish-food %{http_code}\n" http://localhost:3110/fish-food
curl -s -o /dev/null -w "medicine %{http_code}\n" http://localhost:3110/medicine
curl -s -o /dev/null -w "accessories %{http_code}\n" http://localhost:3110/accessories
```

Home, products and the four category pages must return **200**. Kill
the server afterwards (`fuser -k 3110/tcp` or equivalent) so the port
is free next time.

For a content change, fetch the home page HTML and check the
expected markers, e.g.:

- the ribbon is present (`ribbon-track`) and sits after the hero
  section and before the fish preview;
- no old food-shop words remain in the rendered page;
- no fish-photo figcaption / badge markup appears in the hero;
- no "After Order Confirmation" text remains, and no sample items
  (`Sample —`) appear anywhere in the live build.

## 3. Manual checklist

### Home

- [ ] Hero: blue gradient, headline "Healthy fish, delivered with care"
      on two lines, intro, the "Order from AquaZone" button (its arrow
      loops once on hover and mirrors on pointer-leave) and three
      "Healthy fish / Carefully packed / Care tips included" taglines,
      vertically centred, hero is 80% of screen height.
- [ ] Ribbon: its own section between hero and fish (no overlap),
      straight solid-orange strip, "GUPPIES • MOLLIES • DELIVERY •"
      scrolling straight along it, no dark border, no empty gap on
      wide screens during the loop.
- [ ] Fish preview (rule: Fish-category products only): centred fish
      icon, count and sub lines, "See all products" button and four
      fish cards from `getFishProducts()`.
- [ ] Aquarium panel (`#how`): full-width split with dark-blue copy half
      ("Healthy Fish For An Easy, Colourful Aquarium", paragraph, pink
      "Order Now" button), photo on the right, pink seal over the seam;
      stacks to one column with the photo above the copy and the pink seal
      in the bottom-right corner at phone width.
- [ ] Other-categories preview, directly after the aquarium panel:
      same style as the Fish preview but only Fish Food / Medicine /
      Accessories (`getNonFishProducts()`, max four cards); when empty
      it shows "No fish food, medicine or accessories yet — new items
      will appear here soon." (On the live build today it shows the
      note; in `npm run dev` preview it shows the 3 sample items.)
- [ ] Care panel, testimonials and journal preview all render.
- [ ] Testimonials (`#stories`): one review at a time with a big initials
      circle ("MR" for Maya R.) and the neighbouring circles peeking
      behind; Previous/Next arrow buttons move between reviews and wrap
      around; the review does not change on its own; ArrowLeft/ArrowRight
      work while focus is inside the section and do nothing outside it;
      "Review X of 3: Name" is announced to screen readers; with
      reduced motion the circles jump instead of sliding. The circles
      must stay round at 360/768/1280 px (width-driven height — if they
      look oval, `aspect-ratio` on `.circ-avatar` was overridden).
- [ ] On desktop the navbar sits on the hero gradient, not in a separate
      blue band with cream gutters. Hovering a home card shows the
      product's description and price over the photo and turns the plus
      into an × on a black circle; the whole card links to the product
      page. Scrolling down hides the sticky bar; scrolling up brings
      back the slim bar.

### Navbar (all screen sizes)

- [ ] Brand name "AquaZone" only on the left.
- [ ] Right side, one sharp-square bordered group, in order:
      search icon (no label), hamburger (3 uneven lines), cart
      icon only (no label), Order Now last.
- [ ] Hamburger opens the popup (19rem, fade/slide-down) with
      Products, Our care, Stories, Journal, plus at phone width the
      search icon and Order Now in one row; the popup sits above the
      hero, not behind it. No dead "After Order Confirmation" link.
- [ ] "Products" chevron expands (keyboard Enter/Space) to show Fish
      (all fish), Fish Food, Medicine and Accessories; it auto-opens
      on category pages and `/products`. Clicking the "Products"
      label itself goes to `/products`.
- [ ] Search icon links to `/products`, where the search box lives.

### Category pages (`/fish`, `/fish-food`, `/medicine`, `/accessories`)

- [ ] `/fish` groups the 6 fish under Guppies / Mollies / Community
      fish; the other three pages show a friendly "not yet" note on the
      live build (empty) and the sample item each in `npm run dev`.
- [ ] Each page links to the other three categories ("Other
      categories:").

### Products (`/products`)

- [ ] All categories listed in grouped sections (Fish with its three
      sub-headings first, then Fish Food / Medicine / Accessories);
      empty groups show a "not yet" note; "Jump to" links reach the
      section anchors (`#fish`, `#fish-food`, `#medicine`,
      `#accessories`) below the sticky bar.
- [ ] Search finds products by name, keywords and category label; a
      no-match search shows the "No products match" note.
- [ ] Sorting: featured, price low→high, price high→low,
      size small→large (fish groups only).
- [ ] No sample items on the live build (`Sample —` absent; in
      `npm run dev` they do show).
- [ ] Each card shows image, name and a plus button; clicking it opens
      the product page, where price, size/sizeLabel, age and details
      are shown.

### Product page (`/products/[slug]`, all live products)

- [ ] Fish pages show "Care notes"; Fish Food / Medicine / Accessories
      pages show "Details"; breadcrumb links to the category page.
- [ ] Price, quantity picker, add to cart, related products
      (same main category first); extra-fish note on fish pages only.
- [ ] Sample product URLs return 404 on the live build.

### Cart

- [ ] Add to cart from a product page; header
      cart count increases.
- [ ] Re-adding the same fish increases its quantity (no
      duplicate line).
- [ ] Cart drawer opens: items with images, quantity +/-, remove,
      subtotal, Tk 120 delivery, total.
- [ ] Example: 1 × Rainbow Guppy = Tk 180.00 (`180`) + Tk 120 (`120`)
      = Tk 300.00 (`300`).
- [ ] Cart survives a page reload (localStorage); `/cart` page
      shows the same content.
- [ ] Empty cart shows Tk 0 delivery (no delivery charge on an
      empty cart).

### Checkout

- [ ] Name, delivery address, phone are all required.
- [ ] Placing an order shows a confirmation with an order number
      starting `AZ-`, and clears the cart.
- [ ] Order is saved in the browser (localStorage).
- [ ] With no owner email set: copyable order text is shown.
      (With an owner email set: the mailto button appears.)

### About / blog / contact

- [ ] About renders care story and facts.
- [ ] Blog (`/blog`): one card per `.md` file in `content/blog/`,
      newest first; clicking a card opens that post's own page
      (`/blog/<file-name>`) with title, date, photo and full text.
      A made-up slug (e.g. `/blog/nope`) returns 404. The home page
      journal preview shows the newest 3 posts, also linked.
- [ ] Contact form saves the message in the browser only.

## 4. Regression notes (mistakes already made once)

- **Hero padding:** never add hero bottom padding to compensate
  for moved content — it leaves an empty blue gap. Hero height
  now comes from `min-height: 80vh`, not padding.
- **Ribbon text:** always check the ribbon still reads
  "GUPPIES • MOLLIES • DELIVERY •".
- **Home section rules:** first home section = Fish only, second =
  Fish Food / Medicine / Accessories only. If the wrong products
  appear, check `getFishProducts()` / `getNonFishProducts()` in
  `src/lib/products.ts`.
- **Sample items:** `sample: true` items must never appear on the
  live build (cards, search, product pages, cart). If one does,
  check `isVisibleOnSite()` filtering.
- **Navbar in a flex hero:** making `.hero` a flex column once
  collapsed the preview navbar into a centred cluster. After any
  hero layout change, check the navbar is still brand-left /
  actions-right across the full width.
- **Prices:** the Tk amounts are sample values now; after real
  prices are supplied, update all six `price` values, `extraFishPrice`
  and this example, then rebuild.

## 5. What is not tested

- Real payments (none exist), real email delivery (mailto only),
  performance, accessibility audit, and cross-browser rendering
  beyond the builder's own checks. The preview artifact's builder
  runs its own build audit with screenshots; that is the builder's
  check, not a substitute for looking at the page.
