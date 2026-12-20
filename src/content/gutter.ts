// Darryl's gutter cleaning photos and testimonial.
// Sections that use these only appear on the site when they're filled in.
// All photos are from central Wellington commercial buildings (confirmed by Leo, Dec 2026).

import boxBefore600 from "@/assets/gutter/box-gutter-before-600.webp";
import boxBefore1200 from "@/assets/gutter/box-gutter-before-1200.webp";
import outletBefore600 from "@/assets/gutter/outlet-before-600.webp";
import outletBefore1200 from "@/assets/gutter/outlet-before-1200.webp";
import rainheadBefore600 from "@/assets/gutter/rainhead-before-600.webp";
import rainheadBefore1200 from "@/assets/gutter/rainhead-before-1200.webp";
import streetBefore600 from "@/assets/gutter/rainhead-street-before-600.webp";
import streetBefore1200 from "@/assets/gutter/rainhead-street-before-1200.webp";
import mossBefore600 from "@/assets/gutter/box-gutter-moss-before-600.webp";
import mossBefore1200 from "@/assets/gutter/box-gutter-moss-before-1200.webp";

import boxAfter600 from "@/assets/gutter/box-gutter-after-600.webp";
import boxAfter1200 from "@/assets/gutter/box-gutter-after-1200.webp";
import outletAfter600 from "@/assets/gutter/outlet-after-600.webp";
import outletAfter1200 from "@/assets/gutter/outlet-after-1200.webp";
import whiteAfter600 from "@/assets/gutter/rainhead-white-after-600.webp";
import whiteAfter1200 from "@/assets/gutter/rainhead-white-after-1200.webp";
import cleanAfter600 from "@/assets/gutter/box-gutter-clean-after-600.webp";
import cleanAfter1200 from "@/assets/gutter/box-gutter-clean-after-1200.webp";
import clearAfter600 from "@/assets/gutter/outlet-clear-after-600.webp";
import clearAfter1200 from "@/assets/gutter/outlet-clear-after-1200.webp";

import j1Before600 from "@/assets/gutter/job1-before-box-gutter-600.webp";
import j1Before1200 from "@/assets/gutter/job1-before-box-gutter-1200.webp";
import j1During600 from "@/assets/gutter/job1-during-spouting-600.webp";
import j1During1200 from "@/assets/gutter/job1-during-spouting-1200.webp";
import j1After600 from "@/assets/gutter/job1-after-box-gutter-600.webp";
import j1After1200 from "@/assets/gutter/job1-after-box-gutter-1200.webp";
import j2During600 from "@/assets/gutter/job2-during-blower-600.webp";
import j2During1200 from "@/assets/gutter/job2-during-blower-1200.webp";
import j2After600 from "@/assets/gutter/job2-after-gutter-600.webp";
import j2After1200 from "@/assets/gutter/job2-after-gutter-1200.webp";

import silt600 from "@/assets/gutter/silt-removed-600.webp";
import silt1200 from "@/assets/gutter/silt-removed-1200.webp";
import bag600 from "@/assets/gutter/debris-bag-600.webp";
import bag1200 from "@/assets/gutter/debris-bag-1200.webp";

export type JobPhoto = {
  /** Small version for the grid. */
  src: string;
  /** Large version shown when the photo is tapped. */
  full: string;
  /** What the photo shows, for screen readers and Google Images. */
  alt: string;
  caption: string;
};

export const gutterBefore: JobPhoto[] = [
  {
    src: boxBefore600,
    full: boxBefore1200,
    caption: "Moss and silt along a box gutter",
    alt: "Box gutter beside a parapet wall, lined with green moss and wet silt, before cleaning",
  },
  {
    src: outletBefore600,
    full: outletBefore1200,
    caption: "Outlet choked with moss and debris",
    alt: "Square gutter outlet covered in moss, dirt and plant debris around the downpipe hole",
  },
  {
    src: streetBefore600,
    full: streetBefore1200,
    caption: "Rainhead clogged with moss and rust",
    alt: "Octagonal rainwater head above a central Wellington street, clogged with moss, rust and debris",
  },

  {
    src: rainheadBefore600,
    full: rainheadBefore1200,
    caption: "Stained, part-blocked outlet",
    alt: "Small rainwater outlet in a box gutter, stained with moss and grime next to a brick wall",
  },
];

export const gutterAfter: JobPhoto[] = [
  {
    src: boxAfter600,
    full: boxAfter1200,
    caption: "Box gutter cleared end to end",
    alt: "Clean, empty steel box gutter running along a roof edge after cleaning",
  },
  {
    src: outletAfter600,
    full: outletAfter1200,
    caption: "Outlet clear, water runs straight down",
    alt: "Clean gutter outlet with a clear downpipe hole after cleaning",
  },
  {
    src: whiteAfter600,
    full: whiteAfter1200,
    caption: "Rainhead cleared and flowing",
    alt: "Clean white rainwater head with a clear downpipe opening after cleaning",
  },
  {
    src: cleanAfter600,
    full: cleanAfter1200,
    caption: "Clean gutter bed, nothing to hold water",
    alt: "Close view along a clean steel box gutter after cleaning",
  },

];

export type Stage = "Before" | "During" | "After";
export type JobStep = JobPhoto & { stage: Stage };
export type Job = { title: string; summary: string; steps: JobStep[] };

/**
 * Same job, start to finish: different spots on the same roof, photographed through the clean.
 * Same building per job: Oriental Bay confirmed from photo landmarks; Te Aro job confirmed by Leo (Dec 2026).
 * They are not same-angle before and after pairs. Te Aro job is the Street Soundz building; owner okayed naming it (Dec 2026).
 */
export const gutterJobs: Job[] = [
  {
    title: "Oriental Bay: box gutters and spouting",
    summary: "A building above Oriental Bay, with box gutters behind the parapet and spouting over a rooftop deck.",
    steps: [
      {
        stage: "Before",
        src: j1Before600,
        full: j1Before1200,
        caption: "Silt and grime along the box gutter",
        alt: "Box gutter between a steel roof and a lichen-covered parapet, with silt along the bottom, Oriental Bay",
      },
      {
        stage: "During",
        src: j1During600,
        full: j1During1200,
        caption: "Debris cleared out of the spouting, ready to bag up",
        alt: "Piles of leaves and debris cleared out of spouting onto a rooftop deck, with a ladder against the roof edge",
      },
      {
        stage: "After",
        src: clearAfter600,
        full: clearAfter1200,
        caption: "Outlet cleared at the end of the spouting",
        alt: "Cleared gutter outlet with an open downpipe hole above the rooftop deck",
      },
      {
        stage: "After",
        src: j1After600,
        full: j1After1200,
        caption: "Box gutter cleared beside the parapet",
        alt: "Cleared box gutter running between a dark steel roof and a painted parapet",
      },
    ],
  },
  {
    title: "Street Soundz building, Te Aro: box gutter",
    summary: "The Street Soundz building in Te Aro, with a long box gutter running behind the parapet.",
    steps: [
      {
        stage: "Before",
        src: mossBefore600,
        full: mossBefore1200,
        caption: "Moss and silt along the box gutter",
        alt: "Box gutter on the Street Soundz building in Te Aro, between a dark steel roof and grey parapet capping, with moss and silt along its length",
      },
      {
        stage: "During",
        src: j2During600,
        full: j2During1200,
        caption: "Blowing out loose debris",
        alt: "Leaf blower sitting in the box gutter part-way through cleaning",
      },
      {
        stage: "After",
        src: j2After600,
        full: j2After1200,
        caption: "Gutter cleared and draining",
        alt: "Box gutter after cleaning, cleared along its length beside the parapet",
      },
    ],
  },
];

export type RemovedPhoto = JobPhoto & { headline: string; warning: string };

/** What came out of the gutters, with a warning caption aimed at building owners and managers. */
export const gutterRemoved: RemovedPhoto[] = [
  {
    src: silt600,
    full: silt1200,
    alt: "Plastic tub filled to the brim with silt and roots, dug out of box gutters on a central Wellington building",
    caption: "Silt dug out of box gutters on a central Wellington building",
    headline: "This silt came out of the box gutters on a central Wellington building.",
    warning:
      "Silt holds water against the gutter and creeps into the outlets. When the next downpour can't drain, box gutters overflow inside, into ceilings, stock and tenants' spaces.",
  },
  {
    src: bag600,
    full: bag1200,
    alt: "Paper bag full of leaves, twigs and food wrappers cleared from a central Wellington commercial roof",
    caption: "Leaves and rubbish cleared off a central Wellington commercial roof",
    headline: "Leaves, twigs and wind-blown rubbish, off a central Wellington commercial roof.",
    warning:
      "In the CBD, the wind delivers rubbish to your roof whether there are trees nearby or not. One wrapper over an outlet is enough to back a gutter up.",
  },
];

export type Testimonial = { quote: string; name: string; suburb?: string };

// TODO (Darryl's testimonial): add it here once the customer agrees to their first name and suburb being shown.
export const gutterTestimonial: Testimonial | null = null;
