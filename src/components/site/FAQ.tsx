import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What are the benefits of steel roofing?", a: "Steel (iron) roofing is lightweight, design-flexible, energy-efficient, and almost maintenance-free once painted. Colour steel comes pre-painted. It's recyclable and can be installed over existing roofs. Note: sea spray shortens its lifespan, and it can be noisy in rain — which some people love." },
  { q: "How much does a new roof cost?", a: "Every roof is different. When you request a quote, we factor in: roof size, materials selected, location and site accessibility, and whether it's a new build or re-roof. Contact us for a free, no-obligation assessment." },
  { q: "How often should I clean my gutters?", a: "As often as needed — it varies by property. Homes with overhanging vegetation (ponga, cabbage trees) or in high-wind areas need more frequent checks. Blocked gutters can cause severe water damage, so inspect them each season." },
  { q: "Is a flat roof a problem?", a: "It can be if not properly installed. Flat roofs rely entirely on watertight materials since water doesn't drain naturally. We work with three main systems: Built-up (tar and gravel — cheapest but heavy), Modified Bitumen (applied with adhesive, light-coloured options available), and Rubber Membrane (durable and easy to repair, though costly). We'll recommend the right one for your building." },
  { q: "What should I do if my roof is leaking right now?", a: "First, place containers to catch drips and lay plastic sheeting on floors. Check that gutters and downpipes are clear. Clear roof debris if safe to do so. Apply asphalt plastic cement with a trowel as a temporary patch — avoid liquid products. Then call Prolong Roofing immediately for a permanent professional repair: (04) 803 3359." },
  { q: "Will I need to move out during a re-roof?", a: "No. We install your new roof over the existing one where possible, causing minimal disruption. Re-roofing can be undertaken any time of year." },
  { q: "Are there hidden costs?", a: "Never. All costs are explained upfront before work begins. If we uncover hidden issues (like poor insulation or concealed leaks), we'll consult you before doing anything extra — fixing them during a re-roof is always more cost-effective." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-pad" style={{ backgroundColor: "#F5F5F5" }}>
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">04 — FAQ</p>
          <h2 className="h-display text-section">Common Questions</h2>
        </div>

        <div className="max-w-3xl border-t border-black">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-black">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-5 md:py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base md:text-lg font-bold pr-4">{f.q}</h3>
                  <ChevronDown
                    size={22}
                    className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-[#333] leading-relaxed max-w-2xl">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
