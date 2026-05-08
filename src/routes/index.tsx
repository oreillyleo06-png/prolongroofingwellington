import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Process from "@/components/site/Process";
import FAQ from "@/components/site/FAQ";
import Testimonials from "@/components/site/Testimonials";
import CTABanner from "@/components/site/CTABanner";
import Contact from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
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
