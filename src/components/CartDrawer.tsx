"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export default function CartDrawer() {
  const { lines, count, subtotal, deliveryFee, total, setQty, remove, clear, isCartOpen, closeCart } =
    useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, closeCart]);

  return (
    <>
      {isCartOpen && (
        <div
          className="cart-drawer-overlay"
          aria-hidden="true"
          onClick={closeCart}
        />
      )}
      <aside
        className={`cart-drawer${isCartOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        aria-hidden={isCartOpen ? undefined : "true"}
      >
        <div className="cart-drawer-head">
          <h2>
            Your cart{count > 0 ? ` (${count})` : ""}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={closeCart}
            aria-label="Close cart"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M3 3l12 12M15 3L3 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cart-drawer-empty">
            <p>Your cart is empty.</p>
            <Link href="/products" className="btn" onClick={closeCart}>
              See today&apos;s fish
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-lines">
              {lines.map((line) => (
                <div className="drawer-line" key={line.slug}>
                  <Link
                    href={`/products/${line.slug}`}
                    onClick={closeCart}
                    aria-label={line.product.name}
                  >
                    <img src={line.product.image} alt={line.product.alt} />
                  </Link>
                  <div className="drawer-line-body">
                    <h3>
                      <Link href={`/products/${line.slug}`} onClick={closeCart}>
                        {line.product.name}
                      </Link>
                    </h3>
                    <p>{formatPrice(line.product.price)} each</p>
                    <span className="qty-stepper">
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
                  <span className="line-total">
                    {formatPrice(line.lineTotal)}
                  </span>
                </div>
              ))}
            </div>

            <div className="cart-drawer-summary" aria-label="Order summary">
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
              <p className="drawer-delivery-note">
                Delivery is a flat {formatPrice(siteConfig.deliveryFee)}.
              </p>
              <Link href="/checkout" className="btn" onClick={closeCart}>
                Checkout — {formatPrice(total)}
              </Link>
              <p style={{ marginTop: ".8rem", textAlign: "center" }}>
                <button type="button" className="remove-btn" onClick={clear}>
                  Clear cart
                </button>
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
