/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0A0D12",
        surface: "#131720",
        "surface-elevated": "#1B2230",
        lime: {
          DEFAULT: "#10B981",
          hover: "#34D399",
          muted: "rgba(16, 185, 129, 0.14)",
        },
        ink: {
          primary: "#FFFFFF",
          secondary: "#A5AAA2",
          muted: "#6F746C",
        },
        border: {
          DEFAULT: "#273142",
          strong: "#3A475B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 32px -12px rgba(0, 0, 0, 0.55)",
        panel: "0 20px 50px -16px rgba(0, 0, 0, 0.7)",
      },
    },
  },
  plugins: [],
};
