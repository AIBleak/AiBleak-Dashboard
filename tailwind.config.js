/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          start: "#4a91e2",
          end: "#54c6df",
          600: "#4a91e2",
          500: "#54c6df",
        },
      },
      backgroundImage: {
        "primary-gradient": "linear-gradient(to right, #4a91e2, #54c6df)",
      },
    },
  },
  plugins: [],
};
