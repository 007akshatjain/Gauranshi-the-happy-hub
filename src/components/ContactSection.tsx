"use client";

import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Navigation, Phone, Send } from "lucide-react";
import { COLLECTIONS, SHOP, whatsappUrl } from "@/data/shop";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Bridal Packing");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      "Namaste Gauranshi - The Happy Hub!",
      `Name: ${name.trim() || "Customer"}`,
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      `Interested in: ${service}`,
      date ? `Function Date: ${date}` : "",
      notes.trim() ? `Details: ${notes.trim()}` : "",
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="visit"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark sm:text-sm">
          Visit Our Store in Sehore
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-maroon sm:text-4xl lg:text-5xl">
          Custom Order &amp; Enquiry
        </h2>
        <div className="ornament-line mx-auto mt-4 w-48" />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Store Card */}
        <div className="flex flex-col justify-between rounded-3xl royal-gradient p-7 text-cream shadow-royal sm:p-9 lg:col-span-5">
          <div>
            <p className="font-script text-4xl text-gold-light">
              {SHOP.name} - {SHOP.subtitle}
            </p>
            <p className="mt-2 text-sm text-cream/80">{SHOP.tagline}</p>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold-light">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                    Shop Address
                  </p>
                  <p className="mt-1 text-base font-medium leading-snug text-white">
                    {SHOP.addressLine1}
                    <br />
                    {SHOP.addressLine2}
                    <br />
                    {SHOP.cityState}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold-light">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                    Call / WhatsApp
                  </p>
                  <a
                    href={SHOP.phoneHref}
                    className="mt-1 block font-display text-2xl font-bold tracking-wide text-white hover:text-gold-light"
                  >
                    +91 {SHOP.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SHOP.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full gold-shimmer px-5 py-3 text-sm font-bold text-maroon-deep shadow-gold transition hover:opacity-95"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
            <a
              href={SHOP.phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/50 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-gold-light" />
              Call Store
            </a>
          </div>
        </div>

        {/* Right: WhatsApp Enquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-gold/30 bg-white p-7 shadow-card sm:p-9 lg:col-span-7"
        >
          <h3 className="font-display text-2xl font-bold text-maroon">
            Send a Quick Enquiry
          </h3>
          <p className="mt-1 text-sm text-maroon-dark/70">
            Fill in your requirement and we&apos;ll open it straight in WhatsApp
            so you can get photos and pricing quickly.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="eq-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-dark"
              >
                Your Name *
              </label>
              <input
                id="eq-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full rounded-xl border border-gold/40 bg-cream px-4 py-3 text-sm text-maroon-deep outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/15"
              />
            </div>

            <div>
              <label
                htmlFor="eq-phone"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-dark"
              >
                Mobile Number
              </label>
              <input
                id="eq-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98XXXXXXXX"
                className="w-full rounded-xl border border-gold/40 bg-cream px-4 py-3 text-sm text-maroon-deep outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/15"
              />
            </div>

            <div>
              <label
                htmlFor="eq-service"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-dark"
              >
                What are you looking for?
              </label>
              <select
                id="eq-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-gold/40 bg-cream px-4 py-3 text-sm text-maroon-deep outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/15"
              >
                {COLLECTIONS.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
                <option value="Complete Wedding Package">
                  Complete Wedding Package
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="eq-date"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-dark"
              >
                Wedding / Function Date
              </label>
              <input
                id="eq-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-gold/40 bg-cream px-4 py-3 text-sm text-maroon-deep outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/15"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="eq-notes"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-maroon-dark"
            >
              Quantity / Colour Theme / Notes
            </label>
            <textarea
              id="eq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Need 50 maroon return gift potlis and 6 bridal packing boxes..."
              className="w-full rounded-xl border border-gold/40 bg-cream px-4 py-3 text-sm text-maroon-deep outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/15"
            />
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full royal-gradient px-6 py-3.5 text-sm font-semibold text-cream shadow-royal transition hover:opacity-95 sm:text-base"
          >
            <Send className="h-4 w-4 text-gold-light" />
            Send Enquiry on WhatsApp
            <MessageCircle className="h-4 w-4 text-gold-light" />
          </button>
        </form>
      </div>
    </section>
  );
}
