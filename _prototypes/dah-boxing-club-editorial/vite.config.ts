import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "spa-clubs-fallback",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          // Serve index.html for parent + club SPA paths; keep browser pathname.
          const path = req.url?.split("?")[0] ?? "";
          if (path === "/clubs" || path === "/clubs/" || /^\/clubs\/[^/]+\/?$/.test(path)) {
            const q = req.url?.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
            req.url = `/${q}`;
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "gsap/SplitText": resolve(__dirname, "src/lib/shims/SplitText.js"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5176,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 5176,
    strictPort: true,
  },
});
