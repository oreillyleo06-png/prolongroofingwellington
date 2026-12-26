// Photos for the Our work page. Short labels only (Leo's request, Dec 2026). Newest first.
// Leo confirmed it's fine to show the school roof and the crew photo (Dec 2026).
import units1600 from "@/assets/work/commercial-units-roof-1600.webp";
import units800 from "@/assets/work/commercial-units-roof-800.webp";
import school1600 from "@/assets/work/school-reroof-1600.webp";
import school800 from "@/assets/work/school-reroof-800.webp";
import hills1600 from "@/assets/work/house-reroof-hills-1600.webp";
import hills800 from "@/assets/work/house-reroof-hills-800.webp";
import coast1600 from "@/assets/work/coastal-reroof-1600.webp";
import coast800 from "@/assets/work/coastal-reroof-800.webp";
import crew1600 from "@/assets/work/crew-on-roof-1600.webp";
import crew800 from "@/assets/work/crew-on-roof-800.webp";
import a1_1600 from "@/assets/projects/big-job-aerial-1-1600.webp";
import a1_800 from "@/assets/projects/big-job-aerial-1-800.webp";
import a2_1600 from "@/assets/projects/big-job-aerial-2-1600.webp";
import a2_800 from "@/assets/projects/big-job-aerial-2-800.webp";

export type WorkPhoto = {
  src: string;
  full: string;
  label: string;
  alt: string;
  shape: "wide" | "tall";
};

export const workPhotos: WorkPhoto[] = [
  {
    src: a1_800,
    full: a1_1600,
    label: "Commercial units, Porirua",
    alt: "Aerial view of a commercial unit development in Porirua with dark steel roofs and black cladding",
    shape: "wide",
  },
  {
    src: crew800,
    full: crew1600,
    label: "Crew at work",
    alt: "Two Prolong Roofing crew members in harnesses fixing ridge flashing on a new grey steel roof",
    shape: "tall",
  },
  {
    src: school800,
    full: school1600,
    label: "School re-roof",
    alt: "Aerial view of a long school classroom block with a new light grey steel roof",
    shape: "wide",
  },
  {
    src: coast800,
    full: coast1600,
    label: "Coastal re-roof",
    alt: "New grey corrugated roof being laid over building wrap on a beachfront house, with the sea and an island on the horizon",
    shape: "tall",
  },
  {
    src: units800,
    full: units1600,
    label: "Commercial unit roof",
    alt: "Overhead view of a dark long-run steel roof on a commercial unit block",
    shape: "wide",
  },
  {
    src: hills800,
    full: hills1600,
    label: "House re-roof",
    alt: "New dark grey corrugated roof on a Wellington house, with scaffolding and bush-covered hills behind",
    shape: "tall",
  },
  {
    src: a2_800,
    full: a2_1600,
    label: "Commercial units, Porirua",
    alt: "Aerial view of rows of commercial units with dark long-run steel roofs, one block still under scaffolding",
    shape: "wide",
  },
];
