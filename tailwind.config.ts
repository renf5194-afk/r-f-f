import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101114",
        mist: "#F7F7F4",
        moss: "#1B7F5C",
        cobalt: "#2563EB",
        amber: "#D97706"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(16, 17, 20, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
