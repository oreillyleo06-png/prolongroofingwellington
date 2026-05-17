import cedarImage from "@/assets/roof-cedar.jpg";

const stats = [
  { title: '"No Leaks" Pledge', body: "Every job backed by our core promise. We don't leave until it's done right." },
  { title: "Transparent Pricing", body: "All costs explained before work begins. Zero surprises." },
  { title: "Wellington Experts", body: "We understand the region's microclimates and extreme weather. We roof for real Wellington conditions." },
  { title: "RANZ Registered", body: "Fully qualified roofers, registered members of the Roof Association of New Zealand." },
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-black text-white">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-white/60 mb-4">02 — Why Us</p>
          <h2 className="h-display text-section text-white">Why Wellington Trusts Prolong Roofing</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15">
          {stats.map((s) => (
            <div key={s.title} className="bg-black p-8 md:p-10">
              <div className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">{s.title}</div>
              <p className="text-white/75 text-[15px] leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={cedarImage}
              alt="Crisp white metal roof over cedar-clad Wellington garage by Prolong Roofing"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
              loading="lazy"
            />
          </div>
          <blockquote>
            <p style={{ fontFamily: 'var(--font-serif)' }} className="text-2xl md:text-4xl italic leading-snug text-white">
              "Our roofers and roofing advisors are friendly, approachable and professional. We talk at your level and walk you through the job."
            </p>
            <footer className="mt-6 text-white/60 text-sm tracking-widest uppercase">— Prolong Roofing</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
