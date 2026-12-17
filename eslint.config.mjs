import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Startseite: fertiges HTML/JS mit Bibliotheken (Three.js, GSAP, Lenis) – kein Code dieses Projekts
    "public/clavo-website-static/startseite/**",
    // Lokale Arbeitskopien von Claude Code (nicht Teil der Website)
    ".claude/**",
  ]),
]);

export default eslintConfig;
