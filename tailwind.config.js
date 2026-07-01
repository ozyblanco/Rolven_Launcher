/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: '#fba30c',
      },
      boxShadow: {
        'neon': '0 0 10px #fba30c, 0 0 20px #fba30c',
      },
    },
  },
  plugins: [],
}