import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Vite + React. `npm run build` makes the client bundle, then a server bundle that
// scripts/prerender.mjs uses to write every page as real HTML into dist/ for Netlify.
export default defineConfig({
  plugins: [
    TanStackRouterVite({
      routesDirectory: "src/routes",
      generatedRouteTree: "src/routeTree.gen.ts",
      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  define: { __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())) },
  server: { host: "::", port: 8080, strictPort: false },
});
