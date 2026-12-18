import { gutterTestimonial, type Testimonial } from "@/content/gutter";

const roofing: Testimonial[] = [
  {
    quote: "Prolong sorted our leaking roof fast with no fuss. Clear pricing and a professional team. Highly recommend.",
    name: "M. Thompson",
    suburb: "Karori",
  },
  {
    quote: "Re-roofed our villa near the Basin Reserve. Minimal disruption, the site was spotless after, and great communication throughout.",
    name: "S. & J. Patel",
    suburb: "Mt Cook",
  },
  {
    quote: "They installed our new roof on a very tight budget and exceeded expectations. RANZ registered, so we felt confident.",
    name: "K. Huata",
    suburb: "Newtown",
  },
];

export default function Testimonials({ includeGutter = true }: { includeGutter?: boolean }) {
  const items = includeGutter && gutterTestimonial ? [gutterTestimonial, ...roofing] : roofing;
  return (
    <section className="band bg-paper" data-reveal>
      <div className="wrap">
        <h2 className="t-h2 max-w-2xl">What customers say.</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {items.slice(0, 3).map((t) => (
            <figure key={t.name} className="border-t-2 border-ink pt-6">
              <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5 text-muted">
                <span className="font-semibold text-body">{t.name}</span>
                {t.suburb ? `, ${t.suburb}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
