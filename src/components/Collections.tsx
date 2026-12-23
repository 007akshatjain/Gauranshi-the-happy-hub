"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, MessageCircle, X, Eye } from "lucide-react";
import {
  CATEGORIES,
  COLLECTIONS,
  type CategoryTag,
  type CollectionItem,
  whatsappUrl,
} from "@/data/shop";

export default function Collections() {
  const [active, setActive] = useState<CategoryTag>("All");
  const [selected, setSelected] = useState<CollectionItem | null>(null);

  const visible =
    active === "All"
      ? COLLECTIONS
      : COLLECTIONS.filter((item) => item.category === active);

  return (
    <section id="collections" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      {/* Section Heading */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark sm:text-sm">
          Our Signature Range
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-maroon sm:text-4xl lg:text-5xl">
          Wedding Packing &amp; Essentials
        </h2>
        <div className="ornament-line mx-auto mt-4 w-48" />
        <p className="mt-4 text-sm text-maroon-dark/75 sm:text-base">
          Tap any category to explore details or send a direct WhatsApp enquiry
          for custom colours, quantities, and pricing.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {CATEGORIES.map((cat) => {
          const isOn = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                isOn
                  ? "royal-gradient text-cream shadow-royal"
                  : "border border-gold/35 bg-white text-maroon hover:border-maroon/40 hover:bg-cream-warm"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Cards Grid: 1 col mobile -> 2 col tablet -> 4 col desktop */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-royal"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-warm">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {item.badge && (
                <span className="absolute left-3 top-3 rounded-full royal-gradient px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-light shadow">
                  {item.badge}
                </span>
              )}
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-maroon shadow transition hover:bg-cream-warm"
                aria-label={`View details for ${item.title}`}
              >
                <Eye className="h-3.5 w-3.5" />
                Details
              </button>
            </div>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                {item.category}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-maroon">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-maroon-dark/75">
                {item.shortDesc}
              </p>

              <a
                href={whatsappUrl(
                  `Namaste Gauranshi - The Happy Hub! I am interested in *${item.title}*. Please share designs and pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-maroon/20 bg-cream px-4 py-2.5 text-sm font-semibold text-maroon transition hover:border-maroon hover:bg-maroon hover:text-cream"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire Now
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Quick-View Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/40 bg-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-maroon shadow hover:bg-white"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-warm">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>

            <div className="p-6 sm:p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                {selected.category}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-maroon sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-2 text-sm text-maroon-dark/80 sm:text-base">
                {selected.shortDesc}
              </p>

              <ul className="mt-5 space-y-2.5">
                {selected.details.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm text-maroon-deep/90"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl(
                    `Namaste Gauranshi - The Happy Hub! Please share available designs and rates for *${selected.title}*.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full royal-gradient px-6 py-3 text-sm font-semibold text-cream shadow-royal transition hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" />
                  Ask Price on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-gold/40 bg-white px-6 py-3 text-sm font-semibold text-maroon hover:bg-cream-warm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
