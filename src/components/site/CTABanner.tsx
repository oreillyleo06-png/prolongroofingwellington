import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import aerial1600 from "@/assets/roof-aerial-1600.webp";
import aerial800 from "@/assets/roof-aerial-800.webp";
import { SITE, telHref } from "@/content/site";

export default function CTABanner({
  title = "Got a leak, or a roof that's had its day?",
  body = "Call Darryl for a straight answer, or send a quote request and he'll come back to you.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative bg-ink text-white overflow-hidden" data-reveal>
      <img
        src={aerial1600}
        srcSet={`${aerial800} 800w, ${aerial1600} 1600w`}
        sizes="100vw"
        alt="Aerial view of a dark long-run steel roof installed by Prolong Roofing"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="relative wrap band">
        <h2 className="t-h2 max-w-3xl">{title}</h2>
        <p className="t-lead mt-5 text-white/85 max-w-2xl">{body}</p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3">
          <a href={telHref} className="btn btn-white">
            <Phone size={18} aria-hidden /> Call Darryl {SITE.phoneDisplay}
          </a>
          <Link to="/contact" className="btn btn-ghost-light">
            Send a quote request
          </Link>
        </div>
      </div>
    </section>
  );
}
