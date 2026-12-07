import Link from "next/link";
import { formatPrice } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export default function AboutPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">{siteConfig.aboutKicker}</p>
        <h1>{siteConfig.aboutTitle}</h1>
        <p>{siteConfig.aboutIntro}</p>
      </div>

      <section className="block" style={{ paddingTop: "1rem" }}>
        <div className="care-grid">
          <div>
            <img
              src="/images/fish-tank.svg"
              alt="A clean aquarium with healthy guppies and mollies"
            />
          </div>
          <div>
            <h2>Our care promise</h2>
            <p>
              We keep guppies, mollies and other ornamental fish in clean,
              stable water. Every fish is checked for activity and clear eyes
              before it leaves us.
            </p>
            <p>
              Each order is packed in a sealed bag, cushioned in a box and sent
              with simple steps for temperature, water and feeding.
            </p>
            <p>
              We only list fish that are eating well and settled in our tanks.
            </p>
            <p>
              New arrivals change from week to week, so check the products page
              for what is available today.
            </p>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="sec-head">
          <p className="kicker">Why it works</p>
          <h2>Details you can check at a glance</h2>
          <p>
            We list size, age and care notes for every fish. You know what you
            are buying before you order.
          </p>
        </div>
        <div className="facts">
          <div className="fact">
            <strong>3–7 cm</strong>
            <p>The size range across today&apos;s fish, listed on each page.</p>
          </div>
          <div className="fact">
            <strong>Care notes</strong>
            <p>Water, temperature and food needs for every fish.</p>
          </div>
          <div className="fact">
            <strong>Safe packing</strong>
            <p>Each order is sealed, boxed and cushioned for delivery.</p>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="care-grid">
          <div>
            <h2>From our tank to yours in three steps</h2>
            <p>
              <strong>1. Choose your fish.</strong> Pick a guppy, molly or
              peaceful community fish from the products page.
            </p>
            <p>
              <strong>2. We pack with care.</strong> Each fish is bagged, boxed
              and sent with basic care notes. An extra fish is{" "}
              {formatPrice(siteConfig.extraFishPrice)} when added to an
              order.
            </p>
            <p>
              <strong>3. Settle it in.</strong> Float the bag, match the water
              slowly and release your fish into a stable tank.
            </p>
            <p style={{ marginTop: "1.2rem" }}>
              <Link href="/products" className="btn">
                See today&apos;s fish
              </Link>
            </p>
          </div>
          <div>
            <img
              src="/images/aquarium-care.svg"
              alt="A planted aquarium ready for new fish"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <h2>Visit</h2>
        <p>
          {siteConfig.address}
          <br />
          {siteConfig.hours}
        </p>
      </section>
    </div>
  );
}
