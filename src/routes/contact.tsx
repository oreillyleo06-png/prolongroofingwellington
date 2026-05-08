import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/components/site/Contact";
import { PageHeader } from "./services";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Prolong Roofing Wellington | (04) 803 3359" },
      { name: "description", content: "Get a free, no-obligation roofing quote from Wellington's trusted specialists. Call (04) 803 3359 or send an enquiry." },
      { property: "og:title", content: "Contact Prolong Roofing — Wellington" },
      { property: "og:description", content: "Free, no-obligation roofing quotes. Call (04) 803 3359." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Contact" title="Free Quotes — No Obligation" sub="Tell us about your roof. We'll come out, take a look, and give you an honest written quote." />
      <Contact />
    </>
  ),
});
