// Business details used across the site, the schema and the pre-rendered pages.
// Change a detail here and it updates everywhere.

export const SITE = {
  url: "https://prolongroofing.co.nz",
  name: "Prolong Roofing",
  legalName: "Prolong Roofing Ltd",
  owner: "Darryl",
  phone: "+6448033359",
  phoneDisplay: "(04) 803 3359",
  postal: {
    street: "PO Box 27573, Mount Cook",
    locality: "Wellington",
    postcode: "6021",
    region: "Wellington",
    country: "NZ",
  },
  // TODO (Darryl): confirm the suburbs and areas covered for roofing and gutter cleaning.
  areaServed: ["Wellington"],
  pledge: "No leaks",
} as const;

export const telHref = `tel:${SITE.phone}`;
