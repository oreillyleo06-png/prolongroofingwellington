import { Star } from "lucide-react";

const items = [
  { q: "Prolong sorted our leaking roof fast with no fuss. Clear pricing and professional team — highly recommend.", who: "M. Thompson, Karori" },
  { q: "Re-roofed our villa near the Basin Reserve. Minimal disruption, site was spotless after. Great communication throughout.", who: "S. & J. Patel, Mt Cook" },
  { q: "They installed our new roof on a very tight budget and exceeded expectations. RANZ registered so we felt confident.", who: "K. Huata, Newtown" },
];

export default function Testimonials() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">05 — Trust</p>
          <h2 className="h-display text-section">Built on Reputation</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t) => (
            <article key={t.who} className="border border-black p-8 bg-white flex flex-col">
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-black text-black" />
                ))}
              </div>
              <p className="italic text-[#444] leading-relaxed flex-1">"{t.q}"</p>
              <footer className="mt-6 text-sm font-semibold tracking-wide">— {t.who}</footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
