"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, PRODUCTS, type Product } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import ProductCard from "./ProductCard";

export default function ProductDetail({ product }: { product: Product }) {
  const { add, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort((a, b) =>
      a.category === product.category && b.category !== product.category
        ? -1
        : 0,
    )
    .slice(0, 3);

  function handleAdd() {
    add(product.slug, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="wrap">
      <p className="crumbs">
        <Link href="/products">Products</Link> / {product.categoryLabel} /{" "}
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
          <p className="nutri">
            {product.calories} kcal · {product.protein} g protein ·{" "}
            {product.tag}
          </p>
          <h2>Ingredients</h2>
          <ul className="ingredients">
            {product.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Six toppings are included in the price. Extra toppings are{" "}
            {formatPrice(siteConfig.extraToppingPrice)} each, cheese included.
          </p>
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
                View cart →
              </button>
            </p>
          )}
          <p>
            Your bowl is chopped on the board and tossed with dressing in
            front of you. Ready in about five minutes.
          </p>
        </div>
      </div>

      <section className="block">
        <p className="kicker">More delicious picks</p>
        <h2>More bowls to try</h2>
        <div className="dish-grid">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
