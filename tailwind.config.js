/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#171717",
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        flame: {
          orange: "#F97316",
          yellow: "#FBBF24",
          ivory: "#FFF7ED",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "flame-gradient": "linear-gradient(135deg, #F97316 0%, #FBBF24 100%)",
        "flame-gradient-hover":
          "linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(23, 23, 23, 0.04), 0 4px 16px rgba(23, 23, 23, 0.04)",
        card: "0 1px 3px rgba(23, 23, 23, 0.05), 0 8px 24px rgba(23, 23, 23, 0.04)",
        flame: "0 8px 24px -6px rgba(249, 115, 22, 0.35)",
      },
    },
  },
  plugins: [],
};
