import { siteConfig } from "./site";

/* ------------------------------------------------------------------ */
/*  HOW TO ADD A PRODUCT (owner guide: ADDING-PRODUCTS.md)            */
/*  1. Put the photo in public/images/ (e.g. my-photo.jpg)            */
/*  2. Copy one block below, paste it before the closing ];           */
/*  3. Change the lines shown, keep the commas. That's it.            */
/*                                                                    */
/*  "sample: true" marks an example item that is NOT for sale yet.    */
/*  It shows only on the owner's own computer (preview) — never on    */
/*  the live public site. Remove the line once you add a real item.   */
/* ------------------------------------------------------------------ */

/** Main categories — each has its own page (/fish, /fish-food, …). */
export type MainCategory = "fish" | "fish-food" | "medicine" | "accessories";

/** Sub-categories inside Fish only. Food/medicine/accessories items
 *  leave `subCategory` empty (omitted). */
export type FishSubCategory = "guppies" | "mollies" | "community";

export interface Product {
  slug: string;
  name: string;
  price: number;
  /** Main category page this product belongs to. */
  mainCategory: MainCategory;
  /** Fish only, optional otherwise: "guppies" | "mollies" | "community". */
  subCategory?: FishSubCategory;
  /** Display label, e.g. "Guppies", "Fish food", "Medicine". */
  categoryLabel: string;
  /** Fish: size in cm. Food: pack size/weight text. Medicine: "no size".
   *  Accessories: size/compatibility text. */
  size?: number;
  sizeLabel?: string;
  /** Fish: "Adult" etc. Optional for the other categories. */
  age?: string;
  /** Short badge, e.g. "Colourful", "For guppies". */
  tag: string;
  description: string;
  /** Fish: care notes. Others: key details (dose, weight, fit, …). */
  care: string[];
  image: string;
  alt: string;
  searchText: string;
  /** Example items only — shown in preview, hidden on the live site. */
  sample?: boolean;
}

export interface MainCategoryInfo {
  id: MainCategory;
  label: string;
  /** Address of the category's own page. */
  href: string;
  /** Short line on the category page and on the Products page. */
  blurb: string;
}

export const MAIN_CATEGORIES: MainCategoryInfo[] = [
  {
    id: "fish",
    label: "Fish",
    href: "/fish",
    blurb:
      "Guppies, mollies and peaceful community fish, packed carefully and delivered to your door.",
  },
  {
    id: "fish-food",
    label: "Fish Food",
    href: "/fish-food",
    blurb:
      "Everyday flakes and pellets for guppies, mollies and community fish.",
  },
  {
    id: "medicine",
    label: "Medicine",
    href: "/medicine",
    blurb:
      "Aquarium treatments and water-care essentials for healthy tanks.",
  },
  {
    id: "accessories",
    label: "Accessories",
    href: "/accessories",
    blurb:
      "Tanks, filters and everyday aquarium accessories.",
  },
];

export interface FishSubCategoryInfo {
  id: FishSubCategory;
  label: string;
}

export const FISH_SUB_CATEGORIES: FishSubCategoryInfo[] = [
  { id: "guppies", label: "Guppies" },
  { id: "mollies", label: "Mollies" },
  { id: "community", label: "Community fish" },
];

/** Backwards-compatible name used by /products filters. */
export type Category = FishSubCategory;

export const CATEGORIES: { id: FishSubCategory | "all"; label: string }[] = [
  { id: "all", label: "All fish" },
  ...FISH_SUB_CATEGORIES.map((s) => ({ id: s.id, label: s.label })),
];

export const PRODUCTS: Product[] = [
  {
    slug: "rainbow-guppy",
    name: "Rainbow Guppy",
    price: 180,
    mainCategory: "fish",
    subCategory: "guppies",
    categoryLabel: "Guppies",
    size: 4,
    age: "Adult",
    tag: "Colourful",
    description:
      "Bright mixed-colour guppy with an active, friendly temperament. Good for a planted community tank.",
    care: [
      "24–27°C water",
      "Slightly hard water",
      "Peaceful community fish",
      "Flake or micro pellets",
    ],
    image: "/images/guppy-rainbow.svg",
    alt: "Illustration of a bright orange and blue ornamental guppy in clear water",
    searchText: "rainbow guppy colourful orange blue fish",
  },
  {
    slug: "neon-guppy",
    name: "Neon Guppy",
    price: 200,
    mainCategory: "fish",
    subCategory: "guppies",
    categoryLabel: "Guppies",
    size: 4,
    age: "Adult",
    tag: "Live bearer",
    description:
      "Neon green and purple guppy, lively and easy to keep. A good choice for a first aquarium.",
    care: [
      "24–27°C water",
      "Slightly hard water",
      "Keep in small groups",
      "Flake or micro pellets",
    ],
    image: "/images/guppy-neon.svg",
    alt: "Illustration of a neon green and purple ornamental guppy",
    searchText: "neon guppy green purple live bearer fish",
  },
  {
    slug: "black-molly",
    name: "Black Molly",
    price: 260,
    mainCategory: "fish",
    subCategory: "mollies",
    categoryLabel: "Mollies",
    size: 7,
    age: "Adult",
    tag: "Hardy",
    description:
      "Glossy black molly that suits a peaceful community tank and is known for being hardy.",
    care: [
      "24–28°C water",
      "Hard water preferred",
      "Peaceful community fish",
      "Flake, pellet or algae wafers",
    ],
    image: "/images/molly-black.svg",
    alt: "Illustration of a glossy black molly fish",
    searchText: "black molly hardy dark fish",
  },
  {
    slug: "silver-molly",
    name: "Silver Molly",
    price: 250,
    mainCategory: "fish",
    subCategory: "mollies",
    categoryLabel: "Mollies",
    size: 7,
    age: "Adult",
    tag: "Peaceful",
    description:
      "Silver molly with pale fins. A calm, active fish that does well in groups.",
    care: [
      "24–28°C water",
      "Hard water preferred",
      "Keep with peaceful fish",
      "Flake, pellet or algae wafers",
    ],
    image: "/images/molly-silver.svg",
    alt: "Illustration of a silver molly with pale fins",
    searchText: "silver molly pale fins peaceful fish",
  },
  {
    slug: "neon-tetra",
    name: "Neon Tetra",
    price: 120,
    mainCategory: "fish",
    subCategory: "community",
    categoryLabel: "Community fish",
    size: 3,
    age: "Adult",
    tag: "Schooling",
    description:
      "Small schooling fish with a blue and red stripe. Best kept in a group in a planted tank.",
    care: [
      "22–26°C water",
      "Soft to medium water",
      "Keep at least six together",
      "Fine flake or micro pellets",
    ],
    image: "/images/tetra-neon.svg",
    alt: "Illustration of three small neon tetra fish with blue and red stripes",
    searchText: "neon tetra schooling blue red small fish",
  },
  {
    slug: "orange-platy",
    name: "Orange Platy",
    price: 160,
    mainCategory: "fish",
    subCategory: "community",
    categoryLabel: "Community fish",
    size: 5,
    age: "Adult",
    tag: "Live bearer",
    description:
      "Bright orange platy, peaceful and easy to keep with guppies and mollies.",
    care: [
      "23–27°C water",
      "Medium hard water",
      "Peaceful community fish",
      "Flake or micro pellets",
    ],
    image: "/images/platy-orange.svg",
    alt: "Illustration of a bright orange platy fish",
    searchText: "orange platy live bearer peaceful fish",
  },
  /* ------------------------------------------------ example items */
  /* These three are samples so you can see the new pages. Remove     */
  /* "sample: true" or delete each block once you add a real product. */
  {
    slug: "example-fish-food",
    name: "Sample — Tropical Flake Food",
    price: 250,
    mainCategory: "fish-food",
    categoryLabel: "Fish food",
    sizeLabel: "50 g pack",
    tag: "For guppies & mollies",
    description:
      "Sample item: everyday flake food for guppies, mollies and other community fish. Replace with your real food product, price and photo.",
    care: [
      "Small pinch, twice a day",
      "Remove any uneaten food after a few minutes",
      "Keep the pack sealed and dry",
    ],
    image: "/images/guppy-rainbow.svg",
    alt: "Sample placeholder image for fish food",
    searchText: "sample example fish food flake tropical",
    sample: true,
  },
  {
    slug: "example-medicine",
    name: "Sample — Water Conditioner",
    price: 320,
    mainCategory: "medicine",
    categoryLabel: "Medicine",
    tag: "Water care",
    description:
      "Sample item: a water conditioner for new tank water. Replace with your real treatment product, price and photo.",
    care: [
      "Use the dose on the bottle label",
      "Add with each water change",
      "Keep out of reach of children",
    ],
    image: "/images/aquarium-care.svg",
    alt: "Sample placeholder image for aquarium medicine",
    searchText: "sample example medicine water conditioner treatment",
    sample: true,
  },
  {
    slug: "example-accessory",
    name: "Sample — Small Aquarium Filter",
    price: 1450,
    mainCategory: "accessories",
    categoryLabel: "Accessories",
    sizeLabel: "For small tanks",
    tag: "Everyday gear",
    description:
      "Sample item: a small filter for a home aquarium. Replace with your real accessory, price and photo.",
    care: [
      "Rinse the filter media in tank water only",
      "Check the flow every month",
      "Keep spare media to hand",
    ],
    image: "/images/fish-tank.svg",
    alt: "Sample placeholder image for an aquarium accessory",
    searchText: "sample example accessories filter small tank",
    sample: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

/**
 * Items shown on the public site. `sample: true` items are examples
 * for preview only — they never appear on the live public site, but
 * they do show when previewing on your own computer. Add a real
 * product without `sample: true` and it appears everywhere.
 */
export function isVisibleOnSite(product: Product): boolean {
  return !product.sample || process.env.NODE_ENV !== "production";
}

/** Products shown on the public site (excludes preview-only samples). */
export function getPublicProducts(): Product[] {
  return PRODUCTS.filter(isVisibleOnSite);
}

/** All fish-category products (used by the home page and /fish). */
export function getFishProducts(): Product[] {
  return PRODUCTS.filter(
    (p) => p.mainCategory === "fish" && isVisibleOnSite(p),
  );
}

/** All non-fish products (fish-food, medicine, accessories) — shown in
 *  the second home-page product section next to the Fish-only section. */
export function getNonFishProducts(): Product[] {
  return PRODUCTS.filter(
    (p) => p.mainCategory !== "fish" && isVisibleOnSite(p),
  );
}

/** Products of one main category, in catalogue order. */
export function getProductsByMainCategory(id: MainCategory): Product[] {
  return PRODUCTS.filter(
    (p) => p.mainCategory === id && isVisibleOnSite(p),
  );
}

/** Fish products of one sub-category (guppies / mollies / community). */
export function getFishProductsBySubCategory(id: FishSubCategory): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.mainCategory === "fish" &&
      p.subCategory === id &&
      isVisibleOnSite(p),
  );
}

/** The main-category info for a product (for breadcrumbs/labels). */
export function getMainCategory(id: MainCategory): MainCategoryInfo {
  return MAIN_CATEGORIES.find((c) => c.id === id) ?? MAIN_CATEGORIES[0];
}

export function formatPrice(n: number): string {
  // Prices are shown in the currency from src/lib/site.ts.
  // These are sample prices only — replace them with real ones later.
  return `${siteConfig.currencyLabel} ${n.toFixed(2)}`;
}

// Flat delivery charge, in the currency from src/lib/site.ts, on every
// delivery order. There is no free-delivery threshold.
export const DELIVERY_FEE = siteConfig.deliveryFee;
export const EXTRA_FISH_PRICE = siteConfig.extraFishPrice;

export interface Testimonial {
  quote: string;
  name: string;
  note: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The guppies arrived active and bright. The packing was simple and safe, and the care note made setup easy.",
    name: "Maya R.",
    note: "first aquarium owner",
  },
  {
    quote:
      "Our mollies settled in the same evening. The fish were healthy and the delivery was well handled.",
    name: "Daniel K.",
    note: "community tank keeper",
  },
  {
    quote:
      "Good healthy fish and clear care tips. The neon tetras are now the brightest part of my planted tank.",
    name: "Priya S.",
    note: "planted tank hobbyist",
  },
];

// Blog posts used to live here as the JOURNAL list. They now live as
// `.md` files in `content/blog/`, read by `src/lib/blog.ts` (see
// ADDING-BLOG-POSTS.md) — one file per post, no code editing needed.
