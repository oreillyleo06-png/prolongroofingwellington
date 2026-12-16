import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import { ServicesList, GutterFeature } from "@/components/site/HomeSections";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Process from "@/components/site/Process";
import Testimonials from "@/components/site/Testimonials";
import FAQ from "@/components/site/FAQ";
import CTABanner from "@/components/site/CTABanner";
import { gutterFaqs, roofFaqs } from "@/content/faqs";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ServicesList />
      <GutterFeature />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <FAQ
        title="Common questions."
        items={[roofFaqs[0], gutterFaqs[0], roofFaqs[1], roofFaqs[2]]}
        intro="Straight answers to what Wellington homeowners ask most."
        showAllLink
      />
      <CTABanner />
    </>
  );
}
