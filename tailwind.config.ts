// Tailwind CSS v4 Configuration
// Note: In Tailwind v4, most configuration is done via CSS @theme blocks in globals.css
// This file is kept minimal for content paths only

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
};

export default config;
