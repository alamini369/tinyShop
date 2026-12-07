import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { PRODUCTS, getProduct, isVisibleOnSite } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.filter(isVisibleOnSite).map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  // Sample/example items have no page on the live public site
  // (they do show in the owner's own preview — see isVisibleOnSite).
  if (!product || !isVisibleOnSite(product)) notFound();
  return (
    <main>
      <ProductDetail product={product} />
      <p className="wrap" style={{ paddingBottom: "2rem" }}>
        <Link href="/products">← Back to products</Link>
      </p>
    </main>
  );
}
