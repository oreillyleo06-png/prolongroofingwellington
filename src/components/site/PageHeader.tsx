import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type HeaderImage = { src: string; srcSet: string; alt: string; position?: string };

export default function PageHeader({
  crumb,
  title,
  sub,
  image,
  children,
}: {
  crumb: string;
  title: string;
  sub?: string;
  /** Optional photo, cut at a roof pitch on desktop like the home page. */
  image?: HeaderImage;
  children?: ReactNode;
}) {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      {image && (
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[44%] pitch-left">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="44vw"
            alt={image.alt}
            fetchPriority="high"
            className="h-full w-full object-cover"
            style={{ objectPosition: image.position ?? "50% 50%" }}
          />
        </div>
      )}
      <div className="relative wrap pt-10 pb-14 md:pt-14 md:pb-20">
        <div className={image ? "lg:max-w-[52%]" : undefined}>
          <nav aria-label="Breadcrumb" className="text-sm text-mist">
            <ol className="flex gap-2">
              <li>
                <Link to="/" className="hover:text-white underline underline-offset-4">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">{crumb}</li>
            </ol>
          </nav>
          <h1 className="t-hero mt-6 max-w-4xl">{title}</h1>
          {sub && <p className="t-lead mt-6 text-mist max-w-2xl">{sub}</p>}
          {children}
        </div>
      </div>
      {image && (
        <div className="lg:hidden h-60 sm:h-80 pitch-top -mt-6" aria-hidden>
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="100vw"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ objectPosition: image.position ?? "50% 50%" }}
          />
        </div>
      )}
    </section>
  );
}
