import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import FAQ from "@/components/site/FAQ";
import CTABanner from "@/components/site/CTABanner";
import { gutterFaqs, roofFaqs } from "@/content/faqs";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHeader
        crumb="FAQ"
        title="Roofing and gutter questions."
        sub="Straight answers from Wellington roofers on leaks, costs, steel and flat roofs, and keeping your gutters clear."
      />
      <FAQ title="Roofs and repairs." items={roofFaqs} tone="paper" />
      <FAQ title="Gutters and spouting." items={gutterFaqs} tone="stone" />
      <CTABanner title="Didn't find your answer?" body="Call Darryl. He'd rather give you a straight answer on the phone than have you guess." />
    </>
  );
}
