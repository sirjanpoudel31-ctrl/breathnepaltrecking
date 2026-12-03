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
        forest: {
          DEFAULT: "#12372A",
          dark: "#0C261D",
          light: "#1B4D3C",
        },
        charcoal: {
          DEFAULT: "#17211D",
          muted: "#2C3A34",
        },
        ivory: {
          DEFAULT: "#F7F5EF",
          warm: "#EFECE2",
        },
        gold: {
          DEFAULT: "#C6A66B",
          light: "#D8BE8B",
          dark: "#A6864C",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 20px 50px -15px rgba(18, 55, 42, 0.12)",
        card: "0 10px 30px -10px rgba(23, 33, 29, 0.10)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        kenBurns: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.06)" },
          "100%": { transform: "scale(1)" },
        },
        scrollLine: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "40%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 0.55s ease-out forwards",
        "ken-burns": "kenBurns 26s ease-in-out infinite",
        "scroll-line": "scrollLine 2.2s cubic-bezier(0.45, 0, 0.55, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
