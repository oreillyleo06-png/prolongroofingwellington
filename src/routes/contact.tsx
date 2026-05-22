import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/components/site/Contact";
import { PageHeader } from "./services";
import { useSeo } from "@/lib/use-seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  useSeo({
    title: "Contact Prolong Roofing Wellington | (04) 803 3359",
    description:
      "Get a free, no-obligation roofing quote from Wellington's trusted specialists. Call (04) 803 3359 or send an enquiry.",
    ogTitle: "Contact Prolong Roofing — Wellington",
    ogDescription: "Free, no-obligation roofing quotes. Call (04) 803 3359.",
  });
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Free Quotes — No Obligation"
        sub="Tell us about your roof. We'll come out, take a look, and give you an honest written quote."
      />
      <Contact />
    </>
  );
}
