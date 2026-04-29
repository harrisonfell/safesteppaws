import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F5EFE6",
          soft: "#FAF6EE",
          deep: "#EFE7D8",
        },
        sage: {
          DEFAULT: "#5A7A5A",
          dark: "#2C3E2C",
          mid: "#5A7A5A",
          soft: "#A9BBA1",
          line: "#C9D3BF",
        },
        ink: {
          DEFAULT: "#2A2A2A",
          soft: "#4A4A4A",
          mute: "#6B6B6B",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightish: "-0.015em",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(44,62,44,0.06), 0 8px 24px rgba(44,62,44,0.06)",
        card: "0 1px 0 rgba(44,62,44,0.04), 0 12px 32px rgba(44,62,44,0.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
