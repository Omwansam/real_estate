/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#C9A84C",
          50: "#FAF5E7",
          100: "#F3E8C4",
          200: "#E8D08A",
          300: "#DDC060",
          400: "#C9A84C",
          500: "#B8933A",
          600: "#9A7A2E",
          700: "#7A5F23",
          800: "#5C4619",
          900: "#3D2E10",
        },
        dark: {
          DEFAULT: "#0A0A0F",
          50: "#1A1A2E",
          100: "#16213E",
          200: "#0F3460",
          300: "#0A0A0F",
        },
        neutral: {
          850: "#1C1C24",
          900: "#14141A",
          950: "#0A0A0F",
        },
      },
      fontFamily: {
        sans: ["Outfit-Regular"],
        "sans-medium": ["Outfit-Medium"],
        "sans-semibold": ["Outfit-SemiBold"],
        "sans-bold": ["Outfit-Bold"],
        serif: ["Cormorant-Regular"],
        "serif-italic": ["Cormorant-Italic"],
        "serif-bold": ["Cormorant-Bold"],
      },
    },
  },
  plugins: [],
};

