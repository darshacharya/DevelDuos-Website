import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Set base path for GitHub Pages deployment
  // This will be '/DevelDuos-Website/' when deployed
  base: process.env.NODE_ENV === 'production' ? '/DevelDuos-Website/' : '/',
});
