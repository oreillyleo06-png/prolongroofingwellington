import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import CTABanner from "@/components/site/CTABanner";
import { useLightbox } from "@/components/site/GutterPhotos";
import { workPhotos } from "@/content/work";

export const Route = createFileRoute("/our-work")({
  component: OurWorkPage,
});

function OurWorkPage() {
  const { open, dialog } = useLightbox();
  return (
    <>
      <PageHeader crumb="Our work" title="Our work." sub="Recent roofs and cladding across Wellington." />
      <section className="band bg-paper">
        <div className="wrap">
          <ul className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>li]:mb-4">
            {workPhotos.map((p) => (
              <li key={p.src} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => open({ src: p.src, full: p.full, alt: p.alt, caption: p.label })}
                  className="group block w-full text-left"
                  aria-label={`Enlarge photo: ${p.label}`}
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    width={800}
                    height={p.shape === "wide" ? 450 : 1067}
                    className={`w-full object-cover rounded-[6px] group-hover:opacity-90 transition-opacity ${
                      p.shape === "wide" ? "aspect-video" : "aspect-[3/4]"
                    }`}
                  />
                  <span className="block mt-2 text-[0.95rem] text-muted">{p.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {dialog}
      </section>
      <CTABanner title="Want your roof done like this?" />
    </>
  );
}
