import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#29221e",
        cream: "#fffaf1",
        paprika: "#c64b2d",
        saffron: "#e99338",
        sage: "#5d7261"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(71, 42, 24, .12)",
        lift: "0 22px 50px rgba(71, 42, 24, .18)"
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
