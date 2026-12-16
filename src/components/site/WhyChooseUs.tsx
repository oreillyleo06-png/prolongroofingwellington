import cedar1000 from "@/assets/roof-cedar-1000.webp";
import cedar600 from "@/assets/roof-cedar-600.webp";

const points = [
  {
    title: "The no-leaks pledge",
    body: "It's the promise behind every job. We don't leave until the roof is right.",
  },
  {
    title: "Costs explained up front",
    body: "You get a written quote before work starts. If we find something unexpected, we talk to you first.",
  },
  {
    title: "Built for Wellington conditions",
    body: "Wind, horizontal rain and salt air. We know how roofs here fail, and we build them so they don't.",
  },
  {
    title: "RANZ registered",
    body: "Qualified roofers and registered members of the Roofing Association of New Zealand.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="band bg-stone" data-reveal>
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">
        <div className="order-2 lg:order-1">
          <img
            src={cedar1000}
            srcSet={`${cedar600} 600w, ${cedar1000} 1000w`}
            sizes="(min-width: 1024px) 40vw, 100vw"
            alt="Pale grey corrugated steel roof on a cedar-clad Wellington garage, installed by Prolong Roofing"
            width={1000}
            height={1333}
            loading="lazy"
            className="w-full aspect-[4/5] object-cover rounded-[6px]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="t-h2">Why Wellington homeowners call Prolong.</h2>
          <p className="mt-5 text-muted measure">
            A small, qualified crew that talks at your level, walks you through the job, and stands behind the work.
          </p>
          <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {points.map((p) => (
              <div key={p.title}>
                <dt className="t-h3 font-semibold">{p.title}</dt>
                <dd className="mt-2 text-muted">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
