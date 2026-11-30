import nextConfig from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextConfig,
  {
    ignores: [
      ".next/**",
      ".next-diagnose-*/**",
      ".next-playwright/**",
      "node_modules/**",
      "coverage/**",
      "playwright-report/**",
      "test-results/**",
      // Isolated design prototypes (vanilla WebGL/GSAP; not Next/React app code)
      "_prototypes/**",
    ],
  },
];

export default eslintConfig;
