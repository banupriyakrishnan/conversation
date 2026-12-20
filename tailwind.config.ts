import type { Config } from "tailwindcss";

/** All card colours live here. Change a value and it updates everywhere
 *  except the SVG artwork, which keeps its own palette at the top of
 *  VelWallpaper.tsx and HeartPattern.tsx. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "teal-night": { DEFAULT: "#0d2f33", light: "#123c40", deep: "#071d20" },
        "vel-gold": { DEFAULT: "#d4a63a", light: "#f3d27a" },
        "lotus-pink": "#f08bb0",
        "peacock-blue": "#1f5fbf",
        choco: {
          100: "#f6ddd5",
          200: "#e9a99a",
          300: "#c98f7a",
          400: "#a9745f",
          500: "#8a5a45",
          600: "#5a3426",
          700: "#5e3821", // Bobby's bubbles
          800: "#3b2219",
          900: "#24130d",
        },
        bubble: "#242625", // SK's bubbles
        bar: "#0b0b0b", // chat header
      },
      backgroundImage: {
        "vel-gold": "linear-gradient(135deg, #d4a63a, #f3d27a)",
        "teal-night": "linear-gradient(180deg, #0d2f33, #123c40)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Roboto", "system-ui", "sans-serif"],
      },
      screens: {
        // The phone bezel only appears when there is room for it.
        frame: { raw: "(min-width: 640px) and (min-height: 600px)" },
      },
    },
  },
  plugins: [],
};

export default config;
