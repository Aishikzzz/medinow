/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#335E90",
        secondary: "#87C6EC",
        cream: "#F5F5F5"
      }
    },
  },
  plugins: [],
}

