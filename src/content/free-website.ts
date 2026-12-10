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
  /** Minimum number of months a client keeps hosting after launch. */
  minimumMonths: 12,
  /** Rounds of changes before launch. */
  revisionRounds: 2,
  /** Date the current terms took effect. */
  termsUpdated: "10 December 2026",
} as const;

export const price = (n: number) => `${currency}${n.toLocaleString("en-US")}`;

/** What the free website itself includes. */
export const included = [
  { title: "A one-page website", body: "A modern, fast, mobile-friendly page with your logo, photos, services, hours and contact details." },
  { title: "Designed and built by us", body: "We write the layout around your business and build it from scratch, not from a drag-and-drop template." },
  { title: "A contact form", body: "Customers can message you from the page, and it lands straight in your email. Plus tap-to-call, WhatsApp and a map." },
  { title: "Ready for Google", body: "Page titles, descriptions and the basics search engines look for, so customers can find you." },
];

/** What the monthly fee covers. */
export const monthlyIncludes = [
  "Hosting on fast, secure servers",
  "An SSL certificate (the padlock in the address bar)",
  `${offer.supportHours} hour of changes every month, like swapping a photo or updating your hours or prices`,
  "A local team in Cayman you can call or email",
];

/** The optional setup package. */
export const setupIncludes = [
  "Your domain name (yourbusiness.ky or .com) registered and connected",
  "Custom email, like hello@yourbusiness.ky",
  "Google Business Profile, so you show up on Google Maps",
  "Google Analytics, so you can see who visits",
  "Your Google Ads account set up and ready to run",
  "Help setting up your Facebook and Instagram pages",
];

/** Priced separately, quoted before any work starts. */
export const notIncluded = [
  "Extra pages, and forms beyond the contact form",
  "Online payments, booking and shop pages",
  "Integrations with other systems",
  "Support beyond your monthly hour",
  "Third-party fees: domain registration, email subscriptions and ad spend",
];

export const steps = [
  { title: "Apply", body: "Tell us about your business. It takes about two minutes." },
  { title: "We talk", body: "We call you to go over what you need and confirm the site is a good fit." },
  { title: "We build", body: "You send your logo, photos and words, and we design and build the page." },
  { title: "You go live", body: "You review it, we make your changes, and your site goes live. Billing starts at launch." },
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
    a: `A minimum of ${offer.minimumMonths} months from launch, then month to month. After that you can cancel with 30 days' notice.`,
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
