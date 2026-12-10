/**
 * The free website offer: prices, plans, and the options on the application
 * form. The landing page (/free-website), the terms (/free-website/terms)
 * and the application emails all read from here, so a price changed here
 * changes everywhere.
 *
 * Set aside for now (Dec 2026): a one-time setup package (domain, email,
 * Google Business Profile, Analytics, Ads and social setup).
 */

/** Currency label shown before every price: Cayman Islands dollars. */
export const currency = "CI$";

export const offer = {
  /** Support time included each month on every plan, in hours. */
  supportHours: 1,
  /** Days of notice to cancel hosting. There is no minimum term. */
  noticeDays: 30,
  /** Date the current terms took effect. */
  termsUpdated: "10 December 2026",
} as const;

export const price = (n: number) => `${currency}${n.toLocaleString("en-US")}`;

/** Monthly hosting plans. The plan depends on what the site needs to do. */
export const plans = [
  {
    key: "standard",
    name: "Standard hosting",
    monthly: 150,
    for: "For most business websites",
    includes: ["Securely hosted", `${offer.supportHours} hour of updates every month`, "A local team you can call"],
  },
  {
    key: "advanced",
    name: "Advanced hosting",
    monthly: 275,
    for: "For online shops and custom features",
    includes: [
      "Everything in Standard",
      "Online shops, bookings and payments",
      "Custom features and integrations",
    ],
  },
] as const;

export const fromPrice = price(Math.min(...plans.map((p) => p.monthly)));

/** What the free website itself includes. Icons are mapped on the page. */
export const included = [
  { icon: "layout", title: "Designed for you", body: "Built around your business, with the pages you need." },
  { icon: "mail", title: "A contact form", body: "Customers message you from the site. It lands in your email." },
  { icon: "phone", title: "Made for phones", body: "Tap to call, tap for WhatsApp, tap for directions." },
  { icon: "search", title: "Ready for Google", body: "Set up so people searching for you can find you." },
] as const;

/** The free build, as the website price card lists it. */
export const buildIncludes = [
  "Designed around your business",
  "Built from scratch, not a template",
  "Contact form included",
  "Changes before launch included",
];

/** Quoted before any work starts. */
export const notIncluded = ["Extra support time", "New features after launch", "Domain and email fees"];

export const steps = [
  { title: "Apply", body: "Tell us about your business. It takes two minutes." },
  { title: "We talk", body: "We call you to plan what your site needs." },
  { title: "We build", body: "Send us your photos and words. We design and build it." },
  { title: "You go live", body: "Your site goes live and hosting starts. We're here for updates." },
];

export const faqs = [
  {
    q: "Is it really free?",
    a: `Yes. We design and build your website at no cost. To keep it online and up to date, you pay a monthly hosting plan from ${fromPrice} a month, starting the day it goes live.`,
  },
  {
    q: "What's the catch?",
    a: "There are three. Your site has a small “Designed by Austech” credit at the bottom, we may show it in our own marketing, and we keep ownership of the code. You use it while you're on a hosting plan. Your content, logo and domain stay yours.",
  },
  {
    q: "How many pages do I get?",
    a: "As many as your business needs. We agree what's on your site on our first call, before we start building.",
  },
  {
    q: "Which hosting plan do I need?",
    a: `Most businesses need Standard (${price(plans[0].monthly)}/month). Online shops, bookings, payments and custom features need Advanced (${price(plans[1].monthly)}/month). We'll tell you which fits on our first call.`,
  },
  {
    q: "What can I change with my monthly hour?",
    a: "Small updates: a new photo, new prices, different opening hours, a line of text. Bigger changes are quoted before we start.",
  },
  {
    q: "How long is the commitment?",
    a: `None. Hosting is month to month, and you can cancel any time with ${offer.noticeDays} days' notice.`,
  },
  {
    q: "Who can apply?",
    a: "Businesses, sole traders, charities and community groups based in the Cayman Islands. We review every application and take on a limited number of sites each month.",
  },
];

/** Options on the application form. */
export const applicationOptions = {
  hasWebsite: [
    { value: "none", label: "No website yet" },
    { value: "outdated", label: "Yes, but it needs replacing" },
    { value: "social-only", label: "Just social media" },
  ],
  siteType: [
    { value: "business", label: "A business website" },
    { value: "shop", label: "Online shop or bookings" },
    { value: "custom", label: "Something custom" },
    { value: "unsure", label: "Not sure yet" },
  ],
  islands: ["Grand Cayman", "Cayman Brac", "Little Cayman"],
} as const;
