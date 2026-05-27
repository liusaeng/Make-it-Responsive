/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        navy: "#183B56",
        slate: "#5A7184",
        accent: "#FF6551",
        "card-muted": "#EDF2F7",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        "dm-sans": ["DM Sans", "sans-serif"],
      },
      width: {
        card: "333px",
      },
      height: {
        card: "268px",
      },
      maxWidth: {
        section: "1420px",
      },
      lineHeight: {
        "title-desktop": "50px",
        "title-mobile": "40px",
        "card-title": "32px",
        "card-sub": "28px",
      },
      letterSpacing: {
        "card-title": "0.2px",
      },
    },
  },
  plugins: [],
};
