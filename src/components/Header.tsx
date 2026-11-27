"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CartButton from "@/components/CartButton";
import { siteConfig } from "@/lib/site";

const NAV = [
  { href: "/products", label: "Products" },
  { href: "/#how", label: "How it works" },
  { href: "/about", label: "Our farms" },
  { href: "/#stories", label: "Stories" },
  { href: "/blog", label: "Journal" },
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

  return (
    <header className="site-head">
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
              aria-label="Search bowls"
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
        <Link href="/products" className="icon-btn search-icon" aria-label="Search bowls">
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
