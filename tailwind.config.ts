import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        director: {
          black:    "#0A0A08",
          charcoal: "#1A1A18",
          ash:      "#2C2C2A",
          bone:     "#F5F4F0",
          muted:    "#888780",
          accent:   "#EF9F27",
          blue:     "#378ADD",
        }
      },
      fontFamily: {
        sans:  ["'Inter'", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
      },
      fontSize: {
        "display": ["72px", { lineHeight: "1.05", fontWeight: "700" }],
        "hero":    ["56px", { lineHeight: "1.1",  fontWeight: "700" }],
      },
      backgroundImage: {
        "hero-scrim": "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)"
      }
    },
  },
  plugins: [],
} satisfies Config
