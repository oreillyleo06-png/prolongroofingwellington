import { createFileRoute } from "@tanstack/react-router";
import FAQ from "@/components/site/FAQ";
import CTABanner from "@/components/site/CTABanner";
import { PageHeader } from "./services";
import { useSeo } from "@/lib/use-seo";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
});

function FaqPage() {
  useSeo({
    title: "Roofing FAQs Wellington | Prolong Roofing",
    description:
      "Steel roofing, costs, gutter cleaning, flat roofs, leaks and re-roofing — answers from Wellington's trusted roofing specialists.",
    ogTitle: "Roofing FAQs — Prolong Roofing Wellington",
    ogDescription: "Answers to common roofing questions for Wellington homeowners.",
  });
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Common Roofing Questions"
        sub="Honest answers from Wellington roofers — covering steel roofs, flat roofs, leaks, costs and more."
      />
      <FAQ />
      <CTABanner />
    </>
  );
}
