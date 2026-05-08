import { createFileRoute } from "@tanstack/react-router";
import FAQ from "@/components/site/FAQ";
import CTABanner from "@/components/site/CTABanner";
import { PageHeader } from "./services";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Roofing FAQs Wellington | Prolong Roofing" },
      { name: "description", content: "Steel roofing, costs, gutter cleaning, flat roofs, leaks and re-roofing — answers from Wellington's trusted roofing specialists." },
      { property: "og:title", content: "Roofing FAQs — Prolong Roofing Wellington" },
      { property: "og:description", content: "Answers to common roofing questions for Wellington homeowners." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="FAQ" title="Common Roofing Questions" sub="Honest answers from Wellington roofers — covering steel roofs, flat roofs, leaks, costs and more." />
      <FAQ />
      <CTABanner />
    </>
  ),
});
