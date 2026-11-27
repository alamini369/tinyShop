"use client";
  
import Link from "next/link";
import type { Product } from "@/lib/products";
  
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="dish">
      <Link href={`/products/${product.slug}`} aria-label={product.name}>
        <img src={product.image} alt={product.alt} loading="lazy" />
      </Link>
      <div className="dish-body">
        <div className="dish-top">
          <h3>
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <Link href={`/products/${product.slug}`} className="dish-plus-btn" aria-label={`View ${product.name}`}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="black"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}