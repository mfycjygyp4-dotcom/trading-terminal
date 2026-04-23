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
        night: "#121018",
        plum: "#2a1e37",
        rose: "#f2d6dc",
        blush: "#f9eaee",
        gold: "#c9a66b"
      },
      boxShadow: {
        glow: "0 18px 50px -15px rgba(201, 166, 107, 0.45)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
};

export default config;
