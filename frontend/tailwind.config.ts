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
        bg: "#FAFAF8",
        "bg-card": "#FFFFFF",
        primary: {
          DEFAULT: "#1A3D2E",
          hover: "#2D6A4F",
        },
        accent: {
          DEFAULT: "#CAFF00",
          fg: "#0A1F0F",
        },
        text: {
          primary: "#111111",
          secondary: "#5C6370",
          muted: "#9CA3AF",
        },
        border: "#E5E7EB",
        danger: "#E63946",
        trust: {
          high: "#16A34A",
          mid: "#F59E0B",
          low: "#E63946",
        },
        tier: {
          fire: "#FF4500",
          good: "#1A3D2E",
          fair: "#D1D5DB",
        },
      },
      fontFamily: {
        fraunces: ["var(--font-fraunces)", "Georgia", "serif"],
        syne: ["var(--font-syne)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)", filter: "blur(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)", filter: "blur(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s ease-in-out infinite",
        "fade-up": "fade-up 0.5s cubic-bezier(0.32, 0.72, 0, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
