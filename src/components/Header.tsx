"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CartButton from "@/components/CartButton";
import { siteConfig } from "@/lib/site";

const NAV = [
  { href: "/about", label: "Our care" },
  { href: "/#stories", label: "Stories" },
  { href: "/blog", label: "Journal" },
];

/* Category pages, shown inside the expandable "Products" group. */
const CATEGORY_LINKS = [
  { href: "/fish", label: "Fish (all fish)" },
  { href: "/fish-food", label: "Fish Food" },
  { href: "/medicine", label: "Medicine" },
  { href: "/accessories", label: "Accessories" },
];

/* Organic hamburger: three lines of deliberately uneven length,
   so it reads hand-drawn rather than a rigid equal-width icon. */
function HamburgerIcon() {
  return (
    <svg width="22" height="18" viewBox="0 0 22 18" fill="none" aria-hidden="true">
      <path d="M1 2.5h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M1 9h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M1 15.5h17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  /* "Products" group in the menu: collapsed with a chevron, expands to
     show the four category pages. Auto-opens on a category page. */
  const [productsOpen, setProductsOpen] = useState(false);
  /* "top" is the untouched navbar; "hidden" slides it away on a downward
     scroll; "slim" brings back a shorter bar on any upward scroll. */
  const [navState, setNavState] = useState<"top" | "hidden" | "slim">("top");
  /* Keyboard focus must never be left sitting in a bar that slid away. */
  const [focusInside, setFocusInside] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Keep "Products" expanded when the visitor is on a category page. */
  useEffect(() => {
    if (
      pathname === "/products" ||
      CATEGORY_LINKS.some((c) => pathname === c.href)
    ) {
      setProductsOpen(true);
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onClickOutside(event: MouseEvent) {
      const target = event.target as Node | null;
      if (target && !document.getElementById("mainNav")?.contains(target) &&
          !(target as HTMLElement).closest?.(".nav-toggle")) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      const last = lastY.current;
      /* Ignore tiny movements so a trackpad wobble cannot flicker the bar. */
      if (Math.abs(y - last) < 8) return;
      lastY.current = y;
      /* Near the top the full bar belongs there. Further down, going down
         hides it and any upward movement brings the slim one back. */
      if (y <= 8) setNavState("top");
      else if (y > last) setNavState(y > 64 ? "hidden" : "top");
      else setNavState("slim");
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* An open menu, or a keyboard focus, keeps the bar on screen. */
  const state =
    navState === "hidden" && (open || focusInside) ? "slim" : navState;
  const stateClass = state === "top" ? "" : ` site-head--${state}`;

  return (
    <header
      className={`site-head${pathname === "/" ? " site-head--home" : ""}${stateClass}`}
      /* A mouse click also focuses the link, but that must not pin the bar
         open; only keyboard focus is worth interrupting the scroll for. */
      onFocus={(event) => {
        if ((event.target as HTMLElement).matches(":focus-visible")) {
          setFocusInside(true);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocusInside(false);
        }
      }}
    >
      {/* Left: brand name only. */}
      <Link href="/" className="brand" aria-label={`${siteConfig.brandName} — home`}>
        {siteConfig.brandName}
      </Link>

      {/* The nav links live behind the hamburger on every screen size,
          so the header stays clean: brand on the left, one bordered
          group on the right. */}
      <nav
        className={`main-nav${open ? " open" : ""}`}
        id="mainNav"
        aria-label="Main navigation"
      >
        {/* Products: expands to show the four category pages (and the
            all-products page). The chevron button toggles the group;
            clicking the label itself goes to /products. */}
        <div className="nav-group">
          <div className="nav-group-head">
            <Link
              href="/products"
              aria-current={pathname === "/products" ? "page" : undefined}
            >
              Products
            </Link>
            <button
              type="button"
              className="nav-group-toggle"
              aria-expanded={productsOpen ? "true" : "false"}
              aria-controls="navCategories"
              aria-label={productsOpen ? "Hide categories" : "Show categories"}
              onClick={() => setProductsOpen((v) => !v)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={productsOpen ? "nav-chevron open" : "nav-chevron"}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
          {productsOpen && (
            <div className="nav-sub" id="navCategories">
              {CATEGORY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        {/* On phones the search icon and the Order Now button live inside
            this menu, side by side in one row, instead of the header
            group — CSS (max-width: 760px) shows only one copy of each. */}
        <div className="nav-cta-row">
          {open && (
            <Link
              href="/products"
              className="icon-btn search-icon"
              aria-label="Search fish"
              onClick={() => setOpen(false)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" />
              </svg>
            </Link>
          )}
          <Link href="/products" className="btn nav-cta" onClick={() => setOpen(false)}>
            Order Now
          </Link>
        </div>
      </nav>

      {/* Right: one bordered group, in this order — search icon,
          hamburger, cart icon only, Order Now last. */}
      <div className="head-actions">
        <Link href="/products" className="icon-btn search-icon" aria-label="Search fish">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" />
          </svg>
        </Link>
        <button
          type="button"
          className="icon-btn nav-toggle"
          aria-expanded={open ? "true" : "false"}
          aria-controls="mainNav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <HamburgerIcon />}
        </button>
        {/* Cart: icon only, no label. Clicking it opens the cart sidebar. */}
        <CartButton />
        <Link href="/products" className="btn">
          Order Now
        </Link>
      </div>
    </header>
  );
}
