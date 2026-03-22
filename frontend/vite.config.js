import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ─── ADD YOUR ANTHROPIC API KEY HERE ─────────────────────────────────────────
const ANTHROPIC_API_KEY = "sk-ant-YOUR_KEY_HERE";
// ─────────────────────────────────────────────────────────────────────────────

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/anthropic": {
        target: "https://api.anthropic.com",
        changeOrigin: true,
        secure: true,
        rewrite: (p) => p.replace(/^\/anthropic/, ""),
        configure: (proxy) => {
          proxy.on("proxyReq", (proxyReq) => {
            proxyReq.setHeader("x-api-key", ANTHROPIC_API_KEY);
            proxyReq.setHeader("anthropic-version", "2023-06-01");
            proxyReq.setHeader("anthropic-dangerous-direct-browser-access", "true");
          });
          proxy.on("error", (err) => {
            if (!err.message.includes("ECONNREFUSED")) console.error("[proxy]", err.message);
          });
        },
      },
      "/execute": {
        target: "http://localhost:3001",
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/execute/, ""),
        configure: (proxy) => {
          proxy.on("error", (err) => {
            if (!err.message.includes("ECONNREFUSED")) console.error("[executor]", err.message);
          });
        },
      },
    },
  },
});
