import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#040f0f",
          charcoal: "#040f0f",
          section: "#040f0f",
          green: "#4a9826",
          neon: "#4a9826",
          hover: "#4a9826",
          text: "#ffffff",
          muted: "#bebfc4",
          subtle: "#bebfc4"
        }
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 32px rgba(74, 152, 38, 0.14)",
        "glow-strong": "0 0 42px rgba(74, 152, 38, 0.22)"
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)"
      }
    }
  },
  plugins: []
};

export default config;
