// Featured jobs shown on the Services page under the matching service.
// TODO (Leo/Darryl): confirm exactly what Prolong did on this job, and whether the development or client can be named.
import a1_1600 from "@/assets/projects/big-job-aerial-1-1600.webp";
import a1_800 from "@/assets/projects/big-job-aerial-1-800.webp";
import a2_1600 from "@/assets/projects/big-job-aerial-2-1600.webp";
import a2_800 from "@/assets/projects/big-job-aerial-2-800.webp";

export type ProjectPhoto = { src: string; srcSet: string; alt: string };
export type Project = {
  id: string;
  /** Service this project sits under on the Services page. */
  serviceId: string;
  title: string;
  location: string;
  summary: string;
  photos: ProjectPhoto[];
  /** YouTube video ID (the part after watch?v=). Leave null until the video is uploaded. */
  youtubeId: string | null;
};

export const projects: Project[] = [
  {
    id: "porirua-commercial-units",
    serviceId: "new-roofs",
    title: "Commercial unit development",
    location: "Porirua",
    summary:
      "Long runs of dark steel roofing across a new development of commercial units in Porirua, photographed from the air during the build.",
    photos: [
      {
        src: a1_1600,
        srcSet: `${a1_800} 800w, ${a1_1600} 1600w`,
        alt: "Aerial view of a new commercial unit development in Porirua with dark steel roofs, Porirua Harbour behind",
      },
      {
        src: a2_1600,
        srcSet: `${a2_800} 800w, ${a2_1600} 1600w`,
        alt: "Aerial view of rows of commercial units with dark long-run steel roofs, one block still under scaffolding",
      },
    ],
    youtubeId: null,
  },
];
