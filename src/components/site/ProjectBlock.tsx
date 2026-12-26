import { useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "@/content/projects";

/** The video only loads from YouTube when someone taps play, so the page stays fast. */
function YouTubeFacade({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        className="w-full aspect-video rounded-[6px]"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      className="relative block w-full aspect-video rounded-[6px] overflow-hidden group"
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <span className="absolute inset-0 grid place-items-center bg-black/25 group-hover:bg-black/35 transition-colors">
        <span className="grid place-items-center w-16 h-16 rounded-full bg-white text-ink">
          <Play size={28} aria-hidden className="ml-1" />
        </span>
      </span>
    </button>
  );
}

export default function ProjectBlock({ project }: { project: Project }) {
  const [main, ...rest] = project.photos;
  const heading = `${project.title}, ${project.location}`;
  return (
    <div id={`project-${project.id}`} className="mt-8 rounded-[8px] bg-stone p-5 md:p-7 scroll-mt-24">
      <p className="text-sm font-semibold text-muted">Recent project</p>
      <h3 className="t-h3 font-semibold mt-1">{heading}</h3>
      <p className="mt-2 text-muted">{project.summary}</p>
      <div className="mt-5 grid gap-3 md:gap-4 sm:grid-cols-2">
        {project.youtubeId ? (
          <div className="sm:col-span-2">
            <YouTubeFacade id={project.youtubeId} title={`${heading}: Prolong Roofing`} />
          </div>
        ) : null}
        {[main, ...rest].map((p) => (
          <img
            key={p.src}
            src={p.src}
            srcSet={p.srcSet}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            alt={p.alt}
            loading="lazy"
            width={1600}
            height={900}
            className="w-full aspect-video object-cover rounded-[6px]"
          />
        ))}
      </div>
    </div>
  );
}
