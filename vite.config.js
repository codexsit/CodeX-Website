import { defineConfig } from "vite";

export default defineConfig({
  // Set the base path for GitHub Pages deployment
  // This will be the repository name for GitHub Pages
  base: "/CodeX-Website/",

  build: {
    // Output directory for built files
    outDir: "dist",

    // Generate sourcemaps for debugging
    sourcemap: false,

    // Clean the output directory before building
    emptyOutDir: true,
  },
});
