import Link from "next/link";
import ProductCard from "./ProductCard";
import {
  FISH_SUB_CATEGORIES,
  MAIN_CATEGORIES,
  getFishProductsBySubCategory,
  getMainCategory,
  getProductsByMainCategory,
  type MainCategory,
} from "@/lib/products";

/**
 * Shared layout for the four category pages (/fish, /fish-food,
 * /medicine, /accessories). The Fish page groups its products under
 * the three sub-categories; the other three list their products
 * directly. A category with no products yet shows a friendly note.
 */
export default function CategoryPage({ id }: { id: MainCategory }) {
  const category = getMainCategory(id);
  const jumpLinks = MAIN_CATEGORIES.filter((c) => c.id !== id);

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">Shop</p>
        <h1>{category.label}</h1>
        <p>{category.blurb}</p>
        <p className="category-jumps">
          <span className="category-jumps-label">Other categories:</span>{" "}
          {jumpLinks.map((c, i) => (
            <span key={c.id}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </p>
      </div>

      {id === "fish" ? (
        FISH_SUB_CATEGORIES.map((sub) => {
          const items = getFishProductsBySubCategory(sub.id);
          return (
            <section className="block" key={sub.id} id={sub.id}>
              <div className="sec-head">
                <h2>{sub.label}</h2>
              </div>
              {items.length === 0 ? (
                <p className="no-results" role="status">
                  No {sub.label.toLowerCase()} yet — new fish will appear here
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
        })
      ) : (
        <section className="block">
          {getProductsByMainCategory(id).length === 0 ? (
            <p className="no-results" role="status">
              No {category.label.toLowerCase()} yet — new items will appear
              here soon.
            </p>
          ) : (
            <div className="fish-card-grid">
              {getProductsByMainCategory(id).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
