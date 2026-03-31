import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3ABBF9",
        dark: "#383838",
        light: "#F9FAFB",
      },
    },
  },
};

export default config;