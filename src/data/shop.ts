export const SHOP = {
  name: "Gauranshi",
  subtitle: "The Happy Hub",
  tagline: "Shop for Happiness...",
  heroBadge: "Your One Stop Shop for All Wedding Needs",
  bannerTitle: "Complete Wedding Shopping Under One Roof",
  bannerQuote: "Make Your Celebrations More Special with Us...",
  phoneDisplay: "9039993141",
  phoneHref: "tel:+919039993141",
  whatsappNumber: "919039993141",
  addressLine1: "Khajanchi Line",
  addressLine2: "In Front of Brahman Dharamshala",
  cityState: "Sehore (M.P.)",
  fullAddress: "Khajanchi Line, in Front of Brahman Dharamshala, Sehore (M.P.)",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Khajanchi+Line+Brahman+Dharamshala+Sehore+Madhya+Pradesh",
};

export function whatsappUrl(message?: string): string {
  const text =
    message ||
    "Namaste Gauranshi - The Happy Hub! I would like to enquire about wedding packing and essentials.";
  return `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export type CategoryTag = "All" | "Packing" | "Gifts & Hampers" | "Rituals & Decor";

export interface CollectionItem {
  id: string;
  title: string;
  category: Exclude<CategoryTag, "All">;
  image: string;
  shortDesc: string;
  details: string[];
  badge?: string;
}

export const CATEGORIES: CategoryTag[] = [
  "All",
  "Packing",
  "Gifts & Hampers",
  "Rituals & Decor",
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "bridal-packing",
    title: "Bridal Packing",
    category: "Packing",
    image: "/images/bridal-packing.png",
    badge: "Bestseller",
    shortDesc:
      "Velvet potlis, zari trays, and ornate gift boxes curated for every bridal ceremony.",
    details: [
      "Custom velvet & brocade lehenga/saree boxes",
      "Matching zari potlis with pearl tassels",
      "Personalised bride name tags & floral accents",
      "Coordinated colour themes (maroon, gold, pastel)",
    ],
  },
  {
    id: "groom-packing",
    title: "Groom Packing",
    category: "Packing",
    image: "/images/groom-packing.png",
    shortDesc:
      "Royal brocade boxes finished with satin ribbons and kundan brooches for the groom's side.",
    details: [
      "Sherwani, suit & watch presentation boxes",
      "Champagne gold & maroon ribbon finishes",
      "Custom brooch & monogram styling",
      "Matching tilak & shagun gift sets",
    ],
  },
  {
    id: "dry-fruits-packing",
    title: "Dry Fruits Packing",
    category: "Gifts & Hampers",
    image: "/images/dry-fruits-packing.png",
    badge: "Popular",
    shortDesc:
      "Multi-compartment luxury dry fruit boxes designed for wedding invites and family gifting.",
    details: [
      "4, 6 & 8 compartment rigid gold-rimmed boxes",
      "Velvet, acrylic & designer metal lid options",
      "Bulk wedding & festival orders available",
      "Fresh, neat arrangement ready for gifting",
    ],
  },
  {
    id: "hamper-packing",
    title: "Hamper Packing",
    category: "Gifts & Hampers",
    image: "/images/hamper-packing.png",
    shortDesc:
      "Grand woven baskets wrapped in shimmering net and satin bows for unforgettable gifts.",
    details: [
      "Chocolate, sweets & gourmet gift baskets",
      "Transparent tulle wrapping with custom bows",
      "Ring ceremony, engagement & baby shower hampers",
      "Custom budget-friendly & luxury tiers",
    ],
  },
  {
    id: "lagan-patrika",
    title: "Lagan Patrika",
    category: "Rituals & Decor",
    image: "/images/lagan-patrika.png",
    shortDesc:
      "Traditional gold-foil Lagan Patrika folders and auspicious stationery with silk tassels.",
    details: [
      "Classic ivory & antique gold foil designs",
      "Sacred Om & floral motif covers with tassels",
      "Matching shagun envelopes & kumkum sets",
      "Custom printing coordination guidance",
    ],
  },
  {
    id: "return-gift-potli",
    title: "Return Gift Potli",
    category: "Gifts & Hampers",
    image: "/images/return-gift-potli.png",
    badge: "Bulk Ready",
    shortDesc:
      "Vibrant silk brocade potlis with pearl latkans in pink, purple, gold, and maroon.",
    details: [
      "Wide colour palette in Banarasi & brocade silk",
      "Available in sets of 10, 25, 50, 100+",
      "Ideal for haldi, mehendi & sangeet giveaways",
      "Can be pre-packed with dry fruits or sweets",
    ],
  },
  {
    id: "trousseau-packing",
    title: "Trousseau Packing",
    category: "Packing",
    image: "/images/trousseau-packing.png",
    shortDesc:
      "Crisp, structured trousseau boxes for shirts, sarees, suits, jewellery, and cosmetics.",
    details: [
      "Clean fold-and-ribbon styling for outfits",
      "Transparent lid & rigid magnetic box options",
      "Full family trousseau packages",
      "Carefully packed for safe travel",
    ],
  },
  {
    id: "wedding-essentials",
    title: "All Wedding Essentials",
    category: "Rituals & Decor",
    image: "/images/wedding-essentials.png",
    shortDesc:
      "Decorative bangle boxes, sindoor danis, shagun envelopes, and ritual decor under one roof.",
    details: [
      "Mirror-work & embroidered bangle boxes",
      "Brass sindoor danis, bowls & puja items",
      "Designer shagun envelopes & cash boxes",
      "Wedding decor accents & seasonal hampers",
    ],
  },
];

export const HIGHLIGHTS = [
  "Bridal & Groom Packing",
  "Dry Fruits & Hampers",
  "Lagan Patrika",
  "Return Gift Potli",
  "Trousseau Packing",
  "Wedding Decor & Much More...",
];

export const WHY_US = [
  {
    title: "Complete Under One Roof",
    desc: "From Lagan Patrika to return gift potlis and trousseau boxes, save time with every wedding need in one Sehore store.",
  },
  {
    title: "Custom Colour & Theme Styling",
    desc: "Match your packing to the bridal lehenga, haldi yellow, royal maroon, or pastel themes with neat handcrafted finishing.",
  },
  {
    title: "Bulk & Single Orders Welcome",
    desc: "Whether you need one special hamper or 200 return gift potlis for guests, we handle every order with care.",
  },
  {
    title: "Quick WhatsApp Ordering",
    desc: "Shortlist your designs online and message us directly on WhatsApp to confirm pricing, customisation, and pickup timing.",
  },
];
