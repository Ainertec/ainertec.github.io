/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        // Preto / azul-marinho profundo
        base: {
          950: "#020408",
          900: "#05091a",
          800: "#0a1226",
          700: "#0f1b33",
        },
        // Azul-marinho
        navy: {
          950: "#040a18",
          900: "#081228",
          800: "#0d1b38",
          700: "#152848",
          600: "#1f375e",
        },
        // Acento discreto: azul-aço dessaturado (sem neon)
        brand: {
          50: "#f5f8fc",
          100: "#e8eef6",
          200: "#cbd8e7",
          300: "#a9bcd3",
          400: "#8aa1bd",
          500: "#6d84a1",
          600: "#556a85",
        },
      },
      boxShadow: {
        soft: "0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 24px 48px -32px rgba(0, 0, 0, 0.9)",
        card: "0 20px 40px -32px rgba(0, 0, 0, 0.85)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(138, 161, 189, 0.09), transparent 70%)",
      },
      backgroundSize: {
        grid: "64px 64px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};
