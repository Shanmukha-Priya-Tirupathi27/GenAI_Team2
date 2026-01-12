// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],

  // ✅ REQUIRED for some Node-based libs
  define: {
    global: {},
  },
  server: {
    port: 2173,

    // ✅ FIX Network Error
    proxy: {
      // Node.js backend
      "/api": {
        target: "http://localhost:2000",
        changeOrigin: true,
        secure: false,
      },
      // Python RAG service
      "/rag": {
        target: "http://localhost:2001",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
