import Link from "next/link";
import FishDoodles from "@/components/FishDoodles";
import ProductCard from "@/components/ProductCard";
import { CircularTestimonials } from "@/components/CircularTestimonials";
import { ArrowWindow } from "@/components/ArrowWindow";
import {
  getFishProducts,
  getNonFishProducts,
  TESTIMONIALS,
} from "@/lib/products";
import { getRecentPosts } from "@/lib/blog";
import BlogCard from "@/components/BlogCard";
import { siteConfig } from "@/lib/site";

const taglines = [
  {
    label: "Healthy fish",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12c3-4 7-6 11-6 4 0 6 2 7 6-1 4-3 6-7 6-4 0-8-2-11-6Z" />
        <path d="M8 12h.01" />
        <path d="M21 12 3 12" />
      </svg>
    ),
  },
  {
    label: "Carefully packed",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 3 7v5c0 5 4 8 9 9 5-1 9-4 9-9V7l-9-4Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Care tips included",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z" />
        <path d="M8 8h8M8 12h6" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              {siteConfig.heroTitleBefore}
              <em>{siteConfig.heroTitleEm}</em>
              {siteConfig.heroTitleAfter}
            </h1>
            <p className="hero-sub">{siteConfig.heroIntro}</p>
            <div className="hero-taglines">
              {taglines.map((t) => (
                <div className="hero-tagline" key={t.label}>
                  <span className="hero-tagline-icon">{t.icon}</span>
                  <span>{t.label}</span>
                </div>
              ))}
            </div>
            <div className="hero-ctas">
              <Link href="/products" className="btn hero-order-btn">
                Order from AquaZone
                <ArrowWindow>
                  <svg
                    className="hero-order-arrow"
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
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </ArrowWindow>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ribbon">
        <div className="ribbon-track">{siteConfig.ribbonText.repeat(32)}</div>
      </section>

      <div className="wrap">
        {/* RULE (owner): this home section shows Fish-category products only. */}
        <section className="block">
          <div className="sec-head fish-intro">
            <span className="fish-intro-icon" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 12c3-4.5 7-6.5 11-6.5 4 0 6.5 2.5 8 6.5-1.5 4-4 6.5-8 6.5-4 0-8-2-11-6.5Z" />
                <circle cx="8" cy="11" r="1" fill="currentColor" stroke="none" />
                <path d="M21.5 12 2.5 12" />
              </svg>
            </span>
            <p>
              {getFishProducts().length} fish available, packed carefully and
              delivered to your door.
            </p>
            <p>
              Guppies, mollies and peaceful community fish, all chosen for
              health and temperament.
            </p>
            <Link href="/products" className="btn">
              See all products
            </Link>
          </div>
          <div className="fish-card-grid">
            {getFishProducts()
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p.slug} product={p} hoverReveal />
              ))}
          </div>
        </section>
      </div>

      <section className="fish-panel" id="how">
        <div className="fish-panel-copy">
          <h2>{siteConfig.panelTitle}</h2>
          <p>{siteConfig.panelText}</p>
          <Link href="/products" className="btn btn-blush">
            Order Now
            <ArrowWindow><svg className="hero-order-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6"/></svg></ArrowWindow>
          </Link>
          <FishDoodles />
        </div>
        <div className="fish-panel-photo">
          <img
            src={siteConfig.panelImage}
            alt={siteConfig.panelImageAlt}
            loading="lazy"
          />
          <span className="fish-seal" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="104" height="104">
              <defs>
                <path
                  id="fishSealPath"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <circle cx="60" cy="60" r="58" fill="var(--blush)" />
              <circle
                cx="60"
                cy="60"
                r="30"
                fill="none"
                stroke="var(--cocoa)"
                strokeWidth="1"
              />
              <text
                fill="var(--cocoa)"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="1.1"
              >
                <textPath href="#fishSealPath">
                  {siteConfig.panelBadge}
                </textPath>
              </text>
              <g
                fill="none"
                stroke="var(--cocoa)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M42 65c8-9 20-14 34-14 7 0 13 1 18 4-6 10-14 16-24 18-12 2-22-1-28-8Z" />
                <circle cx="55" cy="63" r="2" fill="var(--cocoa)" />
                <path d="m94 55 10-7v14Z" />
              </g>
            </svg>
          </span>
        </div>
      </section>

      <div className="wrap">
        {/* Same layout as the Fish section above, but RULE (owner): this
            section shows only the other categories (Fish Food, Medicine,
            Accessories) — never Fish products. */}
        <section className="block">
          <div className="sec-head fish-intro">
            <span className="fish-intro-icon" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 5h16v14H4z" />
                <path d="M8 10h8M8 14h5" />
              </svg>
            </span>
            <p>
              {getNonFishProducts().length}{" "}
              {getNonFishProducts().length === 1 ? "item" : "items"} available
              in Fish Food, Medicine and Accessories, packed carefully and
              delivered to your door.
            </p>
            <p>Food, treatments and everyday aquarium essentials.</p>
            <Link href="/products" className="btn">
              See all products
            </Link>
          </div>
          {getNonFishProducts().length === 0 ? (
            <p className="no-results" role="status">
              No fish food, medicine or accessories yet — new items will appear
              here soon.
            </p>
          ) : (
            <div className="fish-card-grid">
              {getNonFishProducts()
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.slug} product={p} hoverReveal />
                ))}
            </div>
          )}
        </section>
      </div>

      <section className="fish-panel fish-panel--care">
        <div className="fish-panel-photo">
          <img
            src="/images/aquarium-care.svg"
            alt="A planted home aquarium with colourful guppies and mollies"
            loading="lazy"
          />
        </div>
        <div className="fish-panel-copy">
          <h2>Our care promise</h2>
          <p>
            We keep guppies, mollies and community fish in clean, stable water.
            Each fish is checked before it leaves us, so you get an active,
            healthy fish.
          </p>
          <p>
            Every order is packed with care and arrives with simple steps for
            temperature, water and feeding in your first week.
          </p>
          <Link href="/products" className="btn btn-blush">
            Order Now
            <ArrowWindow><svg className="hero-order-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6"/></svg></ArrowWindow>
          </Link>
          <FishDoodles />
        </div>
      </section>

      <div className="wrap">
        <section className="block" id="stories">
          <div className="sec-head">
            <p className="kicker">What people say</p>
            <h2>Stories from our customers</h2>
          </div>
          <CircularTestimonials testimonials={TESTIMONIALS} />
        </section>

        <section className="block">
          <div className="sec-head">
            <p className="kicker">From the journal</p>
            <h2>Notes from the aquarium</h2>
          </div>
          <div className="posts">
            {getRecentPosts(3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
