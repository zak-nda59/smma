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
        background: "#F4F4F1",
        foreground: "#0B0B0F",
        muted: "#5C5C66",
        accent: {
          DEFAULT: "#3B5BDB",
          light: "#4C6EF5",
          dark: "#2B3FAA",
        },
        ink: "#0B0B0F",
        border: "#E4E4DE",
        card: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 20px rgba(11, 11, 15, 0.05)",
        card: "0 8px 40px rgba(11, 11, 15, 0.07)",
        float: "0 16px 50px rgba(11, 11, 15, 0.12)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "float-slow": "float 8s ease-in-out 1s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
