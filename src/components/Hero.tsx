import Image from "next/image";
import { ArrowDown, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { SHOP, whatsappUrl } from "@/data/shop";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream-warm via-cream to-cream-blush/50">
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-light/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-roseaccent/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left: Copy */}
        <div className="text-center lg:col-span-6 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-maroon shadow-sm sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
            {SHOP.heroBadge}
          </span>

          <h1 className="mt-5 font-display text-5xl font-bold leading-none tracking-tight text-maroon sm:text-6xl lg:text-7xl">
            {SHOP.name}
          </h1>
          <p className="mt-1 font-script text-4xl text-gold-dark sm:text-5xl lg:text-6xl">
            {SHOP.subtitle}
          </p>

          <p className="mt-3 text-base font-medium italic text-maroon-light sm:text-lg">
            {SHOP.tagline}
          </p>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-maroon-deep/80 sm:text-base lg:mx-0">
            Handcrafted bridal &amp; groom packing, luxury dry fruit boxes,
            return gift potlis, Lagan Patrika, and complete trousseau styling
            for families across Sehore (M.P.).
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full royal-gradient px-7 py-3.5 text-sm font-semibold text-cream shadow-royal transition hover:-translate-y-0.5 hover:opacity-95 sm:text-base"
            >
              <MessageCircle className="h-5 w-5 text-gold-light" />
              Order on WhatsApp
            </a>
            <a
              href={SHOP.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gold/60 bg-white px-7 py-3.5 text-sm font-semibold text-maroon shadow-sm transition hover:bg-cream-warm sm:text-base"
            >
              <Phone className="h-4 w-4 text-gold-dark" />
              {SHOP.phoneDisplay}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-maroon-dark/80 sm:text-sm lg:justify-start">
            <a
              href={SHOP.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-maroon"
            >
              <MapPin className="h-4 w-4 text-gold-dark" />
              {SHOP.addressLine1}, {SHOP.cityState}
            </a>
            <a
              href="#collections"
              className="inline-flex items-center gap-1 text-maroon underline decoration-gold/60 underline-offset-4 hover:text-maroon-light"
            >
              Browse 8 Categories
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Hero Visual */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-2xl">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white p-2 shadow-royal ring-1 ring-gold/40">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero.png"
                  alt="Gauranshi - The Happy Hub luxury Indian wedding trousseau and packing display"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Floating celebratory badge */}
            <div className="mt-4 flex justify-center sm:mt-0 sm:block">
              <div className="rounded-2xl border border-gold/40 bg-white/95 px-5 py-3 shadow-card backdrop-blur sm:absolute sm:-bottom-5 sm:left-6">
                <p className="font-display text-sm font-bold text-maroon sm:text-base">
                  {SHOP.bannerTitle}
                </p>
                <p className="text-xs text-maroon-dark/70">
                  Custom themes &bull; Single &amp; bulk wedding orders
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
