import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

//CORS Configuration
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
      "/health": "http://localhost:3001",
    },
  },
});
