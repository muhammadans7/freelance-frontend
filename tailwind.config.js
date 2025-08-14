/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1abc9c",
        "primary-hover": "#16a085",
        secondary: "#2c3e50",
        accent: "#f39c12",
        background: "#f5f7fa",
        card: "#ffffff",
        "text-primary": "#2c3e50",
        "text-secondary": "#7f8c8d",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
