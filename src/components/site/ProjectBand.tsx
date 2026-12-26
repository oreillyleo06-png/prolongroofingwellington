import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import loop from "@/assets/projects/porirua-aerial-loop.mp4";
import poster1280 from "@/assets/projects/porirua-aerial-poster-1280.webp";
import poster640 from "@/assets/projects/porirua-aerial-poster-640.webp";

/**
 * Full-width recent project band on the home page.
 * The silent aerial loop only loads in the browser, and only when the band is near the screen,
 * the visitor hasn't asked for reduced motion, and data saver is off. Otherwise the still photo shows.
 */
export default function ProjectBand() {
  const ref = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData || !("IntersectionObserver" in window) || !ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPlay(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative bg-ink text-white overflow-hidden" data-reveal aria-labelledby="project-band-title">
      <div className="absolute inset-0" aria-hidden>
        <img
          src={poster1280}
          srcSet={`${poster640} 640w, ${poster1280} 1280w`}
          sizes="100vw"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        {play && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={loop}
            poster={poster1280}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <div className="absolute inset-0 bg-ink/75 md:bg-transparent md:bg-gradient-to-r md:from-ink/90 md:via-ink/60 md:to-ink/10" />
      </div>
      <div className="relative wrap py-20 md:py-28 lg:py-36">
        <div className="max-w-xl">
          <p className="font-medium text-white/85">Recent project</p>
          <h2 id="project-band-title" className="t-h2 mt-3">
            Roofing and cladding on a new commercial development in Porirua.
          </h2>
          <p className="t-lead mt-5 text-white/85">
            Long runs of dark steel roofing and black cladding across a block of new commercial units. Big job or small,
            it gets the same care.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/services" hash="project-porirua-commercial-units" className="btn btn-white">
              See the project
            </Link>
            <Link to="/contact" className="btn btn-ghost-light">
              Get a quote for your build
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
