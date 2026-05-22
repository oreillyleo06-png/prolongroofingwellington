import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Process from "@/components/site/Process";
import FAQ from "@/components/site/FAQ";
import Testimonials from "@/components/site/Testimonials";
import CTABanner from "@/components/site/CTABanner";
import Contact from "@/components/site/Contact";
import { useSeo } from "@/lib/use-seo";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useSeo({
    title: "Prolong Roofing Wellington | No Leaks Guarantee | Roofers Near Basin Reserve",
    description:
      "Wellington's trusted roofing specialists. New roofs, re-roofing, repairs, guttering & cladding. RANZ registered. Our pledge: No Leaks. Call (04) 803 3359.",
  });
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Contact />
    </>
  );
}
