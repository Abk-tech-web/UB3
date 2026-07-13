/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3454D1",
        secondary: "#0B1329",
        light: "#F6F7F9",
        dark: "#121A38"
      },
      fontFamily: {
        heading: ["Space Grotesk","sans-serif"],
        body:["IBM Plex Sans","sans-serif"]
      }
    },
  },
  plugins: [],
}
