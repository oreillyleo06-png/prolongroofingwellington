import { createFileRoute, Link } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import CTABanner from "@/components/site/CTABanner";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import ProjectBlock from "@/components/site/ProjectBlock";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Services"
        title="Roofing services for Wellington."
        sub="From a single leak to a whole new roof, plus gutter cleaning and spouting. Every job backed by our pledge: no leaks."
      />
      <section className="band bg-paper">
        <div className="wrap">
          <nav aria-label="Services on this page" className="flex flex-wrap gap-2 mb-14">
            {services.map((s) =>
              s.href ? (
                <Link key={s.id} to={s.href} className="px-4 py-2 rounded-full border border-line hover:border-ink">
                  {s.title}
                </Link>
              ) : (
                <a key={s.id} href={`#${s.id}`} className="px-4 py-2 rounded-full border border-line hover:border-ink">
                  {s.title}
                </a>
              ),
            )}
          </nav>
          <div className="border-t border-line">
            {services.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="scroll-mt-24 grid lg:grid-cols-[0.8fr_1.2fr] gap-4 lg:gap-20 py-10 md:py-14 border-b border-line"
              >
                <h2 className="t-h2 !text-[clamp(1.7rem,3vw,2.3rem)]">{s.title}</h2>
                <div className="space-y-4 text-lg text-muted max-w-2xl">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.related && (
                    <a href={s.related.href} className="link-arrow text-body block">
                      {s.related.label}
                    </a>
                  )}
                  {s.href ? (
                    <Link to={s.href} className="link-arrow text-body inline-block">
                      More about gutter cleaning
                    </Link>
                  ) : (
                    <Link to="/contact" className="link-arrow text-body inline-block">
                      Get a quote for {s.title.toLowerCase()}
                    </Link>
                  )}
                  {projects
                    .filter((p) => p.serviceId === s.id)
                    .map((p) => (
                      <ProjectBlock key={p.id} project={p} />
                    ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
