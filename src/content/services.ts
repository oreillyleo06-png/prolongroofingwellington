export type Service = {
  id: string;
  title: string;
  short: string;
  body: string[];
  href?: string;
  /** Optional link shown under the body, e.g. to a project elsewhere on the page. */
  related?: { label: string; href: string };
};

export const services: Service[] = [
  {
    id: "re-roofing",
    title: "Re-roofing",
    short: "A new roof over your existing one where possible, so you don't have to move out.",
    body: [
      "Where it's possible, we install your new roof directly over the existing one, so you can stay living in your home while we work. Re-roofing can be done at any time of year.",
      "All costs are explained before we start. If we uncover a hidden problem such as a concealed leak or poor insulation, we talk to you before doing anything extra. The site is cleared and the rubbish taken away when we finish.",
    ],
  },
  {
    id: "roof-repairs",
    title: "Roof repairs and leaks",
    short: "Leaks, storm damage and missing iron, found and fixed properly.",
    body: [
      "Wellington wind and rain find every weak spot. We track down where the water is actually getting in, which is often not where the drip shows, and fix it for good.",
      "From a temporary patch to keep the weather out, through to a permanent repair, we explain what we've found and what it will cost before we start.",
    ],
  },
  {
    id: "new-roofs",
    title: "New roofs",
    short: "The right materials, profile and colour for a new build in Wellington's climate.",
    body: [
      "Building a new home? We help you choose the materials, profile and colour that suit the design and stand up to Wellington's weather, with transparent pricing from day one.",
      "We also roof commercial and multi-unit builds, like the Porirua unit development below, where we did the roofing and the cladding.",
    ],
  },
  {
    id: "gutter-cleaning",
    title: "Gutter cleaning",
    short: "One-off cleans or a monthly or quarterly plan, so rain goes where it should.",
    body: [
      "Blocked gutters push water back under the roof edge and down your walls. We clear them out and let you know about any damage we spot while we're up there. Book a one-off clean or a regular monthly or quarterly plan.",
    ],
    href: "/gutter-cleaning",
  },
  {
    id: "spouting-guttering",
    title: "Spouting and guttering",
    short: "Repairs and replacement for rusted, leaking or sagging spouting.",
    body: [
      "Rusted joins, sagging runs and broken brackets let water out where it does damage. We repair and replace spouting and downpipes so water drains away from your home.",
    ],
  },
  {
    id: "cladding",
    title: "Cladding",
    short: "Durable exterior cladding for homeowners and property developers.",
    body: [
      "External cladding that performs and looks good. We work with homeowners and property developers to deliver durable, tidy results.",
    ],
    related: { label: "See our cladding on the Porirua commercial units", href: "#project-porirua-commercial-units" },
  },
  {
    id: "flat-roofs",
    title: "Flat roofs",
    short: "Membrane and bitumen systems that keep low-pitch roofs watertight.",
    body: [
      "Flat roofs rely completely on watertight materials, because water doesn't run off on its own. We work with built-up, modified bitumen and rubber membrane systems, and recommend the one that suits your building.",
    ],
  },
];
