"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import {
  FISH_SUB_CATEGORIES,
  MAIN_CATEGORIES,
  getPublicProducts,
  type FishSubCategory,
  type MainCategory,
} from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "size-asc";

interface Group {
  key: string;
  title: string;
  /** Anchor jumped to by the category quick-links. */
  anchor: string;
  /** Only fish groups sort by size. */
  isFish: boolean;
  main: MainCategory;
  sub?: FishSubCategory;
}

const GROUPS: Group[] = [
  ...FISH_SUB_CATEGORIES.map(
    (s): Group => ({
      key: `fish-${s.id}`,
      title: s.label,
      anchor: s.id,
      isFish: true,
      main: "fish",
      sub: s.id,
    }),
  ),
  { key: "fish-food", title: "Fish Food", anchor: "fish-food", isFish: false, main: "fish-food" },
  { key: "medicine", title: "Medicine", anchor: "medicine", isFish: false, main: "medicine" },
  { key: "accessories", title: "Accessories", anchor: "accessories", isFish: false, main: "accessories" },
];

export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  // Sample/example items are excluded on the live site (see
  // isVisibleOnSite in src/lib/products.ts), so they never show here.
  const all = useMemo(() => getPublicProducts(), []);

  const matches = (p: (typeof all)[number]): boolean => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      p.searchText.includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
    );
  };

  const groupItems = (g: Group) => {
    const items = all.filter(
      (p) =>
        p.mainCategory === g.main &&
        (!g.sub || p.subCategory === g.sub) &&
        matches(p),
    );
    const sorted = [...items];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "size-asc" && g.isFish)
      sorted.sort((a, b) => (a.size ?? 0) - (b.size ?? 0));
    return sorted;
  };

  const total = useMemo(
    () => GROUPS.reduce((n, g) => n + groupItems(g).length, 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [all, query, sort],
  );

  const searching = query.trim().length > 0;

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">Shop</p>
        <h1>Products</h1>
        <p>
          {all.length} products available. Browse by category below, or search
          everything at once.
        </p>
        <p className="category-jumps">
          <span className="category-jumps-label">Jump to:</span>{" "}
          {MAIN_CATEGORIES.map((c, i) => (
            <span key={c.id}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <Link href={`#${c.id === "fish" ? "fish" : c.id}`}>{c.label}</Link>
            </span>
          ))}
        </p>
      </div>

      <div className="fish-tools">
        <div className="search-box">
          <label htmlFor="productSearch">Search products</label>
          <input
            id="productSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            aria-label="Search products by name or keywords"
          />
        </div>
        <div className="sort-box">
          <label htmlFor="sort">Sort</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="size-asc">Size: small to large (fish)</option>
          </select>
        </div>
      </div>

      {searching && total === 0 ? (
        <p className="no-results" role="status">
          No products match that search. Try “guppy”, “molly” or “food”.
        </p>
      ) : (
        <>
          {/* Fish groups first (with sub-category headings), then the
              other three categories, each with its own heading. */}
          <section className="block" id="fish">
            <div className="sec-head">
              <h2>Fish</h2>
              <p>
                {MAIN_CATEGORIES.find((c) => c.id === "fish")?.blurb}
              </p>
            </div>
            {FISH_SUB_CATEGORIES.map((sub) => {
              const items = groupItems(
                GROUPS.find((g) => g.key === `fish-${sub.id}`)!,
              );
              if (items.length === 0 && searching) return null;
              return (
                <div key={sub.id} id={sub.id} className="sub-group">
                  <h3>{sub.label}</h3>
                  {items.length === 0 ? (
                    <p className="no-results" role="status">
                      No {sub.label.toLowerCase()} yet — new fish will appear
                      here soon.
                    </p>
                  ) : (
                    <div className="fish-card-grid">
                      {items.map((p) => (
                        <ProductCard key={p.slug} product={p} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {MAIN_CATEGORIES.filter((c) => c.id !== "fish").map((c) => {
            const items = groupItems(
              GROUPS.find((g) => g.main === c.id)!,
            );
            if (items.length === 0 && searching) return null;
            return (
              <section className="block" key={c.id} id={c.id}>
                <div className="sec-head">
                  <h2>{c.label}</h2>
                  <p>{c.blurb}</p>
                </div>
                {items.length === 0 ? (
                  <p className="no-results" role="status">
                    No {c.label.toLowerCase()} yet — new items will appear here
                    soon.
                  </p>
                ) : (
                  <div className="fish-card-grid">
                    {items.map((p) => (
                      <ProductCard key={p.slug} product={p} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
