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
        bg: "#F8F5F0",
        surface: "#FFFFFF",
        border: "#E5DDD0",
        gold: "#C9A84C",
        "gold-light": "#E2C97E",
        heading: "#1A1A1A",
        text: "#555555",
        muted: "#555555",
        footer: "#F0EBE3",
        marble: "#F0EBE3"
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Raleway", "sans-serif"]
      },
      backgroundImage: {
        "marble-texture": "url('/textures/marble.svg')"
      },
      boxShadow: {
        gold: "0 0 32px rgba(201, 168, 76, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
