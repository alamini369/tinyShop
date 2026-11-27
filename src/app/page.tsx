import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, TESTIMONIALS, JOURNAL } from "@/lib/products";
import { siteConfig } from "@/lib/site";

// Claim card supporting lines live here (see data-schema.md); titles come
// from siteConfig.claims and must stay in sync with them.
const claimCards = [
  {
    title: siteConfig.claims[0],
    text: "Greens are washed three times and spun dry before we open.",
  },
  {
    title: siteConfig.claims[1],
    text: "Chopped on the board and tossed with dressing in front of you.",
  },
  {
    title: siteConfig.claims[2],
    text: "Each dressing is whisked in the kitchen that morning, never bottled.",
  },
];

const taglines = [
  {
    label: "Fresh ingredients",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6" />
      </svg>
    ),
  },
  {
    label: "Chopped daily",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    label: "Made in-house",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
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
              <Link href="/products" className="btn">
                See today&apos;s bowls
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="ribbon">
        <div className="ribbon-track">
          {siteConfig.ribbonText}
          {siteConfig.ribbonText}
        </div>
      </div>

      <div className="wrap">
        <section className="block">
          <div className="sec-head bowls-intro">
            <span className="bowls-intro-icon" aria-hidden="true">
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
                <path d="M2.5 10.5h19a9.5 7 0 0 1-19 0Z" />
                <path d="M11.5 10.5Q12 4.2 19.5 3.6Q18.8 9.8 11.5 10.5Z" />
                <path d="M13.2 9.3 17.6 5.8" strokeWidth="1.3" />
              </svg>
            </span>
            <p>
              {PRODUCTS.length} bowls, chopped to order at the counter while you
              watch.
            </p>
            <p>
              Greens are cut each morning and every dressing is whisked
              in-house, never bottled.
            </p>
            <p>
              Calories and protein are printed on every card, so you know
              exactly what is in the bowl.
            </p>
            <p>Most bowls are ready in about five minutes.</p>
            <Link href="/products" className="btn">
              See all products
            </Link>
          </div>
          <div className="dish-grid">
            {PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>

        <section className="claims-sec">
          <h2>Why Verdant Bowl</h2>
          <div className="claim-cards">
            {claimCards.map((c) => (
              <div className="claim-card" key={c.title}>
                <span className="tick">✓</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="block" id="how">
          <div className="sec-head">
            <p className="kicker">Why it works</p>
            <h2>A bowl you can read at a glance</h2>
            <p>
              We print the calories and protein on every card. No bowl hides a
              heavy dressing: the richest one adds 90 kcal.
            </p>
          </div>
          <div className="facts">
            <div className="fact">
              <strong>390–540 kcal</strong>
              <p>The full range across today&apos;s menu, dressing included.</p>
            </div>
            <div className="fact">
              <strong>6 vegetables</strong>
              <p>At least six different vegetables in every large bowl.</p>
            </div>
            <div className="fact">
              <strong>0 bottled dressings</strong>
              <p>Each dressing is whisked in the kitchen that morning.</p>
            </div>
          </div>
        </section>

        <section className="block">
          <div className="farm-grid">
            <div>
              <img
                src="/images/farm-basket.jpg"
                alt="Hands holding a basket of just-picked carrots, tomatoes and peppers"
                loading="lazy"
              />
            </div>
            <div>
              <h2>Our farms</h2>
              <p>
                Most of our vegetables travel less than 60 miles. The delivery
                arrives before we open, and anything left at closing goes to
                staff meals, not the bin.
              </p>
              <p>
                Greens are washed three times and spun dry, so dressing clings
                instead of pooling.
              </p>
            </div>
          </div>
        </section>

        <section className="block" id="stories">
          <div className="sec-head">
            <p className="kicker">What people say</p>
            <h2>Stories from the counter</h2>
          </div>
          <div className="quotes">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.name}>
                <div className="stars" aria-hidden="true">
                  ★★★★★
                </div>
                <p>{t.quote}</p>
                <footer>
                  {t.name} · {t.note}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="block">
          <div className="sec-head">
            <p className="kicker">From the journal</p>
            <h2>Notes from the chopping board</h2>
          </div>
          <div className="posts">
            {JOURNAL.map((post) => (
              <article className="post" key={post.slug}>
                <img src={post.image} alt={post.alt} loading="lazy" />
                <div className="post-body">
                  <h3>{post.title}</h3>
                  <p>{post.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
