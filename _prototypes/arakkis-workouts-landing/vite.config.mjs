import { defineConfig } from "vite";
import { resolve } from "path";
import fs from "fs";

function copyToDist() {
  return {
    name: "copy-non-bundled-js-assets",
    apply: "build",
    closeBundle() {
      const distDir = resolve(__dirname, "dist");
      const distJsDir = resolve(distDir, "js");
      fs.mkdirSync(distJsDir, { recursive: true });
      fs.copyFileSync(
        resolve(__dirname, "public/js/wrappedgl.js"),
        resolve(distJsDir, "wrappedgl.js"),
      );
      fs.copyFileSync(
        resolve(__dirname, "public/js/simulator.js"),
        resolve(distJsDir, "simulator.js"),
      );
      fs.cpSync(resolve(__dirname, "public/js/shaders"), resolve(distJsDir, "shaders"), {
        recursive: true,
      });
    },
  };
}

export default defineConfig({
  plugins: [copyToDist()],
  resolve: {
    alias: {
      "gsap/SplitText": resolve(__dirname, "js/shims/SplitText.js"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
      },
    },
    copyPublicDir: true,
  },
});
