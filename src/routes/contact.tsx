import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import QuoteForm from "@/components/site/QuoteForm";
import { SITE, telHref } from "@/content/site";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        title="Get a free quote."
        sub="Tell Darryl what's going on with your roof or gutters. He'll come out, take a look, and give you an honest written quote."
      />
      <section className="band bg-paper">
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
          <div>
            <h2 className="t-h2">Talk to Darryl.</h2>
            <p className="mt-5 text-muted measure">
              Prefer to talk it through? Call and you'll get a straight answer about what your roof needs.
            </p>
            <a href={telHref} className="btn btn-ink mt-7">
              <Phone size={18} aria-hidden /> {SITE.phoneDisplay}
            </a>
            <dl className="mt-12 space-y-6">
              <div>
                <dt className="font-semibold">Where we're based</dt>
                <dd className="text-muted mt-1">Near the Basin Reserve, Mount Cook. Working across Wellington.</dd>
              </div>
              <div>
                <dt className="font-semibold">Postal address</dt>
                <dd className="text-muted mt-1">
                  {SITE.postal.street}
                  <br />
                  {SITE.postal.locality} {SITE.postal.postcode}
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Reply time</dt>
                <dd className="text-muted mt-1">Usually within one working day.</dd>
              </div>
            </dl>
          </div>
          <QuoteForm idPrefix="contact" heading="Send a quote request" tone="plain" />
        </div>
      </section>
    </>
  );
}
