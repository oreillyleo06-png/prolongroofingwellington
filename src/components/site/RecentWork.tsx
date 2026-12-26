import { Link } from "@tanstack/react-router";
import { workPhotos } from "@/content/work";

/** Three recent photos on the home page, linking to the full Our work page. */
export default function RecentWork() {
  const picks = workPhotos.filter((p) => p.shape === "tall").slice(0, 3);
  return (
    <section className="band bg-paper" data-reveal>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="t-h2">Recent work.</h2>
          <Link to="/our-work" className="link-arrow">
            See all our work
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {picks.map((p, i) => (
            <li key={p.src} className={i === 2 ? "hidden md:block" : undefined}>
              <Link to="/our-work" className="group block">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  width={800}
                  height={1067}
                  className="w-full aspect-[3/4] object-cover rounded-[6px] group-hover:opacity-90 transition-opacity"
                />
                <span className="block mt-2 text-[0.95rem] text-muted">{p.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
