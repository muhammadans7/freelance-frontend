import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: process.env.USE_LOCAL_API === "true"
      ? {
          "/api": {
            target: "http://localhost:8001", 
            changeOrigin: true,
            secure: false,
          },
        }
      : {}, 
  },
});
