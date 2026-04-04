module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,html}"],
  theme: {
    extend: {
      colors: {
        lightPrimary: "#f0f4f8",
        lightSecondary: "#ffffff",
        darkPrimary: "#1f2937",
        darkSecondary: "#374151",
        accent: "#6366f1",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        serif: ["Merriweather", "serif"],
      },
    },
  },
  plugins: [],
};
