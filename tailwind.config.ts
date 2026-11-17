import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        river: {
          50:  "#EEF4FB",
          100: "#D6E6F5",
          200: "#ADCCE9",
          300: "#84B1DD",
          400: "#5B97D1",
          500: "#2E78C0",
          600: "#1E5FA0",
          700: "#154880",
          800: "#0D3362",
          900: "#071E44",
          DEFAULT: "#154880",
        },
        sand: {
          50:  "#FDF8F3",
          100: "#F8EDE0",
          200: "#F0D9BC",
          300: "#E5C291",
          400: "#D9A96A",
          500: "#C8954C",
          600: "#A87A39",
          700: "#8A6029",
          800: "#6B481A",
          900: "#4D310D",
          DEFAULT: "#C8954C",
        },
        cream: {
          50:  "#FFFFFF",
          100: "#FDFAF5",
          200: "#FBF6EC",
          300: "#F7EED9",
          400: "#F0E0BF",
          DEFAULT: "#FBF6EC",
        },
        ochre: {
          DEFAULT: "#E8A234",
          light: "#F5C870",
        },
        ink: {
          DEFAULT: "#1C1917",
          600: "#44403C",
          400: "#78716C",
          300: "#A8A29E",
          200: "#D6D3D1",
          100: "#F5F5F4",
        },
        success: "#16A34A",
        warning: "#D97706",
        danger:  "#DC2626",
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        "2xs": ["12px", { lineHeight: "16px" }],
        xs:   ["14px", { lineHeight: "20px" }],
        sm:   ["16px", { lineHeight: "24px" }],
        base: ["18px", { lineHeight: "28px" }],
        lg:   ["20px", { lineHeight: "30px" }],
        xl:   ["24px", { lineHeight: "32px" }],
        "2xl":["28px", { lineHeight: "36px" }],
        "3xl":["34px", { lineHeight: "42px" }],
        "4xl":["42px", { lineHeight: "50px" }],
        "5xl":["52px", { lineHeight: "60px" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      maxWidth: {
        "phone": "480px",
        "buyer": "720px",
      },
      borderRadius: {
        "xl": "12px",
        "2xl": "16px",
        "3xl": "24px",
      },
      boxShadow: {
        "card":  "0 2px 8px 0 rgba(28, 25, 23, 0.08), 0 0 0 1px rgba(28, 25, 23, 0.04)",
        "card-hover": "0 8px 24px 0 rgba(21, 72, 128, 0.12), 0 0 0 1px rgba(21, 72, 128, 0.08)",
        "modal": "0 24px 64px 0 rgba(28, 25, 23, 0.20)",
        "button": "0 2px 4px 0 rgba(21, 72, 128, 0.20)",
      },
      animation: {
        "fade-in":  "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.6" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;
