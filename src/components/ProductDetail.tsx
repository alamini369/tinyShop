"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import {
  formatPrice,
  getMainCategory,
  getPublicProducts,
  type Product,
} from "@/lib/products";
import { siteConfig } from "@/lib/site";
import ProductCard from "./ProductCard";

export default function ProductDetail({ product }: { product: Product }) {
  const { add, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const main = getMainCategory(product.mainCategory);
  const isFish = product.mainCategory === "fish";

  const related = getPublicProducts()
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => {
      const aSame = a.mainCategory === product.mainCategory ? 0 : 1;
      const bSame = b.mainCategory === product.mainCategory ? 0 : 1;
      if (aSame !== bSame) return aSame - bSame;
      const aSub = a.subCategory === product.subCategory ? 0 : 1;
      const bSub = b.subCategory === product.subCategory ? 0 : 1;
      return aSub - bSub;
    })
    .slice(0, 3);

  function handleAdd() {
    add(product.slug, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  }

  const metaBits = [
    product.size != null ? `${product.size} cm` : product.sizeLabel,
    product.age,
    product.tag,
  ].filter(Boolean);

  return (
    <div className="wrap">
      <p className="crumbs">
        <Link href="/products">Products</Link> /{" "}
        <Link href={main.href}>{main.label}</Link>
        {product.subCategory ? <> / {product.categoryLabel}</> : null} /{" "}
        {product.name}
      </p>
      <div className="detail-grid">
        <div>
          <img
            src={product.image}
            alt={product.alt}
            className="detail-img"
          />
        </div>
        <div>
          <p className="kicker">{product.categoryLabel}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>
          {metaBits.length > 0 && (
            <p className="nutri">{metaBits.join(" · ")}</p>
          )}
          <h2>{isFish ? "Care notes" : "Details"}</h2>
          <ul className="care-notes">
            {product.care.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {isFish && (
            <p>
              Every fish ships with basic care notes. One extra fish costs{" "}
              {formatPrice(siteConfig.extraFishPrice)} when added to an order.
            </p>
          )}
          <div className="buy-row">
            <label htmlFor="qty">
              Quantity
              <span className="qty-stepper">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <input
                  id="qty"
                  type="number"
                  min={1}
                  max={99}
                  value={qty}
                  onChange={(e) =>
                    setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))
                  }
                />
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                >
                  +
                </button>
              </span>
            </label>
            <button type="button" className="btn" onClick={handleAdd}>
              Add to cart — {formatPrice(product.price * qty)}
            </button>
          </div>
          {added && (
            <p className="notice" role="status">
              Added to your cart.{" "}
              <button type="button" className="remove-btn" onClick={openCart}>
                View cart
              </button>
            </p>
          )}
          <p>
            {isFish
              ? "Your fish is packed carefully for delivery and arrives with simple care steps to help it settle into your tank."
              : "Packed carefully with your order and delivered to your door."}
          </p>
        </div>
      </div>

      <section className="block">
        <p className="kicker">More healthy picks</p>
        <h2>More to explore</h2>
        <div className="fish-card-grid">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
