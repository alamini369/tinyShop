"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { lines, count, subtotal, deliveryFee, total, setQty, remove, clear, openCart } =
    useCart();

  if (lines.length === 0) {
    return (
      <div className="wrap">
        <div className="page-head">
          <h1>Your cart</h1>
          <p>Your cart is empty.</p>
        </div>
        <p style={{ paddingBottom: "3rem" }}>
          <Link href="/products" className="btn">
            See today&apos;s fish
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Your cart</h1>
        <p>
          {count} item{count === 1 ? "" : "s"} · Delivery is a flat{" "}
          {formatPrice(deliveryFee)}.
        </p>
      </div>

      <div className="cart-list">
        {lines.map((line) => (
          <div className="cart-line" key={line.slug}>
            <Link href={`/products/${line.slug}`}>
              <img src={line.product.image} alt={line.product.alt} />
            </Link>
            <div>
              <h3>
                <Link href={`/products/${line.slug}`}>{line.product.name}</Link>
              </h3>
              <p>{formatPrice(line.product.price)} each</p>
              <p className="nutri">
                {[
                  line.product.size != null
                    ? `${line.product.size} cm`
                    : line.product.sizeLabel,
                  line.product.age,
                  line.product.tag,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <span className="qty-stepper" style={{ marginTop: ".5rem" }}>
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${line.product.name}`}
                  onClick={() => setQty(line.slug, line.qty - 1)}
                >
                  −
                </button>
                <input
                  type="number"
                  min={0}
                  max={99}
                  value={line.qty}
                  aria-label={`Quantity of ${line.product.name}`}
                  onChange={(e) =>
                    setQty(line.slug, Number(e.target.value) || 0)
                  }
                />
                <button
                  type="button"
                  aria-label={`Increase quantity of ${line.product.name}`}
                  onClick={() => setQty(line.slug, line.qty + 1)}
                >
                  +
                </button>
              </span>
              <br />
              <button
                type="button"
                className="remove-btn"
                onClick={() => remove(line.slug)}
              >
                Remove
              </button>
            </div>
            <span className="line-total">{formatPrice(line.lineTotal)}</span>
          </div>
        ))}
      </div>

      <div className="summary" aria-label="Order summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery</span>
          <span>{formatPrice(deliveryFee)}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        <Link href="/checkout" className="btn">
          Go to checkout
        </Link>
        <p style={{ marginTop: ".8rem", textAlign: "center" }}>
          <button type="button" className="remove-btn" onClick={clear}>
            Clear cart
          </button>
        </p>
      </div>
      <p style={{ paddingBottom: "3rem" }}>
        <Link href="/products">← Keep browsing products</Link>
        {" · "}
        <button type="button" className="remove-btn" onClick={openCart}>
          Open cart sidebar
        </button>
      </p>
    </div>
  );
}
