
# Goal

Make this project build to a plain static site (HTML + JS + CSS in `dist/`) that Netlify can host with zero server runtime, while keeping all current pages, components, styling, images, and SEO content intact.

# Why a conversion is needed

The project currently uses **TanStack Start** (SSR framework) running on **Cloudflare Workers**, configured via the Lovable-only package `@lovable.dev/vite-tanstack-config`. That package is not on the public npm registry, so `npm install` on Netlify will fail. TanStack Start also targets a server runtime, not a static host.

The cleanest fix is to replace the Start + Workers setup with a standard **Vite + React + TanStack Router** SPA. Same routing API (`createFileRoute`, `<Link>`, file-based routes) — just no SSR. All page components stay exactly as they are.

# What changes

### 1. `package.json`
- Remove: `@lovable.dev/vite-tanstack-config`, `@tanstack/react-start`, `@cloudflare/vite-plugin`, `wrangler`, `workerd`-related deps.
- Keep: `@tanstack/react-router`, `@tanstack/react-query`, React 19, Tailwind v4, all Radix/shadcn UI deps.
- Add: `@tanstack/router-plugin` (file-based routing for plain Vite), `@vitejs/plugin-react`, `@tailwindcss/vite`, `vite-tsconfig-paths`.
- Scripts: `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`.

### 2. `vite.config.ts` (rewritten, standard Vite)
```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    TanStackRouterVite({ routesDirectory: "src/routes", generatedRouteTree: "src/routeTree.gen.ts" }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});
```

### 3. SPA entry points
- New `index.html` at project root (loads `/src/main.tsx`, includes the meta tags + JSON-LD currently in `__root.tsx`'s `head()`).
- New `src/main.tsx` — creates the router and mounts `<RouterProvider>` into `#root`.
- Rewrite `src/routes/__root.tsx` to a plain layout (Navbar + `<Outlet/>` + Footer). Remove `HeadContent`, `Scripts`, `shellComponent`, `createRootRouteWithContext` SSR bits.
- Replace per-route `head()` SEO with a small `useSeo(title, description)` hook (sets `document.title` + meta tags) so each page keeps its unique title/description.

### 4. Files to delete
- `src/start.ts`, `src/server.ts`, `src/router.tsx` (replaced by `main.tsx`), `wrangler.jsonc`, `src/lib/error-page.ts`, `src/lib/error-capture.ts` (if SSR-only).

### 5. Files unchanged
All 10 site components, all routes' page bodies, `src/styles.css`, all assets, `tsconfig.json`, `components.json`, Tailwind config.

### 6. Netlify config
New `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
The redirect makes deep links (`/services`, `/contact`, etc.) work on refresh.

### 7. Trade-offs (worth flagging)
- **SEO**: JSON-LD and meta tags will be set client-side instead of in the SSR HTML. Google reads JS-rendered pages fine, but if you want crawler-visible HTML, we can later add `vite-plugin-prerender` to prerender each route to a static `.html` at build time. Easy to add as a follow-up.
- The site behaves identically to the user; only the build/host model changes.

# Deliverable

After you implement this plan, you'll be able to:
1. Push the repo to GitHub.
2. Connect it to Netlify (auto-detects `netlify.toml`).
3. Site builds and deploys with no Lovable-specific dependencies.

Want me to also set up prerendering (static HTML per route for best SEO) as part of this, or keep it as a pure SPA for now?
