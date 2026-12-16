import { Link } from "@tanstack/react-router";
import { services } from "@/content/services";
import GutterDiagram from "./GutterDiagram";

export function ServicesList() {
  return (
    <section className="band bg-paper" data-reveal>
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
        <div className="lg:sticky lg:top-28 self-start">
          <h2 className="t-h2">Roofing work, start to finish.</h2>
          <p className="mt-5 text-muted measure">
            From a single leak to a whole new roof, Darryl's crew handles the job properly and explains every cost before
            starting.
          </p>
          <Link to="/services" className="link-arrow inline-block mt-6">
            See all services
          </Link>
        </div>
        <ul className="border-t border-line">
          {services.map((s) => (
            <li key={s.id} className="border-b border-line">
              <Link
                to={s.href ?? "/services"}
                hash={s.href ? undefined : s.id}
                className="group grid sm:grid-cols-[13rem_1fr] gap-1 sm:gap-8 py-6"
              >
                <h3 className="t-h3 font-semibold group-hover:underline underline-offset-4 decoration-[1.5px]">
                  {s.title}
                </h3>
                <p className="text-muted">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const gutterReasons = [
  {
    title: "Water ends up inside",
    body: "When a gutter is full, rain backs up under the roof edge and into the ceiling space.",
  },
  {
    title: "Timber rots, steel rusts",
    body: "Wet leaves hold moisture against the fascia and spouting all year, so they wear out early.",
  },
  {
    title: "Walls and foundations get soaked",
    body: "Overflow pours down the cladding and pools at the base of the house instead of going down the downpipe.",
  },
];

export function GutterFeature() {
  return (
    <section className="band bg-ink-2 text-white" data-reveal>
      <div className="wrap grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <p className="text-mist font-medium">Now available: gutter cleaning</p>
          <h2 className="t-h2 mt-3">Clear gutters, all year round.</h2>
          <p className="mt-5 text-mist measure">
            Wellington's wind drops leaves and debris on roofs all year, and heavy rain finds any blockage fast. Book a
            one-off clean, or a monthly or quarterly plan so you don't have to think about it.
          </p>
          <dl className="mt-8 space-y-5">
            {gutterReasons.map((r) => (
              <div key={r.title} className="border-l-2 border-mist/60 pl-4">
                <dt className="font-semibold text-lg">{r.title}</dt>
                <dd className="text-mist mt-1">{r.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link to="/gutter-cleaning" className="btn btn-white">
              About gutter cleaning
            </Link>
            <Link to="/contact" search={{ job: "gutter" } as never} className="btn btn-ghost-light">
              Get a gutter cleaning quote
            </Link>
          </div>
        </div>
        <GutterDiagram tone="dark" />
      </div>
    </section>
  );
}
