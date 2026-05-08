import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="bg-black text-white section-pad">
      <div className="container-x text-center max-w-4xl">
        <h2 className="h-display text-white" style={{ fontSize: "clamp(2.25rem, 6vw, 4.5rem)" }}>
          Ready to Stop the Leaks?
        </h2>
        <p className="mt-6 text-white/80 text-lg max-w-2xl mx-auto">
          Get a free, no-obligation quote from Wellington's trusted roofing specialists.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/contact" className="btn btn-light">Request a Free Quote</Link>
          <a href="tel:+6448033359" className="btn btn-outline-light">
            <Phone size={16} /> Call (04) 803 3359
          </a>
        </div>
      </div>
    </section>
  );
}
