import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Process from "@/components/site/Process";
import Testimonials from "@/components/site/Testimonials";
import CTABanner from "@/components/site/CTABanner";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        title="Roofing done right, in Wellington."
        sub="We're a small, qualified crew serving the whole of Wellington. We roof for real Wellington conditions (wind, rain and salt air) and we don't cut corners."
      />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTABanner />
    </>
  );
}
