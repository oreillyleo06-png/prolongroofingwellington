import { createFileRoute } from "@tanstack/react-router";
import Services from "@/components/site/Services";
import CTABanner from "@/components/site/CTABanner";
import { useSeo } from "@/lib/use-seo";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  useSeo({
    title: "Roofing Services Wellington | Prolong Roofing",
    description:
      "New roofs, re-roofing, repairs, spouting & guttering, cladding and flat roof specialists in Wellington. RANZ registered.",
    ogTitle: "Roofing Services Wellington — Prolong Roofing",
    ogDescription: "Full-service Wellington roofers. New roofs, re-roofs, repairs, guttering, cladding and flat roofs.",
  });
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Roofing Services for Wellington"
        sub="From new builds to emergency repairs — full-service roofing backed by our No Leaks pledge."
      />
      <Services />
      <CTABanner />
    </>
  );
}

export function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section
      className="bg-white border-b border-black section-pad"
      style={{ paddingTop: "clamp(3rem,7vw,6rem)", paddingBottom: "clamp(3rem,7vw,6rem)" }}
    >
      <div className="container-x max-w-4xl">
        <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">{eyebrow}</p>
        <h1 className="h-display text-section">{title}</h1>
        {sub && <p className="mt-6 text-lg text-[#444] max-w-2xl">{sub}</p>}
      </div>
    </section>
  );
}
