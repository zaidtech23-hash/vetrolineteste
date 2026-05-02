import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#060910",
          card: "#0a0f1a",
          panel: "#111827",
          surface: "#0d1117",
        },
        border: {
          default: "#1a2332",
        },
        text: {
          primary: "#e2e8f0",
          secondary: "#94a3b8",
          muted: "#3d5166",
          subtle: "#64748b",
        },
        brand: {
          cyan: "#00c9ff",
          green: "#06d6a0",
          yellow: "#ffd166",
          red: "#ef476f",
          orange: "#ff9f1c",
        },
      },
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
        display: ["Rajdhani", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-grad": "linear-gradient(135deg, #00c9ff, #06d6a0)",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.4s ease both",
        blink: "blink 1.5s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
