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
        golf: {
          50: "#f4faf5",
          100: "#e8f5ea",
          200: "#cbe7d0",
          300: "#a8d3b1",
          400: "#6fae80",
          500: "#2f7f49",
          600: "#25673b",
          700: "#1d4e2e",
          800: "#173d24",
          900: "#112e1b"
        },
        slateWarm: {
          50: "#f8f8f6",
          100: "#f0efe9",
          200: "#e2dfd4",
          500: "#666152",
          700: "#3f3c33",
          900: "#1f1e19"
        },
        sand: "#f9f6ef"
      },
      boxShadow: {
        card: "0 20px 45px -25px rgba(25, 35, 30, 0.35)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 20% 15%, rgba(141, 202, 157, 0.22), transparent 45%), radial-gradient(circle at 80% 0%, rgba(223, 205, 169, 0.22), transparent 35%)",
      },
    },
  },
  plugins: [],
};

export default config;
