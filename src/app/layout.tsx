import type { Metadata } from "next";
import { Playfair_Display, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700", "800"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-great-vibes",
  weight: ["400"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gauranshi - The Happy Hub | Wedding Packing & Gifts in Sehore",
  description:
    "Your one stop shop for all wedding needs in Sehore (M.P.). Bridal & Groom Packing, Dry Fruits & Hampers, Lagan Patrika, Return Gift Potli, Trousseau Packing & Wedding Decor. Call 9039993141.",
  keywords: [
    "Gauranshi The Happy Hub",
    "wedding packing Sehore",
    "bridal packing Sehore",
    "trousseau packing Sehore",
    "dry fruit box Sehore",
    "return gift potli Sehore",
    "lagan patrika Sehore",
    "Khajanchi Line Sehore",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${greatVibes.variable} ${poppins.variable}`}
    >
      <body className="font-sans antialiased bg-cream text-maroon-deep selection:bg-gold-pale selection:text-maroon-dark">
        {children}
      </body>
    </html>
  );
}
