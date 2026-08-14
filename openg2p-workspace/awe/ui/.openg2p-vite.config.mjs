import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    port: 8031,
    host: "0.0.0.0",
    proxy: {
      "/v1/awe": {
        target: "http://127.0.0.1:8030",
        changeOrigin: true,
      },
    },
  },
});
