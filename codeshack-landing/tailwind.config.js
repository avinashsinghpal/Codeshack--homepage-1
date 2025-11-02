/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pink-accent': '#ff6b9d', // Pink accent color from the design
      },
    },
  },
  plugins: [],
}

