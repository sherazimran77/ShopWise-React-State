/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        display: ["Fraunces", "serif"],
      },
      colors: {
        brand: {
          50: "#fff5f2",
          100: "#ffe8e2",
          500: "#ff6b4d",
          600: "#e0502f",
          700: "#c03d1e",
        },
      },
    },
  },
  plugins: [],
};
