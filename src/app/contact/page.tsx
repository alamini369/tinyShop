"use client";

import { useState, type FormEvent } from "react";
import { siteConfig, storageKeys } from "@/lib/site";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const raw = localStorage.getItem(storageKeys.contact);
      const prev = raw ? JSON.parse(raw) : [];
      localStorage.setItem(
        storageKeys.contact,
        JSON.stringify([
          { name, email, phone, subject, message, sentAt: new Date().toISOString() },
          ...(Array.isArray(prev) ? prev : []),
        ]),
      );
    } catch {
      // The confirmation still shows even if local saving is unavailable.
    }
    setDone(true);
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <p className="kicker">Contact</p>
        <h1>Talk to us about your aquarium</h1>
        <p>
          Visit us at {siteConfig.address}, {siteConfig.hours.toLowerCase()}{" "}
          — or send a message here. Messages are saved on this device only;
          there is no backend, so nothing is sent to a server.
        </p>
      </div>

      {done ? (
        <div className="confirmation" role="status">
          <h2>Message saved.</h2>
          <p>
            Thank you, {name || "friend"}. Your message is saved on this
            device. Because this app has no backend, it has not been sent
            anywhere — please also contact us directly if it is urgent.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setName("");
                setEmail("");
                setPhone("");
                setSubject("");
                setMessage("");
                setDone(false);
              }}
            >
              Send another message
            </button>
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} style={{ paddingBottom: "3rem" }}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input id="name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
            </div>
            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" required value={subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div className="form-field full">
              <label htmlFor="message">Message</label>
              <textarea id="message" required rows={6} value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
          </div>
          <p style={{ marginTop: "1.4rem" }}>
            <button type="submit" className="btn">
              Send message
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
