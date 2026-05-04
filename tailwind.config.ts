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
        dark: {
          100: "#1a1d21",
          200: "#1e2126",
          300: "#131619",
          400: "#1a1d21",
          500: "#363a3d",
          600: "#76828d",
          700: "#abb8c4",
        },
      },
    },
  },
  plugins: [],
};

export default config;
