import { useEffect } from "react";

/** Sets <title> and key meta tags client-side. Replacement for TanStack Start's head() in SPA mode. */
export function useSeo(opts: { title: string; description: string; ogTitle?: string; ogDescription?: string }) {
  useEffect(() => {
    document.title = opts.title;
    setMeta("name", "description", opts.description);
    setMeta("property", "og:title", opts.ogTitle ?? opts.title);
    setMeta("property", "og:description", opts.ogDescription ?? opts.description);
    setMeta("name", "twitter:title", opts.ogTitle ?? opts.title);
    setMeta("name", "twitter:description", opts.ogDescription ?? opts.description);
  }, [opts.title, opts.description, opts.ogTitle, opts.ogDescription]);
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}
