// Site config — THE ONE FILE TO EDIT to rebrand this shop.
//
// To use this app for another business, copy the whole project folder,
// then edit only the values in `siteConfig` below, plus the catalogue in
// `src/lib/products.ts` (products, categories, testimonials, journal).
// See CUSTOMIZE.md at the project root for the full steps, in order.
//
// Nothing else in src/ contains the shop's brand name, address, hours,
// currency, delivery fee or owner email — every page and component reads
// them from here, so changing a value here changes it everywhere.

export const siteConfig = {
  // Brand
  brandName: "Verdant Bowl",
  // Lowercase, hyphenated, no spaces — used for localStorage keys, so a
  // second shop copied from this one does not share a cart with the first.
  brandSlug: "verdant-bowl",
  tagline: "Fresh Salads, Chopped Daily",
  siteTitle: "Verdant Bowl — Fresh Salads, Chopped Daily",
  siteDescription:
    "Greens cut before we open, bowls built at the counter while you watch, and dressings whisked in-house — never bottled. Ready in about five minutes.",

  // Hero (home page, top of the site)
  heroEyebrow: "Salad bar · Open daily 10 am – 9 pm",
  heroTitleBefore: "Fresh salads, ",
  heroTitleEm: "chopped to order",
  heroTitleAfter: ", every morning.",
  heroIntro:
    "Greens cut before we open, bowls built at the counter while you watch, and dressings whisked in-house — never bottled. Ready in about five minutes.",
  heroBadge: "Cut this morning",
  heroCaptionLabel: "Today",
  // The product shown in the hero photo. Must match a `slug` in
  // src/lib/products.ts. Its name, price and photo come from there.
  heroProductSlug: "rainbow-crunch-bowl",
  heroImage: "/images/rainbow-crunch.jpg",
  heroImageAlt:
    "Rainbow Crunch Bowl from above — cherry tomatoes, purple cabbage, cucumber, carrot and yellow pepper in neat sections over chopped romaine",
  // The three short claims shown as cards in the section right
  // after the hero. The card titles and text live in
  // src/app/page.tsx (`claims-sec`); keep this list in sync if
  // you change them there.
  claims: [
    "Greens cut this morning",
    "Ready in about five minutes",
    "Dressings made in-house",
  ],
  // Text repeated in the diagonal ribbon under the hero.
  ribbonText: "FRESH  •  CHOPPED  •  DAILY  •  ",

  // About page
  aboutKicker: "About Verdant Bowl",
  aboutTitle: "Picked yesterday, chopped today",
  aboutIntro:
    "A small salad bar. Greens cut each morning, bowls chopped to order, dressings made in-house.",

  // Contact / visit
  address: "14 Market Lane",
  hours: "Open daily, 10 am – 9 pm",
  hoursShort: "10 am – 9 pm",
  // Where pickup orders are collected. Same as the shop address here.
  pickupAddress: "14 Market Lane",

  // Money
  currencyLabel: "Tk",
  // Flat delivery charge, in the currency above, on every delivery order.
  // There is no free-delivery threshold.
  deliveryFee: 120,
  // Price of one extra topping, in the currency above.
  extraToppingPrice: 0.75,
  // Prefix for order numbers, e.g. VB-XXXXXX.
  orderPrefix: "VB",

  // Shop owner email — the address order emails are sent to.
  // It is intentionally empty: no shop-owner email was given, and no
  // address is invented here.
  // To enable the "Email order to the shop" button on the order
  // confirmation page, set it to the shop owner's real address, e.g.
  //   shopOwnerEmail: "orders@example.com",
  // There is no backend, so the app itself cannot send email. When
  // this address is set, checkout opens the visitor's own email app
  // with a pre-filled order email (a mailto: link). The visitor still
  // has to press Send in their email app. When it is not set, the
  // confirmation page instead shows a copyable order email text.
  shopOwnerEmail: "",

  // Social links — none for this shop. Add entries like
  //   { label: "Instagram", href: "https://instagram.com/yourshop" }
  // and the footer will list them.
  socialLinks: [] as { label: string; href: string }[],

  // Footer
  footerTagline:
    "A small salad bar. Greens cut each morning, bowls chopped to order, dressings made in-house.",
  footerNote: "Made fresh daily",
  newsletterTitle: "The Sunday menu letter",
  newsletterText:
    "One email each Sunday: next week's Market Garden Bowl and one dressing recipe.",

  // Theme — reference copy of the palette. The live colours are the CSS
  // variables in src/app/globals.css (:root, marked "Theme"). Change
  // both together so they stay in sync.
  theme: {
    lime: "#eef7cf",
    limeDeep: "#dcefb2",
    limeLight: "#f4fade",
    deepGreen: "#14401f",
    greenDark: "#0c2c14",
    greenInk: "#17351d",
    orange: "#ff4b1e",
    orangeDark: "#e23c12",
    cream: "#fdf8ec",
    paper: "#fffdf6",
    leaf: "#7cbc54",
    price: "#c9330d",
  },
};

export type SiteConfig = typeof siteConfig;

// Storage keys, derived from the brand slug so a second shop copied
// from this template does not share a cart, orders or messages with
// the first one.
export const storageKeys = {
  cart: `${siteConfig.brandSlug}-cart-v1`,
  orders: `${siteConfig.brandSlug}-orders-v1`,
  contact: `${siteConfig.brandSlug}-contact-v1`,
  newsletter: `${siteConfig.brandSlug}-newsletter-v1`,
} as const;

// The shop-owner email, re-exported here for convenience. Edit it in
// `siteConfig` above, not here.
export const SHOP_OWNER_EMAIL = siteConfig.shopOwnerEmail;
