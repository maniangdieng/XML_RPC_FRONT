import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        ink: {
          950: "#0A0A0F",
          900: "#111118",
          800: "#1A1A28",
          700: "#252538",
        },
        amber: {
          400: "#FBBF24",
          300: "#FCD34D",
          200: "#FDE68A",
        },
        slate: {
          400: "#94A3B8",
          300: "#CBD5E1",
          200: "#E2E8F0",
        },
      },
    },
  },
  plugins: [],
};
export default config;
