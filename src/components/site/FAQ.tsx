import { Link } from "@tanstack/react-router";
import type { Faq } from "@/content/faqs";

type Props = {
  title: string;
  items: Faq[];
  intro?: string;
  showAllLink?: boolean;
  tone?: "paper" | "stone";
  /** Use h3 for questions when the section heading is an h2 (default), or h2 when the page has none. */
  headingLevel?: 2 | 3;
};

export default function FAQ({ title, items, intro, showAllLink, tone = "stone" }: Props) {
  return (
    <section className={`band ${tone === "stone" ? "bg-stone" : "bg-paper"}`} data-reveal>
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
        <div>
          <h2 className="t-h2">{title}</h2>
          {intro && <p className="mt-5 text-muted measure">{intro}</p>}
          {showAllLink && (
            <Link to="/faq" className="link-arrow inline-block mt-6">
              Read all questions
            </Link>
          )}
        </div>
        <div className="faq">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <h3 className="font-semibold">{f.q}</h3>
                <span className="sign" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
