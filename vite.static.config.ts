import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import legacy from "@vitejs/plugin-legacy";
import path from "path";

// Build for a plain static web server (multi-file, relative paths, works in older browsers).
// Run with `npm run build:static`; scripts/build-static.mjs adds one .html file per page.
// The GitHub Pages build (vite.config.ts) stays a single inlined index.html.

const vendorGroups: [RegExp, string][] = [
  [/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/, "vendor-react"],
  [/[\\/]node_modules[\\/](react-router|react-router-dom|@remix-run)[\\/]/, "vendor-router"],
  [/[\\/]node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/, "vendor-animation"],
  [/[\\/]node_modules[\\/]lucide-react[\\/]/, "vendor-icons"],
  [/[\\/]node_modules[\\/]@radix-ui[\\/]/, "vendor-radix"],
  [/[\\/]node_modules[\\/]@tanstack[\\/]/, "vendor-tanstack"],
  [/[\\/]node_modules[\\/](three|@react-three|three-stdlib)[\\/]/, "vendor-three"],
];

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    legacy({ targets: ["defaults", "not IE 11"] }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist-static",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            for (const [test, name] of vendorGroups) if (test.test(id)) return name;
            // Anything else is left for Rollup to place next to its importer:
            // forcing it into one shared chunk creates import cycles between
            // chunks, which the SystemJS (legacy) loader cannot execute.
            return undefined;
          }
          const page = id.match(/[\\/]src[\\/]pages[\\/](\w+)\.tsx$/);
          if (page) return `page-${page[1].toLowerCase()}`;
          const component = id.match(/[\\/]src[\\/]components[\\/](\w+)\.tsx$/);
          if (component) return `component-${component[1].toLowerCase()}`;
          return undefined;
        },
      },
    },
  },
});
