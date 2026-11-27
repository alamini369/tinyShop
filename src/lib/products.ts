import { siteConfig } from "./site";

export type Category = "greens" | "grains" | "noodles";

export interface Product {
  slug: string;
  name: string;
  price: number;
  calories: number;
  protein: number;
  tag: string;
  category: Category;
  categoryLabel: string;
  description: string;
  ingredients: string[];
  image: string;
  alt: string;
  searchText: string;
}

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All bowls" },
  { id: "greens", label: "Greens" },
  { id: "grains", label: "Grains" },
  { id: "noodles", label: "Noodles" },
];

export const PRODUCTS: Product[] = [
  {
    slug: "rainbow-crunch-bowl",
    name: "Rainbow Crunch Bowl",
    price: 11.5,
    calories: 420,
    protein: 9,
    tag: "Vegan",
    category: "greens",
    categoryLabel: "Greens",
    description:
      "Purple cabbage, carrot, cherry tomato, cucumber and basil over chopped romaine.",
    ingredients: [
      "Purple cabbage",
      "Carrot",
      "Cherry tomato",
      "Cucumber",
      "Basil",
      "Chopped romaine",
    ],
    image: "/images/rainbow-crunch.jpg",
    alt: "Rainbow Crunch Bowl from above — cherry tomatoes, purple cabbage, cucumber, carrot and yellow pepper in neat sections over chopped romaine",
    searchText:
      "rainbow crunch bowl cabbage carrot tomato cucumber basil",
  },
  {
    slug: "golden-grain-bowl",
    name: "Golden Grain Bowl",
    price: 12.75,
    calories: 540,
    protein: 16,
    tag: "Filling",
    category: "grains",
    categoryLabel: "Grains",
    description:
      "Quinoa, roasted chickpeas, avocado, spinach and shredded carrot with lemon tahini.",
    ingredients: [
      "Quinoa",
      "Roasted chickpeas",
      "Avocado",
      "Spinach",
      "Shredded carrot",
      "Lemon tahini",
    ],
    image: "/images/golden-grain.jpg",
    alt: "Golden Grain Bowl with quinoa, chickpeas, avocado and greens",
    searchText: "golden grain bowl quinoa chickpea avocado spinach carrot",
  },
  {
    slug: "charred-chicken-caesar",
    name: "Charred Chicken Caesar",
    price: 13.25,
    calories: 480,
    protein: 32,
    tag: "High protein",
    category: "greens",
    categoryLabel: "Greens",
    description:
      "Romaine, grilled chicken, sourdough croutons and shaved parmesan in a yogurt Caesar dressing.",
    ingredients: [
      "Romaine",
      "Grilled chicken",
      "Sourdough croutons",
      "Shaved parmesan",
      "Yogurt Caesar dressing",
    ],
    image: "/images/charred-chicken-caesar.jpg",
    alt: "Charred Chicken Caesar with sliced grilled chicken and croutons",
    searchText: "charred chicken caesar romaine parmesan croutons",
  },
  {
    slug: "sesame-noodle-toss",
    name: "Sesame Noodle Toss",
    price: 11.95,
    calories: 510,
    protein: 13,
    tag: "Served cold",
    category: "noodles",
    categoryLabel: "Noodles",
    description:
      "Chilled wheat noodles, bell pepper, carrot, cucumber and scallion in a sesame-lime dressing.",
    ingredients: [
      "Chilled wheat noodles",
      "Bell pepper",
      "Carrot",
      "Cucumber",
      "Scallion",
      "Sesame-lime dressing",
    ],
    image: "/images/sesame-noodle.jpg",
    alt: "Sesame Noodle Toss with peppers, carrot and cucumber",
    searchText: "sesame noodle toss noodles pepper carrot cucumber scallion",
  },
  {
    slug: "market-garden-bowl",
    name: "Market Garden Bowl",
    price: 10.95,
    calories: 390,
    protein: 8,
    tag: "Changes daily",
    category: "greens",
    categoryLabel: "Greens",
    description:
      "Whatever arrived this morning: today it is tomato, cucumber, sweet pepper, herbs and young greens.",
    ingredients: [
      "Tomato",
      "Cucumber",
      "Sweet pepper",
      "Herbs",
      "Young greens",
    ],
    image: "/images/market-garden.jpg",
    alt: "Market Garden Bowl with tomatoes, cucumber and leafy greens",
    searchText: "market garden bowl tomato cucumber pepper herbs greens",
  },
  {
    slug: "avocado-green-bowl",
    name: "Avocado Green Bowl",
    price: 12.25,
    calories: 450,
    protein: 11,
    tag: "Vegan",
    category: "greens",
    categoryLabel: "Greens",
    description:
      "Spinach, fanned avocado, chia and hemp seeds, mint and a green herb dressing.",
    ingredients: [
      "Spinach",
      "Fanned avocado",
      "Chia seeds",
      "Hemp seeds",
      "Mint",
      "Green herb dressing",
    ],
    image: "/images/avocado-green.webp",
    alt: "Avocado Green Bowl with fanned avocado, spinach and seeds",
    searchText: "avocado green bowl spinach avocado seeds mint chia",
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatPrice(n: number): string {
  // Prices are shown in the currency from src/lib/site.ts.
  // The numbers are unchanged from the original site — 11.50 is now
  // shown in the currency from src/lib/site.ts, with no FX conversion.
  // Edit real prices in PRODUCTS above.
  return `${siteConfig.currencyLabel} ${n.toFixed(2)}`;
}

// Flat delivery charge, in the currency from src/lib/site.ts, on every
// delivery order. There is no free-delivery threshold.
export const DELIVERY_FEE = siteConfig.deliveryFee;
export const EXTRA_TOPPING_PRICE = siteConfig.extraToppingPrice;

export interface Testimonial {
  quote: string;
  name: string;
  note: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The Caesar is the first one I've had where I can taste the lemon. I get it twice a week.",
    name: "Maya R.",
    note: "office lunch regular",
  },
  {
    quote:
      "My kids pick their own toppings and actually finish the bowl. The five-minute wait helps.",
    name: "Daniel K.",
    note: "Saturday visitor",
  },
  {
    quote:
      "I train at noon and need protein without a heavy meal. The grain bowl does exactly that.",
    name: "Priya S.",
    note: "runner",
  },
];

export interface JournalPost {
  slug: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}

export const JOURNAL: JournalPost[] = [
  {
    slug: "chop-herbs-last",
    title: "Chop herbs last, so they stay green",
    text: "Herbs bruise fast. We chop them after everything else and fold them through at the end.",
    image: "/images/herbs-chopping.webp",
    alt: "Hands chopping fresh parsley on a wooden board",
  },
  {
    slug: "house-dressing-four-ingredients",
    title: "A house dressing in four ingredients",
    text: "Yogurt, lemon, garlic and mustard. That is the whole Caesar dressing, whisked each morning.",
    image: "/images/caesar-bowl.webp",
    alt: "A Caesar bowl with shaved parmesan and croutons",
  },
  {
    slug: "what-november-brings",
    title: "What November brings to the counter",
    text: "Cabbage, carrots and the last tomatoes. The Market Garden Bowl leans on all three this month.",
    image: "/images/garden-crate.jpg",
    alt: "A wooden crate of harvested vegetables held up in a garden",
  },
];
