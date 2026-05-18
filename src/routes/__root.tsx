import { Outlet, createRootRouteWithContext, useRouter, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import appCss from "../styles.css?url";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: "Prolong Roofing",
  telephone: "+6448033359",
  priceRange: "$$",
  areaServed: "Wellington",
  description: "Wellington roofing specialists. New roofs, re-roofing, repairs, guttering and cladding. RANZ registered. No Leaks guarantee.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "PO Box 27573, Mount Cook",
    addressLocality: "Wellington",
    postalCode: "6021",
    addressCountry: "NZ",
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Prolong Roofing Wellington | No Leaks Guarantee | Roofers Near Basin Reserve" },
      { name: "description", content: "Wellington's trusted roofing specialists. New roofs, re-roofing, repairs, guttering & cladding. RANZ registered. Our pledge: No Leaks. Call (04) 803 3359." },
      { property: "og:title", content: "Prolong Roofing Wellington | No Leaks Guarantee | Roofers Near Basin Reserve" },
      { property: "og:description", content: "Wellington's trusted roofing specialists. New roofs, re-roofing, repairs, guttering & cladding. RANZ registered. Our pledge: No Leaks. Call (04) 803 3359." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_NZ" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Prolong Roofing Wellington | No Leaks Guarantee | Roofers Near Basin Reserve" },
      { name: "twitter:description", content: "Wellington's trusted roofing specialists. New roofs, re-roofing, repairs, guttering & cladding. RANZ registered. Our pledge: No Leaks. Call (04) 803 3359." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/SdiEfYEi61PGz6gqksijB73kuw83/social-images/social-1779076918335-prolong_logo.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/SdiEfYEi61PGz6gqksijB73kuw83/social-images/social-1779076918335-prolong_logo.webp" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(jsonLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComp,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NZ">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </QueryClientProvider>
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

function ErrorComp({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  console.error(error);
  return (
    <div className="container-x section-pad text-center">
      <h1 className="h-display text-section">Something went wrong</h1>
      <button onClick={() => { router.invalidate(); reset(); }} className="mt-8 btn btn-primary">Try again</button>
    </div>
  );
}
