"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import CartButton from "@/components/CartButton";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "calories-asc" | "protein-desc";

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const okCat = category === "all" || p.category === category;
      const okQ = !q || p.searchText.includes(q) || p.name.toLowerCase().includes(q);
      return okCat && okQ;
    });
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "calories-asc") sorted.sort((a, b) => a.calories - b.calories);
    if (sort === "protein-desc") sorted.sort((a, b) => b.protein - a.protein);
    return sorted;
  }, [query, category, sort]);

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">The menu</p>
        <h1>Products</h1>
        <p>
          {PRODUCTS.length} bowls, built at the counter while you watch.
          Every bowl starts with greens cut this morning.
        </p>
      </div>

      <div className="menu-tools">
        <div className="menu-tools-left">
          <CartButton />
        </div>
        <div
          className="chips"
          role="group"
          aria-label="Filter bowls by category"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip"
              data-filter={c.id}
              aria-pressed={category === c.id ? "true" : "false"}
              onClick={() => setCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="search-box">
          <label htmlFor="menuSearch">Search bowls</label>
          <input
            id="menuSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bowls…"
            aria-label="Search bowls by name or ingredient"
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
            <option value="calories-asc">Calories: low to high</option>
            <option value="protein-desc">Protein: high to low</option>
          </select>
        </div>
      </div>

      {results.length === 0 ? (
        <p className="no-results" role="status">
          No bowl matches that search. Try “avocado” or “noodle”.
        </p>
      ) : (
        <div className="dish-grid" style={{ paddingBottom: "3rem" }}>
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
