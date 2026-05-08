const steps = [
  { n: "01", title: "Contact Us", body: "Call or fill in our quote form. Tell us about your roof." },
  { n: "02", title: "Free Assessment", body: "We visit, assess the job, and explain your options clearly." },
  { n: "03", title: "Honest Quote", body: "Receive a full written quote. No hidden costs, ever." },
  { n: "04", title: "Quality Install", body: "Our qualified crew gets to work. Site cleaned on completion." },
  { n: "05", title: "Peace of Mind", body: "Your roof is built to last decades. Our pledge: No Leaks." },
];

export default function Process() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">03 — Process</p>
          <h2 className="h-display text-section">How It Works</h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-6">
          <div className="hidden md:block absolute top-5 left-[10%] right-[10%] h-px bg-black" aria-hidden />
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="w-10 h-10 bg-black text-white text-sm font-bold flex items-center justify-center mb-5 relative z-10">
                {s.n}
              </div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-[#444] text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
