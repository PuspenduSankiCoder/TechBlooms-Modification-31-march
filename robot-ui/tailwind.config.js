/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          pink: "#EA4C89",
          purple: "#7C3AED",
          blue: "#3B82F6",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
        glow: "0 0 0 6px rgba(234, 76, 137, 0.12)",
      },
      borderRadius: {
        xl: "22px",
      },
    },
  },
  plugins: [],
};

