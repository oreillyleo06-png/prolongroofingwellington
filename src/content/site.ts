// Business details used across the site, the schema and the pre-rendered pages.
// Change a detail here and it updates everywhere.

export const SITE = {
  url: "https://prolongroofing.co.nz",
  name: "Prolong Roofing",
  legalName: "Prolong Roofing Ltd",
  owner: "Darryl",
  phone: "+6448033359",
  phoneDisplay: "(04) 803 3359",
  // No street or postal address shown anywhere (Darryl's request, Dec 2026). Service area only.
  serviceArea: "the whole of Wellington",
  locality: "Wellington",
  region: "Wellington",
  country: "NZ",
  // Darryl: "whole of Wellington" (Dec 2026).
  areaServed: ["Wellington"],
  pledge: "No leaks",
} as const;

export const telHref = `tel:${SITE.phone}`;
