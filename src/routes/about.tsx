import { createFileRoute } from "@tanstack/react-router";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Process from "@/components/site/Process";
import Testimonials from "@/components/site/Testimonials";
import CTABanner from "@/components/site/CTABanner";
import { PageHeader } from "./services";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Prolong Roofing | Wellington Roofers Near Basin Reserve" },
      { name: "description", content: "Wellington-based, RANZ-registered roofing specialists. Honest pricing, qualified crew, and our No Leaks pledge on every job." },
      { property: "og:title", content: "About Prolong Roofing — Wellington Specialists" },
      { property: "og:description", content: "Meet the Wellington roofers behind the No Leaks pledge." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="About" title="Roofing Done Right, In Wellington" sub="We're a small, qualified crew based near the Basin Reserve. We roof for real Wellington conditions — wind, rain, and salt — and we don't cut corners." />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTABanner />
    </>
  ),
});
