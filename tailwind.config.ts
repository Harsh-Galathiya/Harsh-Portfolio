import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F5F1",
        ink: "#121212",
        muted: "#5E5E58",
        hairline: "#D9D9D2",
        white: "#FFFFFF",
        accent: {
          DEFAULT: "#2B35FF",
          tint: "#DDE0FF",
          light: "#9AA0FF",
        },
        dark: {
          hairline: "#3A3A37",
          muted: "#A5A59E",
          "muted-light": "#D4D4CE",
        },
      },
      fontFamily: {
        sans: ["'Bricolage Grotesque'", "system-ui", "-apple-system", "sans-serif"],
        heading: ["'Bricolage Grotesque'", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      borderRadius: {
        card: "28px",
        panel: "32px",
        phone: "44px",
      },
      letterSpacing: {
        tightest: "-0.035em",
        tighter: "-0.03em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-33.333%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
