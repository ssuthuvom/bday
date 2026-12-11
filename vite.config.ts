import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the built site also works from a sub-path or a static host folder.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
