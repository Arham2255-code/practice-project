import type { Config } from "tailwindcss";

// Single source of truth for the design tokens taken from the Figma file.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0b2a4a",
        ink: "#0a2a4a",
        brand: { DEFAULT: "#1a4f8a", dark: "#1d4a80" },
        ice: "#e8eef5",
        line: "#b9c9dc",
        mute: "#6b7280",
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { page: "1280px" },
    },
  },
  plugins: [],
};
export default config;