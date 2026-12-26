import { SITE } from "./site";
import { services } from "./services";
import { gutterFaqs, roofFaqs, type Faq } from "./faqs";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** Breadcrumb label for inner pages. */
  crumb?: string;
  noindex?: boolean;
};

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "Wellington Roofing & Gutter Cleaning | Prolong Roofing",
    description:
      "RANZ-registered Wellington roofers for re-roofing, roof repairs, new roofs and gutter cleaning across the whole of Wellington. Free quotes on (04) 803 3359.",
  },
  {
    path: "/gutter-cleaning",
    title: "Gutter Cleaning Wellington | One-off & Regular Plans | Prolong",
    description:
      "Gutter cleaning across Wellington from RANZ-registered roofers. One-off cleans or monthly and quarterly plans, plus spouting repairs. Free quotes on (04) 803 3359.",
    crumb: "Gutter cleaning",
  },
  {
    path: "/services",
    title: "Roofing Services Wellington | Re-roofs, Repairs & Spouting | Prolong",
    description:
      "Re-roofing, roof repairs, new roofs, gutter cleaning, spouting, cladding and flat roofs in Wellington. RANZ registered, with a no-leaks pledge on every job.",
    crumb: "Services",
  },
  {
    path: "/our-work",
    title: "Our Work | Roofing & Cladding Projects in Wellington | Prolong Roofing",
    description:
      "Photos of recent re-roofs, new roofs and cladding by Prolong Roofing across Wellington, from homes and schools to commercial units in Porirua.",
    crumb: "Our work",
  },
  {
    path: "/about",
    title: "About Prolong Roofing | RANZ-Registered Roofers in Wellington",
    description:
      "A small, qualified roofing crew serving the whole of Wellington. Honest pricing, no hidden costs, and our pledge on every job: no leaks.",
    crumb: "About",
  },
  {
    path: "/faq",
    title: "Roofing & Gutter FAQs | Prolong Roofing Wellington",
    description:
      "Straight answers on leaks, re-roofing costs, steel and flat roofs, and how often to clean your gutters, from Wellington roofers Prolong Roofing.",
    crumb: "FAQ",
  },
  {
    path: "/contact",
    title: "Get a Free Roofing Quote in Wellington | Prolong Roofing",
    description:
      "Tell Darryl what's going on with your roof or gutters and get a free, no-obligation quote. Call (04) 803 3359 or send a quote request.",
    crumb: "Contact",
  },
];

export const notFoundMeta: PageMeta = {
  path: "/404",
  title: "Page not found | Prolong Roofing",
  description: "This page doesn't exist. Head back to Prolong Roofing's home page.",
  noindex: true,
};

export function metaFor(path: string): PageMeta {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return pages.find((p) => p.path === clean) ?? notFoundMeta;
}

const abs = (p: string) => (p === "/" ? `${SITE.url}/` : `${SITE.url}${p}`);
const BUSINESS_ID = `${SITE.url}/#business`;

function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": BUSINESS_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    telephone: SITE.phone,
    image: `${SITE.url}/og-image.jpg`,
    logo: `${SITE.url}/logo.png`,
    priceRange: "$$",
    slogan: "Our pledge: no leaks",
    description:
      "Wellington roofing company offering re-roofing, roof repairs, new roofs, gutter cleaning, spouting and guttering, cladding and flat roofs. RANZ registered, serving the whole of Wellington.",
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Wellington Region" },
      ...SITE.areaServed.map((name) => ({ "@type": "City", name })),
    ],
    memberOf: { "@type": "Organization", name: "Roofing Association of New Zealand (RANZ)" },
    knowsAbout: ["Re-roofing", "Roof repairs", "Gutter cleaning", "Spouting and guttering", "Cladding", "Flat roofs"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Roofing and gutter services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.short,
          url: s.href ? abs(s.href) : `${SITE.url}/services#${s.id}`,
        },
      })),
    },
  };
}

function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function breadcrumbSchema(meta: PageMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: meta.crumb, item: abs(meta.path) },
    ],
  };
}

function gutterServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Gutter cleaning",
    serviceType: "Gutter cleaning",
    url: abs("/gutter-cleaning"),
    description:
      "Gutter cleaning for Wellington homes and buildings, as a one-off clean or a monthly or quarterly plan, from RANZ-registered roofers who also repair and replace spouting.",
    provider: { "@id": BUSINESS_ID },
    areaServed: SITE.areaServed.map((name) => ({ "@type": "City", name })),
    offers: {
      "@type": "Offer",
      description: "Free, no-obligation quote for one-off or regular (monthly or quarterly) gutter cleaning.",
    },
  };
}

export function schemasFor(path: string): object[] {
  const meta = metaFor(path);
  if (meta.noindex) return [];
  const out: object[] = [businessSchema()];
  if (meta.crumb) out.push(breadcrumbSchema(meta));
  if (meta.path === "/gutter-cleaning") out.push(gutterServiceSchema(), faqSchema(gutterFaqs));
  if (meta.path === "/faq") out.push(faqSchema([...gutterFaqs, ...roofFaqs]));
  return out;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** The <head> tags for one page, written into its pre-rendered HTML file. */
export function headHtml(path: string): string {
  const meta = metaFor(path);
  const url = abs(meta.path);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex" />`
      : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:locale" content="en_NZ" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE.url}/og-image.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${SITE.url}/og-image.jpg" />`,
    ...schemasFor(path).map(
      (s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`,
    ),
  ];
  return tags.join("\n    ");
}
