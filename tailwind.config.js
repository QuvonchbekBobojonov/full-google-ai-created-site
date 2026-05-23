/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'premium-ambient': '0 0 40px -10px rgba(255, 255, 255, 0.1)',
      }
    },
  },
  plugins: [],
}
