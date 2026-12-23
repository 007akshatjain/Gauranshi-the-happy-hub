import { Crown, Heart, MapPin, MessageCircle, Phone } from "lucide-react";
import { SHOP, whatsappUrl } from "@/data/shop";

export default function Footer() {
  return (
    <>
      <footer className="border-t border-gold/30 bg-maroon-deep text-cream">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                <Crown className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-bold text-white">
                {SHOP.name}
              </span>
              <span className="font-script text-2xl text-gold-light">
                {SHOP.subtitle}
              </span>
            </div>
            <p className="text-xs text-cream/70">{SHOP.bannerQuote}</p>
          </div>

          <div className="flex flex-col items-center gap-2 text-sm text-cream/85 md:items-end">
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold-light" />
              {SHOP.fullAddress}
            </p>
            <a
              href={SHOP.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-gold-light hover:underline"
            >
              <Phone className="h-4 w-4" />
              +91 {SHOP.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 text-center text-xs text-cream/60">
          <p className="inline-flex items-center gap-1">
            &copy; {new Date().getFullYear()} {SHOP.name} - {SHOP.subtitle},
            Sehore. Crafted with <Heart className="h-3.5 w-3.5 text-roseaccent" />{" "}
            for your celebrations.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp CTA for mobile & desktop */}
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-[#1ebe5d]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
