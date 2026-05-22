import { Outlet, createRootRoute, useRouter } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";

export interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComp,
});

function RootComponent() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <div className="container-x section-pad text-center">
      <h1 className="h-display text-section">404</h1>
      <p className="mt-4 text-[#555]">This page doesn't exist.</p>
      <a href="/" className="mt-8 inline-block btn btn-primary">Back to home</a>
    </div>
  );
}

function ErrorComp({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="container-x section-pad text-center">
      <h1 className="h-display text-section">Something went wrong</h1>
      <button
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className="mt-8 btn btn-primary"
      >
        Try again
      </button>
    </div>
  );
}
