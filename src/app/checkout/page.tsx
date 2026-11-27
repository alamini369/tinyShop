"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { saveOrder, useCart, type PlacedOrder } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { SHOP_OWNER_EMAIL } from "@/lib/shop";
import { siteConfig } from "@/lib/site";

function orderEmailText(order: PlacedOrder): { subject: string; body: string } {
  const lines = order.lines
    .map(
      (l) =>
        `- ${l.qty} × ${l.name} — ${formatPrice(l.price)} each = ${formatPrice(
          l.price * l.qty,
        )}`,
    )
    .join("\n");
  const subject = `New order ${order.orderNumber}`;
  const body = [
    `New order ${order.orderNumber} — ${siteConfig.brandName}`,
    ``,
    `Customer: ${order.name}`,
    `Phone: ${order.phone}`,
    `Delivery address: ${order.address}`,
    ``,
    `Order:`,
    lines,
    ``,
    `Subtotal: ${formatPrice(order.subtotal)}`,
    `Delivery: ${formatPrice(order.deliveryFee)}`,
    `Total: ${formatPrice(order.total)}`,
    ``,
    `Placed: ${order.placedAt}`,
  ].join("\n");
  return { subject, body };
}

export default function CheckoutPage() {
  const { lines, subtotal, deliveryFee, total, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  if (order) {
    const { subject, body } = orderEmailText(order);
    const mailto = SHOP_OWNER_EMAIL
      ? `mailto:${SHOP_OWNER_EMAIL}?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(body)}`
      : null;
    return (
      <div className="wrap">
        <div className="confirmation" role="status">
          <p className="kicker">Order placed</p>
          <h2>Thank you, {order.name}.</h2>
          <p>
            Your order <strong>{order.orderNumber}</strong> is saved on this
            device. It will be delivered to the address you gave.
          </p>
          <p style={{ marginTop: ".8rem" }}>
            {order.name} · {order.phone}
            <br />
            {order.address}
          </p>
          <p style={{ marginTop: ".8rem" }}>
            Subtotal: {formatPrice(order.subtotal)} · Delivery:{" "}
            {formatPrice(order.deliveryFee)} · Total:{" "}
            <strong>{formatPrice(order.total)}</strong> ·{" "}
            {order.lines.reduce((s, l) => s + l.qty, 0)} item(s)
          </p>
          <p style={{ marginTop: ".8rem" }}>
            No payment was taken — this is a checkout with no backend and no
            payment provider.
          </p>

          <h2 style={{ marginTop: "1.6rem", fontSize: "1.2rem" }}>
            Send this order to the shop
          </h2>
          {mailto ? (
            <>
              <p style={{ marginTop: ".5rem" }}>
                This opens your email app with the order already written to{" "}
                {SHOP_OWNER_EMAIL}. Press Send in your email app — the app
                itself does not send email.
              </p>
              <p style={{ marginTop: "1rem" }}>
                <a href={mailto} className="btn">
                  Email order to the shop
                </a>
              </p>
            </>
          ) : (
            <>
              <p style={{ marginTop: ".5rem" }}>
                No shop email is set yet, so the app cannot open an email to
                the shop. Copy the order email below and send it to the shop
                owner yourself. To enable the email button, set{" "}
                <code>SHOP_OWNER_EMAIL</code> in{" "}
                <code>src/lib/site.ts</code> (see CUSTOMIZE.md).
              </p>
              <textarea
                readOnly
                value={`Subject: ${subject}\n\n${body}`}
                rows={14}
                style={{ width: "100%", marginTop: "1rem" }}
                aria-label="Order email text to copy"
                onFocus={(e) => e.target.select()}
              />
              <p style={{ marginTop: "1rem" }}>
                <button
                  type="button"
                  className="btn secondary"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        `Subject: ${subject}\n\n${body}`,
                      );
                      setCopied(true);
                    } catch {
                      setCopied(false);
                    }
                  }}
                >
                  {copied ? "Copied" : "Copy order email"}
                </button>
              </p>
            </>
          )}

          <p style={{ marginTop: "1.2rem" }}>
            <Link href="/products" className="btn">
              Order more bowls
            </Link>
          </p>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="wrap">
        <div className="page-head">
          <h1>Checkout</h1>
          <p>Your cart is empty, so there is nothing to check out yet.</p>
        </div>
        <p style={{ paddingBottom: "3rem" }}>
          <Link href="/products" className="btn">
            See today&apos;s bowls
          </Link>
        </p>
      </div>
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const placed: PlacedOrder = {
      orderNumber: `${siteConfig.orderPrefix}-${Date.now().toString(36).toUpperCase()}`,
      placedAt: new Date().toISOString(),
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      fulfilment: "delivery",
      lines: lines.map((l) => ({
        slug: l.slug,
        name: l.product.name,
        qty: l.qty,
        price: l.product.price,
      })),
      subtotal,
      deliveryFee,
      total,
    };
    saveOrder(placed);
    clear();
    setOrder(placed);
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Checkout</h1>
        <p>
          Delivery only — flat {formatPrice(deliveryFee)} delivery. No payment
          is taken and nothing leaves your browser until you email the order
          to the shop. Your order is saved on this device only.
        </p>
      </div>
      <div className="checkout-layout">
        <form onSubmit={onSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
              />
            </div>
            <div className="form-field full">
              <label htmlFor="address">Delivery address</label>
              <textarea
                id="address"
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                autoComplete="street-address"
              />
            </div>
          </div>
          <p style={{ marginTop: "1.4rem" }}>
            <button type="submit" className="btn">
              Submit order — {formatPrice(total)}
            </button>
          </p>
          <p style={{ marginTop: ".8rem" }}>
            After you submit, you will get an order number and a way to email
            the order to the shop owner.
          </p>
        </form>

        <aside className="summary" aria-label="Order summary">
          <h2>Your order</h2>
          {lines.map((l) => (
            <div className="summary-row" key={l.slug}>
              <span>
                {l.qty} × {l.product.name}
              </span>
              <span>{formatPrice(l.lineTotal)}</span>
            </div>
          ))}
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span>{formatPrice(deliveryFee)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
