import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  clearScreen: false,
  // the preview proxy puts the page on its own host name, so it has to be allowed through
  server: { port: 5275, host: true, allowedHosts: true },
  preview: { port: 4173, host: true, allowedHosts: true },
  build: {
    target: "esnext",
    assetsDir: "assets",
    rollupOptions: {
      input: { index: "index.html", ring: "ring.html" },
      output: {
        // readable, content-hashed names instead of rollup's random suffixes
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
});
