/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          blue: "#0A2540",
          navy: "#001529",
          gold: "#D4AF37",
          accent: "#0070F3",
          light: "#F4F6F9"
        }
      }
    },
  },
  plugins: [],
}
