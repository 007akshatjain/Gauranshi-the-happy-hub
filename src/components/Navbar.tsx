"use client";

import { useState } from "react";
import { Crown, Menu, Phone, X, MessageCircle } from "lucide-react";
import { SHOP, whatsappUrl } from "@/data/shop";

const NAV_LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#why-us", label: "Why Us" },
  { href: "#visit", label: "Visit & Enquiry" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Gauranshi - The Happy Hub Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full royal-gradient text-gold-light shadow-sm ring-2 ring-gold/40 transition-transform group-hover:scale-105">
            <Crown className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-tight text-maroon sm:text-2xl">
              {SHOP.name}
            </span>
            <span className="-mt-1 block font-script text-lg text-gold-dark sm:text-xl">
              {SHOP.subtitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-maroon-dark/80 transition hover:text-maroon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SHOP.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-maroon/20 bg-white px-4 py-2 text-sm font-medium text-maroon transition hover:border-maroon/40 hover:bg-cream-blush"
          >
            <Phone className="h-4 w-4 text-gold-dark" />
            {SHOP.phoneDisplay}
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full royal-gradient px-5 py-2 text-sm font-medium text-cream shadow-royal transition hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4 text-gold-light" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/30 bg-white text-maroon md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-gold/20 bg-cream px-4 pb-5 pt-3 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-maroon-dark hover:bg-cream-warm"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={SHOP.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-maroon/25 bg-white px-3 py-2.5 text-sm font-semibold text-maroon"
            >
              <Phone className="h-4 w-4 text-gold-dark" />
              Call Now
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl royal-gradient px-3 py-2.5 text-sm font-semibold text-cream"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
