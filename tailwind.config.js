/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        admin: {
          dark: {
            primary: "#181818",
            secondary: "#2f2f2f",
          },
          light: {
            primary: "#ffffff",
            secondary: "#dedede",
          },
          cards: {
            DEFAULT: "rgba(0, 0, 0, 0.33)",
            light: "rgba(255, 255, 255, 0.53)",
          },
        },
      },
    },
  },
  plugins: [],
};