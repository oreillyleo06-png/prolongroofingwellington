import { createFileRoute } from "@tanstack/react-router";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Process from "@/components/site/Process";
import Testimonials from "@/components/site/Testimonials";
import CTABanner from "@/components/site/CTABanner";
import { PageHeader } from "./services";
import { useSeo } from "@/lib/use-seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  useSeo({
    title: "About Prolong Roofing | Wellington Roofers Near Basin Reserve",
    description:
      "Wellington-based, RANZ-registered roofing specialists. Honest pricing, qualified crew, and our No Leaks pledge on every job.",
    ogTitle: "About Prolong Roofing — Wellington Specialists",
    ogDescription: "Meet the Wellington roofers behind the No Leaks pledge.",
  });
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Roofing Done Right, In Wellington"
        sub="We're a small, qualified crew based near the Basin Reserve. We roof for real Wellington conditions — wind, rain, and salt — and we don't cut corners."
      />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTABanner />
    </>
  );
}
