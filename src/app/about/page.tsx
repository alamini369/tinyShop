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
        <div className="farm-grid">
          <div>
            <img
              src="/images/farm-basket.jpg"
              alt="Hands holding a basket of just-picked carrots, tomatoes and peppers"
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
            <p>
              Nothing on the counter is frozen. The only freezer in the
              kitchen holds ice.
            </p>
            <p>
              The Market Garden Bowl changes with the delivery, so it is never
              the same twice in a week.
            </p>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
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

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="farm-grid">
          <div>
            <h2>From counter to bowl in three steps</h2>
            <p>
              <strong>1. Pick a base.</strong> Chopped greens, warm grains, or
              chilled sesame noodles. Half-and-half costs nothing extra.
            </p>
            <p>
              <strong>2. Add your toppings.</strong> Six toppings are included
              in the price. Extra toppings are{" "}
              {formatPrice(siteConfig.extraToppingPrice)} each, cheese included.
            </p>
            <p>
              <strong>3. We chop and toss.</strong> Your bowl is chopped on
              the board and tossed with dressing in front of you. Ready in
              about five minutes.
            </p>
            <p style={{ marginTop: "1.2rem" }}>
              <Link href="/products" className="btn">
                See today&apos;s bowls
              </Link>
            </p>
          </div>
          <div>
            <img
              src="/images/garden-crate.jpg"
              alt="A wooden crate of harvested vegetables held up in a garden"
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
