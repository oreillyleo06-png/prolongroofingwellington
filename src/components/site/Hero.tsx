import { Phone, Check } from "lucide-react";
import hero1100 from "@/assets/hero-roof-1100.webp";
import hero640 from "@/assets/hero-roof-640.webp";
import QuoteForm from "./QuoteForm";
import { SITE, telHref } from "@/content/site";

const proof = ["RANZ registered member", "Free written quotes", "No hidden costs", "Gutter cleaning plans"];

export default function Hero() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      {/* Desktop photo, cut at a roof pitch */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[54%] pitch-left" aria-hidden>
        <img
          src={hero1100}
          srcSet={`${hero640} 640w, ${hero1100} 1100w`}
          sizes="54vw"
          alt=""
          className="h-full w-full object-cover object-[50%_38%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />
      </div>

      <div className="relative wrap grid lg:grid-cols-[1fr_minmax(0,27rem)] gap-10 lg:gap-16 items-center pt-12 pb-10 md:pt-16 lg:py-24 lg:min-h-[44rem]">
        <div className="max-w-[36rem]">
          <h1 className="t-hero">Roofs built for Wellington weather.</h1>
          <p className="t-lead mt-6 text-mist">
            Re-roofing, leak repairs, new roofs and gutter cleaning from RANZ-registered roofers serving the whole of
            Wellington.
          </p>
          <p className="mt-4 text-lg font-semibold">Our pledge on every job: no leaks.</p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={telHref} className="btn btn-white">
              <Phone size={18} aria-hidden /> Call Darryl {SITE.phoneDisplay}
            </a>
            <a href="#quote" className="btn btn-ghost-light lg:hidden">
              Get a free quote
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.98rem]">
            {proof.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <Check size={18} className="mt-[0.2rem] flex-none" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile photo */}
        <div className="lg:hidden -mx-5 md:-mx-8 h-64 sm:h-80 pitch-top" aria-hidden>
          <img
            src={hero1100}
            srcSet={`${hero640} 640w, ${hero1100} 1100w`}
            sizes="100vw"
            alt=""
            className="h-full w-full object-cover object-[50%_40%]"
            loading="lazy"
          />
        </div>

        <div id="quote" className="scroll-mt-24 -mt-24 lg:mt-0 relative">
          <QuoteForm
            idPrefix="hero"
            heading="Get a free quote"
            intro="Tell Darryl what's going on. He'll get back to you, usually within one working day."
          />
        </div>
      </div>
    </section>
  );
}
