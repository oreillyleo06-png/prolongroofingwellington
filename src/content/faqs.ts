import { SITE } from "./site";

export type Faq = { q: string; a: string };

export const gutterFaqs: Faq[] = [
  {
    q: "How often should gutters be cleaned in Wellington?",
    a: "Most homes need their gutters cleaned at least once or twice a year. If trees overhang your roof, or the wind regularly drops leaves and debris on it, you'll likely need it more often. A monthly or quarterly plan takes care of it without you having to remember.",
  },
  {
    q: "What are the signs my gutters are blocked?",
    a: "Water spilling over the edge when it rains, plants or moss growing in the gutter, sagging sections, streaks or stains down your walls, and downpipes that stay dry during heavy rain.",
  },
  {
    q: "How much does gutter cleaning cost?",
    a: `It depends on the size and height of the house, how easy the roof is to get to, and how blocked the gutters are. Every job gets a free, no-obligation quote. Call ${SITE.phoneDisplay} or send a quote request.`,
  },
  {
    q: "Do you do one-off cleans or regular plans?",
    a: "Both. Book a one-off clean, or set up a monthly or quarterly plan so your gutters stay clear all year.",
  },
  {
    q: "Can you fix damaged spouting while you're there?",
    a: "Yes. We repair and replace spouting and downpipes. If we find rust, leaking joins or broken brackets during a clean, we'll tell you and quote for the fix before doing any extra work.",
  },
];

export const roofFaqs: Faq[] = [
  {
    q: "What should I do if my roof is leaking right now?",
    a: `Put containers under the drips and move anything valuable out of the way. Don't go up on the roof in wet or windy weather, because it's dangerous. Call ${SITE.phoneDisplay} and we'll arrange a repair.`,
  },
  {
    q: "How much does a new roof cost?",
    a: "Every roof is different. The quote depends on the size of the roof, the materials you choose, how easy the site is to get to, and whether it's a new build or a re-roof. We'll come out and give you a free, no-obligation written quote.",
  },
  {
    q: "Will I need to move out during a re-roof?",
    a: "No. Where possible we install your new roof over the existing one, which keeps disruption to a minimum. Re-roofing can be done at any time of year.",
  },
  {
    q: "Are there hidden costs?",
    a: "No. All costs are explained before work begins. If we uncover a hidden issue such as poor insulation or a concealed leak, we talk to you before doing anything extra. Fixing these during a re-roof is usually the most cost-effective time.",
  },
  {
    q: "What are the benefits of a steel roof?",
    a: "Steel roofing is lightweight, flexible in design, energy-efficient and close to maintenance-free. Pre-painted coloured steel needs no painting when it's installed, it's recyclable, and it can often go over an existing roof. Sea spray does shorten its life, and some people notice the sound of rain more.",
  },
  {
    q: "Is a flat roof a problem?",
    a: "Not if it's installed properly. Flat roofs rely completely on watertight materials, because water doesn't drain off naturally. We work with built-up, modified bitumen and rubber membrane systems, and recommend the right one for your building.",
  },
];
