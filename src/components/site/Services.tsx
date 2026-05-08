import { Home, Layers, Wrench, CloudRain, LayoutPanelLeft, SquareStack } from "lucide-react";

const services = [
  { icon: Home, title: "New Roofs", body: "Building a new home? We'll help you choose the right materials, colours, and style to protect your investment and suit Wellington's demanding climate. Transparent pricing from day one." },
  { icon: Layers, title: "Re-Roofing", body: "We install your new roof directly over your existing one — no need to move out. All rubbish removed, site left spotless. No hidden costs, ever." },
  { icon: Wrench, title: "Roof Repairs", body: "Leaks, storm damage, or missing iron? We diagnose and fix fast. Temporary emergency patches to full permanent repairs — we've got you covered." },
  { icon: CloudRain, title: "Spouting & Guttering", body: "Blocked gutters cause serious structural damage. We clean, repair, and replace spouting systems to keep your home protected year-round." },
  { icon: LayoutPanelLeft, title: "Cladding", body: "External cladding that performs and looks great. We work with property developers and homeowners alike to deliver durable, attractive results." },
  { icon: SquareStack, title: "Flat Roof Specialists", body: "Flat roofs need watertight, specialist attention. We work with built-up, modified bitumen, and rubber membrane systems tailored to your building." },
];

export default function Services() {
  return (
    <section id="services" className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">01 — Services</p>
          <h2 className="h-display text-section">What We Do</h2>
          <p className="mt-5 text-[#444] max-w-2xl">From new builds to emergency repairs, we cover the full spectrum of roofing for Wellington homes and commercial buildings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-black">
          {services.map(({ icon: Icon, title, body }, i) => (
            <article
              key={title}
              className={`p-8 md:p-10 bg-white hover:bg-[#fafafa] transition border-black
                ${i % 3 !== 2 ? "lg:border-r" : ""}
                ${i % 2 === 0 ? "md:border-r lg:border-r" : ""}
                ${i < services.length - 1 ? "border-b" : ""}
                ${i >= services.length - 3 ? "lg:border-b-0" : ""}
                ${i >= services.length - 2 ? "md:border-b-0" : ""}
              `}
            >
              <Icon size={36} strokeWidth={1.5} className="text-black mb-6" />
              <h3 className="text-xl font-bold mb-3">{title}</h3>
              <p className="text-[#444] text-[15px] leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
