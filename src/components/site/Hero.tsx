import { Link } from "@tanstack/react-router";
import { ChevronDown, Phone, MapPin, Award, Check } from "lucide-react";
import heroImage from "@/assets/hero-roof.jpg";

export default function Hero() {
  return (
    <section className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Newly installed corrugated metal roof on a Wellington home at sunset by Prolong Roofing"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30" />

      <div className="relative z-10 h-full container-x flex flex-col justify-end pb-20 md:pb-28">
        <div className="max-w-4xl fade-up">
          <p className="text-white/80 text-xs md:text-sm tracking-[0.3em] uppercase mb-5">Wellington · Est. on Trust</p>
          <h1 className="h-display text-hero text-white">
            Wellington's Roofing Specialists
          </h1>
          <p className="mt-6 text-white/85 text-lg md:text-xl max-w-2xl">
            <strong className="text-white">Our Pledge — No Leaks.</strong> Trusted workmanship, honest pricing, and zero hidden costs.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="btn btn-light">Get a Free Quote</Link>
            <a href="tel:+6448033359" className="btn btn-outline-light">
              <Phone size={16} /> Call (04) 803 3359
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-white/85 text-sm">
            <span className="flex items-center gap-2"><Award size={16} /> RANZ Registered Member</span>
            <span className="flex items-center gap-2"><Check size={16} /> Quality Guaranteed</span>
            <span className="flex items-center gap-2"><MapPin size={16} /> Wellington Based</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white scroll-bounce">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}
