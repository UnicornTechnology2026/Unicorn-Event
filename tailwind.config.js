/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0d1117",
        bg2: "#111820",
        bg3: "#161e28",
        fg: "#ede8df",
        fg2: "#a09888",
        gold: "#e6a817",
        gold2: "#c48f10",
        line: "rgba(255,255,255,0.08)", // --border
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "sans-serif"],
      },
      borderRadius: {
        btn: "3px", // --btn-radius
      },
    },
  },
  plugins: [],
};
