import Link from "next/link";
import { siteConfig } from "@/lib/site";

const FOOTER_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/fish", label: "Fish" },
  { href: "/fish-food", label: "Fish Food" },
  { href: "/medicine", label: "Medicine" },
  { href: "/accessories", label: "Accessories" },
  { href: "/about", label: "Our care" },
  { href: "/blog", label: "Journal" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-top">
        <div>
          <p className="foot-brand">{siteConfig.brandName}</p>
          <p className="foot-tagline">{siteConfig.footerTagline}</p>
        </div>
        <div>
          <p className="foot-label">Visit</p>
          <address className="foot-address">
            <span>{siteConfig.address}</span>
            <Link href="/contact">{siteConfig.hours}</Link>
          </address>
        </div>
      </div>

      <div className="wrap foot-nav">
        <nav aria-label="Footer">
          <ul>
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {siteConfig.socialLinks.length > 0 && (
        <div className="wrap foot-social">
          {siteConfig.socialLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      )}

      <div className="wrap foot-base">
        <span>© {new Date().getFullYear()} {siteConfig.brandName}</span>
        <span>{siteConfig.footerNote}</span>
      </div>
    </footer>
  );
}
