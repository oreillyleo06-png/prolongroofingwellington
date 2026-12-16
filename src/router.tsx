import { createRouter as createTanStackRouter, createBrowserHistory, createMemoryHistory } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function createRouter(url?: string) {
  return createTanStackRouter({
    routeTree,
    history: url ? createMemoryHistory({ initialEntries: [url] }) : createBrowserHistory(),
    scrollRestoration: true,
    defaultPreload: "intent",
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
