import { useRef, useState } from "react";
import { Phone, X } from "lucide-react";
import { gutterAfter, gutterBefore, gutterRemoved, type JobPhoto } from "@/content/gutter";
import { SITE, telHref } from "@/content/site";

/** Tap a photo to see it full size. Uses a native <dialog>, so Esc and the back gesture close it. */
function useLightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState<JobPhoto | null>(null);
  const open = (p: JobPhoto) => {
    setPhoto(p);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();
  const dialog = (
    <dialog
      ref={ref}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-w-[min(64rem,94vw)] w-full bg-transparent p-0 backdrop:bg-black/85"
      aria-label={photo?.caption ?? "Photo"}
    >
      {photo && (
        <figure className="relative">
          <img src={photo.full} alt={photo.alt} className="w-full max-h-[82vh] object-contain rounded-[6px]" />
          <figcaption className="mt-3 text-white text-center">{photo.caption}</figcaption>
          <button
            type="button"
            onClick={close}
            className="absolute top-2 right-2 grid place-items-center w-11 h-11 rounded-full bg-white text-ink shadow"
            aria-label="Close photo"
          >
            <X size={22} aria-hidden />
          </button>
        </figure>
      )}
    </dialog>
  );
  return { open, dialog };
}

type Tile = JobPhoto & { stage: "Before" | "After" };

/** Before and after shots from different jobs, mixed so they don't read as matched pairs. */
function mixedTiles(): Tile[] {
  const b = gutterBefore.map((p) => ({ ...p, stage: "Before" as const }));
  const a = gutterAfter.map((p) => ({ ...p, stage: "After" as const }));
  const order: Tile[] = [];
  const aOrder = [2, 0, 4, 1, 3];
  for (let i = 0; i < Math.max(b.length, a.length); i++) {
    if (b[i]) order.push(b[i]);
    const ai = aOrder[i];
    if (ai !== undefined && a[ai]) order.push(a[ai]);
  }
  return order;
}

export function BeforeAfter() {
  const { open, dialog } = useLightbox();
  const tiles = mixedTiles();
  return (
    <section className="band bg-stone" data-reveal>
      <div className="wrap">
        <h2 className="t-h2 max-w-3xl">Gutters we've cleared.</h2>
        <p className="mt-5 text-muted measure">
          Examples from different central Wellington commercial jobs: some as we found them, some after the clean.
          They're from different buildings, not matched pairs. Tap any photo to see it full size.
        </p>
        <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {tiles.map((p) => (
            <li key={p.src}>
              <button
                type="button"
                onClick={() => open(p)}
                className="group block w-full text-left"
                aria-label={`Enlarge photo (${p.stage.toLowerCase()} cleaning): ${p.caption}`}
              >
                <span className="relative block">
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    width={600}
                    height={750}
                    className="w-full aspect-[4/5] object-cover rounded-[6px] group-hover:opacity-90 transition-opacity"
                  />
                  <span
                    className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-sm font-semibold ${
                      p.stage === "Before" ? "bg-ink text-white" : "bg-white text-ink"
                    }`}
                  >
                    {p.stage === "Before" ? "Before" : "After"}
                  </span>
                </span>
                <span className="block mt-2 text-[0.95rem] text-muted leading-snug">{p.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {dialog}
    </section>
  );
}

export function WhatComesOut() {
  const { open, dialog } = useLightbox();
  return (
    <section className="band bg-ink text-white" data-reveal>
      <div className="wrap">
        <h2 className="t-h2 max-w-3xl">What's sitting in your building's gutters?</h2>
        <p className="mt-5 text-mist measure">
          For shop and business owners, landlords, property managers and body corporates in central Wellington. This is
          what came out of gutters on buildings like yours.
        </p>
        <div className="mt-12 grid md:grid-cols-2 gap-10 lg:gap-14">
          {gutterRemoved.map((p) => (
            <figure key={p.src}>
              <button type="button" onClick={() => open(p)} className="block w-full" aria-label={`Enlarge photo: ${p.caption}`}>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  width={600}
                  height={600}
                  className="w-full aspect-square object-cover rounded-[6px]"
                />
              </button>
              <figcaption className="mt-5 border-l-2 border-white pl-4">
                <p className="text-lg font-semibold leading-snug">{p.headline}</p>
                <p className="mt-2 text-mist">{p.warning}</p>
                <a href={telHref} className="mt-4 inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-[1.5px]">
                  <Phone size={17} aria-hidden /> Call Darryl on {SITE.phoneDisplay} before the next downpour
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      {dialog}
    </section>
  );
}
