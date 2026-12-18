const steps = [
  { title: "Get in touch", body: "Call Darryl or send a quote request. Tell us what's going on." },
  { title: "Free assessment", body: "We come out, look at the job, and explain your options in plain language." },
  { title: "Written quote", body: "You get a full written quote. No hidden costs." },
  { title: "The work", body: "Our qualified crew does the job and cleans up the site when we finish." },
  { title: "Peace of mind", body: "A roof built for Wellington weather, backed by our pledge: no leaks." },
];

export default function Process() {
  return (
    <section className="band bg-paper" data-reveal>
      <div className="wrap">
        <h2 className="t-h2 max-w-2xl">How a job works.</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="md:border-t-2 md:border-ink md:pt-5 border-l-2 border-ink pl-5 md:border-l-0 md:pl-0">
              <span className="block text-sm font-semibold text-muted">Step {i + 1}</span>
              <h3 className="t-h3 font-semibold mt-1">{s.title}</h3>
              <p className="mt-2 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
