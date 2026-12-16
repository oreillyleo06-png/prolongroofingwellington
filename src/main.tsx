import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { createRouter } from "./router";
import "./styles.css";

const router = createRouter();
const rootEl = document.getElementById("root")!;

// Load the current page's code first, so the pre-rendered HTML is taken over without a flash.
router.load().then(() => {
  const app = (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
  if (rootEl.firstElementChild) {
    // Tell the router the page was pre-rendered, so it renders the same structure as the HTML.
    (router as unknown as { ssr: { manifest: undefined } }).ssr = { manifest: undefined };
    hydrateRoot(rootEl, app);
  } else {
    createRoot(rootEl).render(app);
  }
});
