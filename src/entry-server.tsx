// Used only at build time to turn each page into real HTML (see scripts/prerender.mjs).
import { renderToString } from "react-dom/server";
import { RouterProvider } from "@tanstack/react-router";
import { createRouter } from "./router";

export { pages, headHtml } from "./content/seo";
export { SITE } from "./content/site";

export async function render(url: string): Promise<string> {
  const router = createRouter(url);
  await router.load();
  return renderToString(<RouterProvider router={router} />);
}
