import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss(), svgr({ exportAsDefault: true })],
  resolve: {
    alias: {
      "@src": path.resolve("./src"),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});

