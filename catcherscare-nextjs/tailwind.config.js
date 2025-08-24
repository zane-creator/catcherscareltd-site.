/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: "#2CA6A4",
          navy: "#1D2D50",
        },
      },
    },
  },
  plugins: [],
}
