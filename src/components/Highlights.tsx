import { CheckCircle2, Heart, Sparkles } from "lucide-react";
import { HIGHLIGHTS, SHOP, WHY_US } from "@/data/shop";

export default function Highlights() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden royal-gradient py-16 text-cream sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-gold-light/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-roseaccent/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Banner Title */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold-light">
            <Sparkles className="h-3.5 w-3.5" />
            {SHOP.bannerQuote}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {SHOP.bannerTitle}
          </h2>
          <p className="mt-3 text-sm text-cream/80 sm:text-base">
            Every ribbon, potli, and box is crafted to make your family&apos;s
            celebrations look royal and unforgettable.
          </p>
        </div>

        {/* Checklist Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-gold/30 bg-white/10 px-5 py-3.5 backdrop-blur-sm"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-light" />
              <span className="text-sm font-medium text-cream sm:text-base">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* 4 Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-gold/25 bg-maroon-dark/55 p-5 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-gold-light">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
