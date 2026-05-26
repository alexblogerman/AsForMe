import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: { brand: "#FF1F6E" },
        cyan: { brand: "#4DD9D9" },
        yellow: { brand: "#FFE600" },
        dark: { brand: "#1A1A2E" },
      },
      fontFamily: {
        clash: ['"Clash Display"', "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
