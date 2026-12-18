import { createFileRoute } from "@tanstack/react-router";
import { Phone, Check } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import GutterDiagram from "@/components/site/GutterDiagram";
import FAQ from "@/components/site/FAQ";
import QuoteForm from "@/components/site/QuoteForm";
import { gutterFaqs } from "@/content/faqs";
import { gutterPhotos, gutterTestimonial } from "@/content/gutter";
import { SITE, telHref } from "@/content/site";

export const Route = createFileRoute("/gutter-cleaning")({
  component: GutterCleaningPage,
});

const reasons = [
  {
    title: "Leaks into the ceiling",
    body: "A full gutter can't drain, so rain backs up under the roof edge and finds its way into the ceiling space. Many 'roof leaks' start in the gutter.",
  },
  {
    title: "Rot and rust",
    body: "Wet leaves and silt hold moisture against the fascia boards and the spouting itself. Timber rots and steel rusts long before it should.",
  },
  {
    title: "Damp walls and foundations",
    body: "Overflow pours down the cladding and pools at the base of the house, instead of going down the downpipe and away.",
  },
  {
    title: "Wellington weather makes it worse",
    body: "Strong winds drop leaves, ponga fronds and debris on roofs all year round, and a heavy downpour finds a blockage fast.",
  },
];

const signs = [
  "Water spilling over the edge of the gutter when it rains",
  "Plants, moss or grass growing in the gutter",
  "Sagging sections or gutters pulling away from the house",
  "Streaks or stains running down your walls",
  "Downpipes that stay dry in heavy rain",
];

// TODO (Darryl): confirm this matches how he does a clean.
const included = [
  "Leaves, silt and debris cleared out of your gutters",
  "Downpipes checked to make sure water is running freely",
  "A look over your spouting and roof edge while we're up there",
  "A heads-up about any damage we spot, with a quote before any repair",
];

function GutterCleaningPage() {
  return (
    <>
      <PageHeader
        crumb="Gutter cleaning"
        title="Gutter cleaning in Wellington."
        sub="Clear gutters keep rain off your walls and out of your ceiling. Book a single clean, or a monthly or quarterly plan, with RANZ-registered roofers."
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a href="#gutter-quote" className="btn btn-white">
            Get a gutter cleaning quote
          </a>
          <a href={telHref} className="btn btn-ghost-light">
            <Phone size={18} aria-hidden /> Call Darryl {SITE.phoneDisplay}
          </a>
        </div>
      </PageHeader>

      <section className="band bg-paper" data-reveal>
        <div className="wrap grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="t-h2">Why gutter cleaning matters.</h2>
            <p className="mt-5 text-muted measure">
              Gutters do one job: catch the rain and send it down the downpipe, away from your home. When they're
              blocked, that water goes somewhere else.
            </p>
            <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8">
              {reasons.map((r) => (
                <div key={r.title}>
                  <dt className="t-h3 font-semibold">{r.title}</dt>
                  <dd className="mt-2 text-muted">{r.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="bg-stone rounded-[6px] p-4 md:p-8">
            <GutterDiagram tone="light" />
          </div>
        </div>
      </section>

      <section className="band bg-stone" data-reveal>
        <div className="wrap grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="t-h2">Signs your gutters need a clean.</h2>
            <ul className="mt-8 space-y-4">
              {signs.map((s) => (
                <li key={s} className="flex gap-3 text-lg">
                  <Check size={22} className="mt-1 flex-none" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="t-h2">What a clean includes.</h2>
            <ul className="mt-8 space-y-4">
              {included.map((s) => (
                <li key={s} className="flex gap-3 text-lg">
                  <Check size={22} className="mt-1 flex-none" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">
              As roofers, we know what early damage looks like, so a gutter clean doubles as a quick check of your roof
              edge.
            </p>
          </div>
        </div>
      </section>

      <section className="band bg-ink text-white" data-reveal>
        <div className="wrap">
          <h2 className="t-h2 max-w-2xl">One-off, or on a schedule.</h2>
          <p className="mt-5 text-mist measure">
            Every property is different, so every job is quoted. Quotes are free and there's no obligation.
          </p>
          <div className="mt-12 grid md:grid-cols-2 gap-px bg-ink-line rounded-[8px] overflow-hidden">
            <div className="bg-ink-2 p-7 md:p-10">
              <h3 className="t-h3 font-semibold">One-off clean</h3>
              <p className="mt-3 text-mist">
                For gutters that are already overflowing, before winter, before selling, or when a property changes
                hands.
              </p>
              <a href="#gutter-quote" className="btn btn-white mt-8">
                Quote for a one-off clean
              </a>
            </div>
            <div className="bg-ink-2 p-7 md:p-10">
              <h3 className="t-h3 font-semibold">Regular plan</h3>
              <p className="mt-3 text-mist">
                Monthly or quarterly cleans, so your gutters stay clear all year. Suits homes under trees, exposed
                sites, and rental properties.
              </p>
              <a href="#gutter-quote" className="btn btn-ghost-light mt-8">
                Quote for a regular plan
              </a>
            </div>
          </div>
        </div>
      </section>

      {gutterPhotos.length > 0 && (
        <section className="band bg-paper" data-reveal>
          <div className="wrap">
            <h2 className="t-h2">Recent gutter jobs.</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gutterPhotos.map((p) => (
                <figure key={p.src}>
                  <img src={p.src} alt={p.alt} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-[6px]" />
                  {p.caption && <figcaption className="mt-2 text-muted">{p.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {gutterTestimonial && (
        <section className="band bg-paper" data-reveal>
          <figure className="wrap max-w-4xl">
            <blockquote className="text-[clamp(1.5rem,3vw,2.2rem)] font-medium leading-snug tracking-tight">
              “{gutterTestimonial.quote}”
            </blockquote>
            <figcaption className="mt-6 text-muted">
              <span className="font-semibold text-body">{gutterTestimonial.name}</span>
              {gutterTestimonial.suburb ? `, ${gutterTestimonial.suburb}` : ""}
            </figcaption>
          </figure>
        </section>
      )}

      <FAQ title="Gutter cleaning questions." items={gutterFaqs} tone="stone" />

      <section id="gutter-quote" className="band bg-paper scroll-mt-20" data-reveal>
        <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
          <div>
            <h2 className="t-h2">Get a gutter cleaning quote.</h2>
            <p className="mt-5 text-muted measure">
              Tell Darryl where the property is and whether you're after a one-off clean or a regular plan. He'll get
              back to you, usually within one working day.
            </p>
            <a href={telHref} className="btn btn-ghost-dark mt-7">
              <Phone size={18} aria-hidden /> {SITE.phoneDisplay}
            </a>
          </div>
          <QuoteForm
            idPrefix="gutter"
            defaultJob="Gutter cleaning"
            heading=""
            tone="plain"
            placeholder="For example: two-storey house, gutters overflowing at the back. Interested in a quarterly plan."
          />
        </div>
      </section>
    </>
  );
}
