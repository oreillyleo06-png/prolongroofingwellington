import { Link, Outlet, createRootRoute, useRouterState } from "@tanstack/react-router";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import MobileBar from "@/components/site/MobileBar";
import { usePageMeta, useReveal } from "@/lib/page-effects";
import { SITE, telHref } from "@/content/site";

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  usePageMeta(pathname);
  useReveal(pathname);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:text-ink focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

function NotFound() {
  return (
    <section className="band bg-paper">
      <div className="wrap max-w-2xl">
        <h1 className="t-hero">This page doesn't exist.</h1>
        <p className="t-lead mt-6 text-muted">
          The link may be old or mistyped. Head back to the home page, or call Darryl on{" "}
          <a href={telHref} className="link-arrow text-body">
            {SITE.phoneDisplay}
          </a>
          .
        </p>
        <Link to="/" className="btn btn-ink mt-8">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
