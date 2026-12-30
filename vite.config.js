import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Tailwind CSS v4 must be registered as a Vite plugin.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
