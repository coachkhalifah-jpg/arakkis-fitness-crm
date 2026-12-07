import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "gsap/SplitText": resolve(__dirname, "src/lib/shims/SplitText.js"),
    },
  },
  server: { host: "127.0.0.1", port: 5176 },
});
