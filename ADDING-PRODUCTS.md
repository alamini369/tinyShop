# Adding products — owner guide

There is **no upload form or login** on this site (it has no server —
everything is pre-built from two files). Adding a product means:
**copy one ready-made block, change a few lines, add the photo.**
You can add as many products as you want. The new item appears on its
category page, the Products page, search, cart and checkout
automatically.

**Important:** the live site only changes when the site is rebuilt.
After adding products, run `npm run build` and redeploy/restart the
site the same way you normally publish (see step 5). Until then, you
can preview new products on your own computer with `npm run dev`.

---

## Step 1 — Add the photo

1. Copy your photo into the folder `public/images/`.
2. Give it a simple name with no spaces, like `blue-guppy.jpg` or
   `tropical-flakes.jpg`.
3. In the product block (step 2) you will point to it as
   `"/images/blue-guppy.jpg"`.

## Step 2 — Copy a block in `src/lib/products.ts`

Open `src/lib/products.ts`. Find the `PRODUCTS` list. Copy one whole
block (from `{` to `},`), paste it **before** the final `];` at the
end of the list, then change the values as explained below.

## Step 3 — Change these lines (nothing else)

| Line | What to write |
| --- | --- |
| `slug` | Short web name, lowercase, hyphens only, **unique**. e.g. `"blue-guppy"`. Used in the address `/products/blue-guppy`. |
| `name` | The name visitors see. e.g. `"Blue Guppy"`. |
| `price` | Price in Tk as a plain number. `180` shows as Tk 180.00. |
| `mainCategory` | Which page it belongs to: `"fish"`, `"fish-food"`, `"medicine"` or `"accessories"`. |
| `subCategory` | **Fish only** — one of `"guppies"`, `"mollies"`, `"community"`. Delete this line completely for food/medicine/accessories. |
| `categoryLabel` | Small label shown above the name. Fish: `"Guppies"` / `"Mollies"` / `"Community fish"`. Others: `"Fish food"` / `"Medicine"` / `"Accessories"`. |
| `size` / `sizeLabel` | Fish: `size: 4` (cm). Others: either delete `size` or write `sizeLabel: "50 g pack"`. |
| `age` | Fish only (e.g. `"Adult"`). Delete for others. |
| `tag` | Short badge, e.g. `"Colourful"`, `"For guppies"`. |
| `description` | One or two sentences. Shown on the product page (and on the home-card hover for fish). |
| `care` | List of short lines in quotes. Fish: care notes. Others: key details (dose, weight, fit…). End each line with a comma. |
| `image` | Photo path from step 1, e.g. `"/images/blue-guppy.jpg"`. |
| `alt` | Short description of the photo for screen readers, e.g. `"Photo of a blue guppy"`. |
| `searchText` | Extra words people might type to find it, lowercase. e.g. `"blue guppy fish hardy"`. |

Leave out the `sample: true` line (see "Example items" below).

## Step 4 — Copy-ready examples

**Fish (guppy):**

```ts
{
  slug: "blue-guppy",
  name: "Blue Guppy",
  price: 220,
  mainCategory: "fish",
  subCategory: "guppies",
  categoryLabel: "Guppies",
  size: 4,
  age: "Adult",
  tag: "Hardy",
  description:
    "Blue guppy with a friendly temperament. Good for a planted community tank.",
  care: [
    "24–27°C water",
    "Slightly hard water",
    "Keep in small groups",
    "Flake or micro pellets",
  ],
  image: "/images/blue-guppy.jpg",
  alt: "Photo of a blue guppy",
  searchText: "blue guppy hardy fish",
},
```

**Fish food** (note: no `subCategory`, no `age`; `sizeLabel` instead
of `size`):

```ts
{
  slug: "tropical-flakes",
  name: "Tropical Flakes",
  price: 300,
  mainCategory: "fish-food",
  categoryLabel: "Fish food",
  sizeLabel: "100 g pack",
  tag: "For guppies & mollies",
  description:
    "Everyday flake food for guppies, mollies and other community fish.",
  care: [
    "Small pinch, twice a day",
    "Remove any uneaten food after a few minutes",
    "Keep the pack sealed and dry",
  ],
  image: "/images/tropical-flakes.jpg",
  alt: "Photo of a tub of tropical flake food",
  searchText: "tropical flakes food flakes guppy molly",
},
```

**Medicine** (same shape — change `mainCategory` and the lines):

```ts
{
  slug: "water-conditioner",
  name: "Water Conditioner",
  price: 350,
  mainCategory: "medicine",
  categoryLabel: "Medicine",
  tag: "Water care",
  description: "Water conditioner for new tap water before it goes in the tank.",
  care: [
    "Use the dose on the bottle label",
    "Add with each water change",
    "Keep out of reach of children",
  ],
  image: "/images/water-conditioner.jpg",
  alt: "Photo of a bottle of water conditioner",
  searchText: "water conditioner treatment medicine tap water",
},
```

**Accessories** (same shape — change `mainCategory`):

```ts
{
  slug: "small-filter",
  name: "Small Aquarium Filter",
  price: 1450,
  mainCategory: "accessories",
  categoryLabel: "Accessories",
  sizeLabel: "For small tanks",
  tag: "Everyday gear",
  description: "A small filter for a home aquarium.",
  care: [
    "Rinse the filter media in tank water only",
    "Check the flow every month",
  ],
  image: "/images/small-filter.jpg",
  alt: "Photo of a small aquarium filter",
  searchText: "filter accessories small tank equipment",
},
```

## Step 5 — Publish

1. Run `npm run build` in the project folder. If it finishes without
   errors, your products are in the built site.
2. Serve/deploy the new build the same way the site is normally put
   online (e.g. `npm start`, or your host's deploy step).
3. Open the site, go to the category page, and check the new item
   appears. Click it, add it to the cart, and run a test checkout.

> **A product added this way is visible to every visitor** as soon as
> the site is rebuilt — there is no separate "draft" step. To take
> something down, delete its block (and rebuild), or temporarily set
> `sample: true` on it (see below).

## Example items (`sample: true`)

The catalogue currently contains three example items (one food, one
medicine, one accessory) marked `sample: true`. They exist so you
can see how the new pages look. Rules:

- On the **live public site** they are hidden completely (no card,
  no page, no search result, cannot be ordered).
- On your **own computer preview** (`npm run dev`) they **do** show,
  so you can preview the pages.
- To sell a real item: copy its block, change the lines, and make
  sure the `sample: true` line is **removed**, then rebuild.

## Changing or removing a product

- **Change price/name/photo:** edit the same lines in its block.
- **Move it to another category:** change `mainCategory` (and
  `subCategory` for fish).
- **Remove it:** delete the whole block, then rebuild. (If it was in
  someone's saved cart, it simply drops out of the cart.)
