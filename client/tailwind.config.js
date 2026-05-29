/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["DM Mono", "monospace"],
        display: ["Bebas Neue", "sans-serif"],
      },
      colors: {
        lime: { DEFAULT: "#c8f060", dark: "#0a0a0a" },
      },
    },
  },
  plugins: [],
};
