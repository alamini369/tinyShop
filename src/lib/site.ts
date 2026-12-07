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
  brandName: "AquaZone",
  // Lowercase, hyphenated, no spaces — used for localStorage keys, so a
  // second shop copied from this one does not share a cart with the first.
  brandSlug: "aquazone",
  tagline: "Healthy Ornamental Fish, Delivered",
  siteTitle: "AquaZone — Ornamental Fish & Aquarium Care",
  siteDescription:
    "Healthy guppies, mollies and other ornamental fish, packed carefully and delivered with simple care advice for your home aquarium.",

  // Hero (home page, top of the site)
  heroEyebrow: "Ornamental fish · Delivery in Narayanganj",
  heroTitleBefore: "Healthy fish, ",
  heroTitleEm: "delivered with care",
  heroTitleAfter: "",
  heroIntro:
    "Choose guppies, mollies and other ornamental fish from a small local seller. Each fish is packed carefully for the journey, with simple care tips included.",
  heroBadge: "Packed with care",
  heroCaptionLabel: "Today",
  // The product shown in the hero photo. Must match a `slug` in
  // src/lib/products.ts. Its name, price and photo come from there.
  heroProductSlug: "rainbow-guppy",
  heroImage: "/images/guppy-rainbow.svg",
  heroImageAlt: "A bright orange and blue ornamental guppy in clear water",

  // Split panel on the home page (the old "why it works" section).
  // Wording and photo come from the owner's reference image.
  panelTitle: "Healthy Fish For An Easy, Colourful Aquarium",
  panelText:
    "Pick your favourite guppies and mollies, get them home safely, and settle them into your tank with the simple care steps we send with every order.",
  panelBadge: "HEALTHY FISH • CAREFULLY PACKED • ",
  panelImage: "/images/fish-tank.svg",
  panelImageAlt: "A clear home aquarium with colourful guppies and mollies",

  // Text repeated in the straight ribbon under the hero.
  ribbonText: "GUPPIES  •  MOLLIES  •  DELIVERY  •  ",

  // About page
  aboutKicker: "About AquaZone",
  aboutTitle: "Small seller, healthy fish, careful packing",
  aboutIntro:
    "A small ornamental-fish seller in Narayanganj. We keep guppies, mollies and other community fish, and pack each order for a safe trip home.",

  // Contact / visit
  address: "Narayanganj, Bangladesh",
  hours: "Contact us for delivery times",
  hoursShort: "Delivery by arrangement",
  // Where pickup orders are collected. Same as the shop address here.
  pickupAddress: "Narayanganj, Bangladesh",

  // Money
  currencyLabel: "Tk",
  // Flat delivery charge, in the currency above, on every delivery order.
  // There is no free-delivery threshold.
  deliveryFee: 120,
  // Price of one extra fish, in the currency above.
  extraFishPrice: 80,
  // Prefix for order numbers, e.g. AZ-XXXXXX.
  orderPrefix: "AZ",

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
    "A small ornamental-fish seller in Narayanganj. Healthy guppies and mollies, packed carefully for delivery.",
  footerNote: "Healthy fish, happy tanks",

  // Theme — reference copy of the palette. The live colours are the CSS
  // variables in src/app/globals.css (`:root`); change both together so
  // they stay in sync. Keys are camelCase versions of the CSS names.
  theme: {
    lime: "#dff3fb",
    limeDeep: "#b9e3f5",
    limeLight: "#eefaff",
    green: "#0e4a66",
    greenDark: "#073044",
    greenInk: "#123c52",
    greenSoft: "#2c607a",
    greenBody: "#3d6275",
    orange: "#f2782c",
    orangeDark: "#d65e15",
    cream: "#f5fbff",
    paper: "#ffffff",
    ink: "#223846",
    inkSoft: "#4c6472",
    line: "#d4e8f1",
    pink: "#fbe3e0",
    cocoa: "#123247",
    cocoaLine: "#4c7688",
    footerInk: "#d6e6ef",
    footerLink: "#7fd0e2",
    footerRule: "#ffffff1f",
    blush: "#f0a9bb",
    blushDark: "#dc879f",
    teal: "#0d3f3c",
    tealLine: "#4e8279",
    yellow: "#fdf0c2",
    mint: "#dff2d8",
    sky: "#dfeef7",
    leaf: "#4dadc7",
    price: "#c24116",
    priceDark: "#9c3210",
    eyebrow: "#b23408",
    focus: "#0e4a66",
    focusDark: "#f5fbff",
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
} as const;

// The shop-owner email, re-exported here for convenience. Edit it in
// `siteConfig` above, not here.
export const SHOP_OWNER_EMAIL = siteConfig.shopOwnerEmail;
