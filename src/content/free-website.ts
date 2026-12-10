/**
 * The free website offer: prices, what's included, and the options on the
 * application form. The landing page (/free-website), the terms
 * (/free-website/terms) and the application emails all read from here,
 * so a price changed here changes everywhere.
 */

/** Currency label shown before every price. */
export const currency = "US$";

export const offer = {
  /** Monthly hosting and support fee. */
  monthly: 150,
  /** Support time included each month, in hours. */
  supportHours: 1,
  /** Optional one-time setup package. */
  setup: 500,
  /** Days of notice to cancel hosting. There is no minimum term. */
  noticeDays: 30,
  /** Rounds of changes before launch. */
  revisionRounds: 2,
  /** Date the current terms took effect. */
  termsUpdated: "10 December 2026",
} as const;

export const price = (n: number) => `${currency}${n.toLocaleString("en-US")}`;

/** What the free website itself includes. Icons are lucide names, mapped on the page. */
export const included = [
  { icon: "layout", title: "A one-page website", body: "Your logo, photos, services, hours and prices, in one clean page." },
  { icon: "mail", title: "A contact form", body: "Customers message you from the page. It lands in your email." },
  { icon: "phone", title: "Made for phones", body: "Tap to call, tap for WhatsApp, tap for directions." },
  { icon: "search", title: "Ready for Google", body: "Set up so people searching for you can find you." },
] as const;

/** What the monthly fee covers. */
export const monthlyIncludes = [
  "Fast, secure hosting",
  "SSL padlock included",
  `${offer.supportHours} hour of changes every month`,
  "A local team you can call",
];

/** The optional setup package. */
export const setupIncludes = [
  "Domain name, like yourbusiness.ky",
  "Email, like hello@yourbusiness.ky",
  "Google Maps and Google Analytics",
  "Google Ads account, ready to run",
  "Facebook and Instagram setup",
];

/** Free build: what the website price card lists. */
export const buildIncludes = ["Designed around your business", "One page plus a contact form", "Built from scratch, not a template", `${offer.revisionRounds} rounds of changes before launch`];

/** Priced separately, quoted before any work starts. */
export const notIncluded = ["Extra pages", "Online payments", "Bookings and shops", "Integrations", "Extra support time", "Domain, email and ad fees"];

export const steps = [
  { title: "Apply", body: "Two minutes, right here." },
  { title: "We talk", body: "A quick call about your business." },
  { title: "We build", body: "Send your logo, photos and words." },
  { title: "You go live", body: "Billing starts on launch day." },
];

export const faqs = [
  {
    q: "Is it really free?",
    a: `Yes. We design and build your one-page site, with a contact form, at no cost. You pay ${price(offer.monthly)} a month for hosting and support, starting the day your site goes live.`,
  },
  {
    q: "What's the catch?",
    a: "There are three. Your site has a small “Designed by Austech” credit at the bottom, we may show it in our own marketing, and we keep ownership of the code. You own your content, your logo and your domain.",
  },
  {
    q: "What can I change with my monthly hour?",
    a: "Small updates: a new photo, new prices, different opening hours, a line of text. Bigger changes or new pages are quoted separately before we start.",
  },
  {
    q: "Do I need the setup package?",
    a: `No, it's optional. It's for businesses that want us to set up everything around the site too: domain, email, Google Maps, Analytics, Ads and social media. It's a one-time ${price(offer.setup)}.`,
  },
  {
    q: "Can I take online payments or bookings?",
    a: "Yes, but payment, booking and shop pages aren't part of the free page. Tell us what you need and we'll quote it.",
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
  setup: [
    { value: "yes", label: `Yes, include the ${price(offer.setup)} setup` },
    { value: "maybe", label: "Maybe, tell me more" },
    { value: "no", label: "No, just the website" },
  ],
  islands: ["Grand Cayman", "Cayman Brac", "Little Cayman"],
} as const;
