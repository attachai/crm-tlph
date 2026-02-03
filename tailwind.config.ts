import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#e6f7fc",
          100: "#cceff9",
          200: "#99dff3",
          300: "#66cfed",
          400: "#33bfe7",
          500: "#00a7e1", // main brand color
          600: "#0086b4",
          700: "#006487",
          800: "#00435a",
          900: "#00212d",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
