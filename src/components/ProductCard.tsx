"use client";

import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({
  product,
  hoverReveal = false,
}: {
  product: Product;
  hoverReveal?: boolean;
}) {
  const href = `/products/${product.slug}`;
  const plusIcon = (
    <svg
      className="icon-plus"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
  const closeIcon = (
    <svg
      className="icon-close"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );

  if (hoverReveal) {
    return (
      <Link
        href={href}
        className="fish-card fish-card--reveal"
        aria-label={`${product.name}, ${formatPrice(product.price)}`}
      >
        <div className="fish-card-media">
          <img src={product.image} alt={product.alt} loading="lazy" />
          <div className="fish-card-hover-info">
            <p>{product.description}</p>
            <p className="price">{formatPrice(product.price)}</p>
          </div>
        </div>
        <div className="fish-card-body">
          <div className="fish-card-top">
            <h3>{product.name}</h3>
            <span className="fish-card-plus-btn" aria-hidden="true">
              {plusIcon}
              {closeIcon}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article className="fish-card">
      <Link href={href} aria-label={product.name}>
        <img src={product.image} alt={product.alt} loading="lazy" />
      </Link>
      <div className="fish-card-body">
        <div className="fish-card-top">
          <h3>
            <Link href={href}>{product.name}</Link>
          </h3>
          <Link href={href} className="fish-card-plus-btn" aria-label={`View ${product.name}`}>
            {plusIcon}
          </Link>
        </div>
      </div>
    </article>
  );
}
