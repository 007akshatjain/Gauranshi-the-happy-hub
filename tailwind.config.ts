import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#6B0F2B",
          dark: "#47081C",
          deep: "#320413",
          light: "#8F1D40",
        },
        gold: {
          DEFAULT: "#C99A3B",
          light: "#E6C77A",
          pale: "#F6E9C8",
          dark: "#9F7420",
        },
        cream: {
          DEFAULT: "#FFF9F2",
          warm: "#FDF0E0",
          blush: "#FCEEF2",
        },
        roseaccent: "#C85A79",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        royal: "0 18px 45px -15px rgba(71, 8, 28, 0.22)",
        card: "0 10px 30px -12px rgba(71, 8, 28, 0.14)",
        gold: "0 8px 24px -8px rgba(201, 154, 59, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
