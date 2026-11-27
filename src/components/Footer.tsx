"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { siteConfig, storageKeys } from "@/lib/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      localStorage.setItem(storageKeys.newsletter, email.trim());
    } catch {
      // The confirmation still shows even if local saving is unavailable.
    }
    setEmail("");
    setDone(true);
  }

  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <p className="foot-brand">{siteConfig.brandName}</p>
          <p>{siteConfig.footerTagline}</p>
        </div>
        <div>
          <h3>Visit</h3>
          <p>
            {siteConfig.address}
            <br />
            {siteConfig.hours}
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <p>
            <Link href="/products">Products</Link>
            <br />
            <Link href="/#how">How it works</Link>
            <br />
            <Link href="/about">Our farms</Link>
            <br />
            <Link href="/blog">Journal</Link>
          </p>
        </div>
        <div>
          <h3>{siteConfig.newsletterTitle}</h3>
          <p>{siteConfig.newsletterText}</p>
          {done ? (
            <p className="notice" role="status">
              You&apos;re on the list. The next letter arrives on Sunday.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="news-form">
              <label htmlFor="newsEmail" className="visually-hidden">
                Email address
              </label>
              <input
                id="newsEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              <button type="submit" className="btn">
                Sign up
              </button>
            </form>
          )}
        </div>
      </div>
      {siteConfig.socialLinks.length > 0 && (
        <div className="wrap" style={{ paddingBottom: "1rem" }}>
          {siteConfig.socialLinks.map((link) => (
            <a key={link.href} href={link.href} style={{ marginRight: "1.2rem" }}>
              {link.label}
            </a>
          ))}
        </div>
      )}
      <div className="wrap foot-base">
        <span>© 2026 {siteConfig.brandName}</span>
        <span>{siteConfig.footerNote}</span>
      </div>
    </footer>
  );
}
