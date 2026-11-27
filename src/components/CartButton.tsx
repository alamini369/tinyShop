"use client";

import { useCart } from "@/lib/cart";

export default function CartButton({ label }: { label?: string }) {
  const { count, openCart } = useCart();
  return (
    <button
      type="button"
      className="icon-btn cart-btn"
      onClick={openCart}
      aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 4h2l2.4 12.4A2 2 0 0 0 9.36 18h8.28a2 2 0 0 0 1.96-1.6L21 8H6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="21" r="1.4" fill="currentColor" />
        <circle cx="18" cy="21" r="1.4" fill="currentColor" />
      </svg>
      {count > 0 && (
        <span className="cart-count" aria-hidden="true">
          {count}
        </span>
      )}
      {label ? <span className="cart-btn-label">{label}</span> : null}
    </button>
  );
}
