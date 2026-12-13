import { productNames } from "./site";
import type { Project } from "./types";

/**
 * Case studies. Copy is written from what we know of each engagement —
 * have clients review it before launch. Only add `metric` values to
 * impact items when the figure is real and approved.
 */
export const projects: Project[] = [
  {
    slug: "fuel-up",
    card: { title: "Fuel accounts for stations", line: "Fuel Up" },
    name: productNames.fuelup,
    client: "Fuel retail", // PLACEHOLDER — client name if approved for publication
    tagline: "A fuel management platform that runs a station network's credit customers, from the pump to the monthly statement.",
    summary:
      "One system for a fuel retailer's account customers: fills recorded at the pump, approved at the till, invoiced automatically and visible to the customer online.",
    sector: "Energy & retail",
    services: ["bespoke-software", "business-apps", "integrations"],
    platforms: ["Web app", "Tablet & mobile", "Works offline at the pump"],
    accent: "fuel",
    status: "live",
    featured: true,
    order: 1,
    hero: {
      screenshot: "/work/fuel-up/operator-desktop.jpg",
      alt: "Fuel Up operator console with today's sales, month-to-date revenue, outstanding balances and a 30-day revenue chart",
      address: "app.fuelup.ky/app/admin",
      frame: "browser",
    },
    headline: { title: "Fuel on account,", accent: "from the pump to the statement." },
    glance: [
      { title: "5 portals", detail: "On one ledger" },
      { title: "Offline", detail: "Keeps working at the pump" },
      { title: "On approval", detail: "Invoices go out by themselves" },
      { title: "QuickBooks", detail: "Invoices out, payments back" },
    ],
    story: {
      title: "Follow one fill",
      intro: "One fill, from the pump to the customer's phone.",
      steps: [
        {
          label: "At the till",
          title: "The fill waits for the cashier",
          text: "The attendant records the fill at the pump. It lands on the cashier's screen, one tile per pump, ready to approve.",
          screen: {
            screenshot: "/work/fuel-up/cashier-desktop.jpg",
            alt: "Fuel Up cashier desk with four fills pending approval by pump number and a list of recent transactions",
            address: "app.fuelup.ky/app/cashier",
            frame: "browser",
          },
        },
        {
          label: "On approval",
          title: "The invoice writes itself",
          text: "Approved fills become invoices on their own, each with a PDF copy. Statements go out to every account in one send.",
          screen: {
            screenshot: "/work/fuel-up/invoices-desktop.jpg",
            alt: "Fuel Up customer invoices with the account balance, unpaid total and a list of issued and paid invoices",
            address: "app.fuelup.ky/app/customer/invoices",
            frame: "browser",
          },
        },
        {
          label: "In the office",
          title: "Every station, live",
          text: "The operator sees sales, revenue by fuel grade and who owes what across every station, as it happens.",
          screen: {
            screenshot: "/work/fuel-up/operator-desktop.jpg",
            alt: "Fuel Up operator console with today's sales, month-to-date revenue, outstanding balances and a 30-day revenue chart",
            address: "app.fuelup.ky/app/admin",
            frame: "browser",
          },
        },
        {
          label: "The customer",
          title: "They see it all themselves",
          text: "Balance, credit left, fills and invoices are online, so there's no need to call the office.",
          screen: {
            screenshot: "/work/fuel-up/customer-desktop.jpg",
            alt: "Fuel Up customer portal showing account balance, available credit, active vehicles and drivers, and a six-month activity chart",
            address: "app.fuelup.ky/app/customer",
            frame: "browser",
          },
        },
        {
          label: "On their phone",
          title: "Any phone, no app",
          text: "Customers check their balance and available credit from any phone, with nothing to download.",
          screen: {
            screenshot: "/work/fuel-up/customer-mobile.jpg",
            alt: "Fuel Up customer portal on a phone showing account balance and available credit",
            frame: "phone",
          },
        },
      ],
    },
    challenge: {
      intro: "Selling fuel on account ran on paper slips and month-end spreadsheets.",
      points: [
        { problem: "Fills written on paper, then re-keyed", fix: "Fills logged once, at the pump" },
        { problem: "No quick check on a driver or account at the till", fix: "Driver and limit checked in seconds" },
        { problem: "Invoices and statements built by hand every month", fix: "Invoices go out on their own" },
        { problem: "Customers couldn't see what they owed", fix: "Balances live in their own portal" },
      ],
    },
    solution: {
      intro: "Five portals, one ledger.",
      features: [
        { title: "Pump app", description: "Works offline, syncs when it's back" },
        { title: "Cashier desk", description: "Approve fills by pump number" },
        { title: "Customer portal", description: "Balance, fills and invoices online" },
        { title: "Drivers & limits", description: "Customers set their own spending limits" },
        { title: "Automatic invoices", description: "Sent as soon as a fill is approved" },
        { title: "Operator console", description: "Sales and balances at every station" },
        { title: "Mobile deliveries", description: "The truck records fills on site" },
        { title: "QuickBooks", description: "Invoices out, payments back" },
      ],
    },
    gallery: [
      {
        screenshot: "/work/fuel-up/customer-desktop.jpg",
        alt: "Fuel Up customer portal showing account balance, available credit, active vehicles and drivers, and a six-month activity chart",
        address: "app.fuelup.ky/app/customer",
        frame: "browser",
        caption: "Customer portal: balance, available credit and six months of activity at a glance.",
      },
      {
        screenshot: "/work/fuel-up/invoices-desktop.jpg",
        alt: "Fuel Up customer invoices with the account balance, unpaid total and a list of issued and paid invoices",
        address: "app.fuelup.ky/app/customer/invoices",
        frame: "browser",
        caption: "Invoices: every bill, its status and a PDF copy, always up to date.",
      },
      {
        screenshot: "/work/fuel-up/cashier-desktop.jpg",
        alt: "Fuel Up cashier desk with four fills pending approval by pump number and a list of recent transactions",
        address: "app.fuelup.ky/app/cashier",
        frame: "browser",
        caption: "Cashier desk: fills from the pumps wait here for approval, one tile per pump.",
      },
      {
        screenshot: "/work/fuel-up/customer-mobile.jpg",
        alt: "Fuel Up customer portal on a phone showing account balance and available credit",
        frame: "phone",
        caption: "Customers check their balance and available credit from any phone.",
      },
    ],
    impact: {
      intro: "One record, from the pump to the statement.",
      items: [
        { title: "No re-keying", description: "A fill is entered once, at the pump." },
        { title: "Fewer calls", description: "Customers check balances and invoices themselves." },
        { title: "A live credit book", description: "Balances at every station, as they happen." },
      ],
    },
    productSlug: "fuel-up",
  },
  {
    slug: "furniture-inventory",
    card: { title: "Inventory for a furniture store" },
    name: "Furniture Store Inventory Management",
    client: "Home furnishings retailer",
    tagline:
      "Incoming stock, preorders and a warehouse portal for a Cayman home store, so customers can buy what's still on the water.",
    summary:
      "Inventory software for a Grand Cayman home store: sell stock while it's still on the water, track every shipment and run the warehouse from an iPad.",
    sector: "Home furnishings retail",
    services: ["bespoke-software", "integrations"],
    platforms: ["Shopify app", "Warehouse portal", "Mobile web"],
    accent: "accent",
    status: "live",
    featured: false,
    order: 2,
    hero: {
      screenshot: "/work/furniture-inventory/ipad-product.jpg",
      alt: "Warehouse portal on an iPad: a product's stock on island, incoming and committed, and the warehouse bays it sits in",
      frame: "tablet",
    },
    headline: { title: "Stock that sells", accent: "before it lands." },
    glance: [
      { title: "Preorders", detail: "Sell stock that's still at sea" },
      { title: "One count", detail: "On island, incoming and promised, side by side" },
      { title: "iPad receiving", detail: "Deliveries checked against the order" },
      { title: "Shopify", detail: "Stock kept in step with the store" },
    ],
    challenge: {
      intro: "Stock spends a month at sea, and couldn't be sold until it landed.",
      points: [
        { problem: "Incoming stock was invisible to customers", fix: "Preorders open before it lands" },
        { problem: "No one count of on island, incoming and sold", fix: "Every count side by side" },
        { problem: "Orders, shipments and invoices in separate places", fix: "Orders to receiving in one place" },
        { problem: "Finding stock relied on memory and paper", fix: "Every item tied to its bay" },
      ],
    },
    solution: {
      intro: "A Shopify app for buying, and an iPad portal for the warehouse.",
      features: [
        { title: "Sell before it lands", description: "Preorders with arrival dates" },
        { title: "On island vs incoming", description: "Every count side by side" },
        { title: "Purchase orders", description: "From draft to fully received" },
        { title: "Landed cost", description: "Freight and duty in every margin" },
        { title: "Receiving", description: "Count deliveries on an iPad" },
        { title: "Locations", description: "Every item tied to its bay" },
        { title: "Orders to pick", description: "What to pull and where it is" },
        { title: "Shopify sync", description: "Store and warehouse always agree" },
      ],
    },
    gallery: [
      {
        screenshot: "/work/furniture-inventory/ipad-po-list.jpg",
        alt: "Warehouse portal on an iPad: purchase orders with draft and confirmed orders, line and unit counts and expected arrival dates",
        frame: "tablet",
        title: "Purchase orders",
        caption: "Every order, what's in it and when it lands.",
      },
      {
        screenshot: "/work/furniture-inventory/desktop-po.jpg",
        alt: "A purchase order in the desktop view, with costs, landed costs, notes and supplier details beside the lines",
        address: "Warehouse · Purchase order",
        frame: "browser",
        title: "Desk or phone",
        caption: "The same order on a desk or a phone.",
        companion: {
          screenshot: "/work/furniture-inventory/phone-po.jpg",
          alt: "The same purchase order on a phone",
          frame: "phone",
        },
      },
      {
        screenshot: "/work/furniture-inventory/ipad-receive.jpg",
        alt: "Receiving a shipment on an iPad: expected and received counts per line, with location, damaged and photo options",
        frame: "tablet",
        title: "Receiving",
        caption: "Count it, photo it and put it away, on the iPad.",
      },
      {
        screenshot: "/work/furniture-inventory/phone-product.jpg",
        alt: "Warehouse portal on a phone showing a product's stock on island and incoming, and its warehouse location",
        frame: "phone",
        caption: "Stock and location, from any phone.",
      },
    ],
    impact: {
      intro: "Sales start when the order is placed, not when the boat lands.",
      items: [
        { title: "Sales don't wait", description: "Customers preorder weeks ahead." },
        { title: "One answer", description: "Staff know exactly what's available." },
        { title: "Easy to find", description: "Every item has a location." },
      ],
    },
    seo: {
      title: "Furniture store inventory management case study",
      description:
        "Incoming stock, preorders and a warehouse portal for a Cayman home store, so customers can buy products that are still on their way to the island.",
    },
  },
  {
    slug: "boat-charter-website",
    card: { title: "Website for a boat charter" },
    name: "Boat Charter Website",
    client: "Private yacht charter", // anonymised at the client's request
    tagline:
      "A website for a private luxury catamaran charter in Grand Cayman, with video-led design, live sandbar conditions and online booking.",
    summary:
      "A website for a private luxury catamaran in Grand Cayman: drone video up front, live sandbar conditions and booking on the page.",
    sector: "Luxury yacht charters",
    services: ["websites", "integrations"],
    platforms: ["Website", "Mobile web", "Page editor"],
    accent: "sea",
    status: "live",
    // A website example: shown on the Work page and the Modern websites card, not in home page Selected work.
    featured: false,
    order: 2,
    hero: {
      screenshot: "/work/19-north/desktop.jpg",
      alt: "Charter home page: drone video of the catamaran with live water, weather, rain and air readings for Stingray City",
      address: "Charter website",
      frame: "browser",
    },
    headline: { title: "The boat up front,", accent: "booking built in." },
    glance: [
      { title: "Drone video", detail: "Leads every page" },
      { title: "Live sandbar", detail: "Conditions at Stingray City" },
      { title: "Book online", detail: "Peek checkout on the site" },
      { title: "Owner-edited", detail: "Pages changed without us" },
    ],
    challenge: {
      intro: "A private charter that needed to stand apart from the tour boats.",
      points: [
        { problem: "Most charter sites read like ticketed tours", fix: "Drone video puts the boat first" },
        { problem: "The owners wanted to edit it without a developer", fix: "A page editor they run themselves" },
      ],
    },
    solution: {
      intro: "A video-led site the owners run themselves.",
      features: [
        { title: "Video headers", description: "Drone footage of the boat on every page" },
        { title: "Live sandbar", description: "Water, wind and weather at Stingray City" },
        { title: "Peek booking", description: "Book and pay without leaving the site" },
        { title: "Gallery", description: "Photos and video of the yacht" },
        { title: "Q&A", description: "Edited by the owners" },
        { title: "Page editor", description: "Change words and photos, no code" },
        { title: "Email alerts", description: "A branded email for every enquiry" },
        { title: "Analytics", description: "See where guests come from" },
      ],
    },
    gallery: [
      {
        screenshot: "/work/19-north/boat-desktop.jpg",
        alt: "Yacht section over drone video of the catamaran, with length, cabins, kitchen, jetski, crew and power",
        address: "Charter website · The yacht",
        frame: "browser",
        title: "Meet the yacht",
        caption: "Video of the boat, with the numbers guests ask about.",
      },
      {
        screenshot: "/work/19-north/page-editor-hd.jpg",
        alt: "Page editor with the home page open",
        address: "Charter website · Page editor",
        frame: "browser",
        title: "Page editor",
        caption: "The owners change pages themselves and preview before publishing.",
      },
      {
        screenshot: "/work/19-north/email-crew.jpg",
        alt: "Branded email the owners receive when someone sends the contact form",
        address: "Mail · Contact enquiry from Hannah Reid",
        frame: "browser",
        title: "Email alerts",
        caption: "A branded email to the owners and the guest.",
      },
      {
        screenshot: "/work/19-north/home-mobile.jpg",
        alt: "Charter home page on a phone, with live sandbar conditions",
        frame: "phone",
        caption: "Live conditions and one-tap booking, on any phone.",
      },
    ],
    impact: {
      intro: "A site that sells the day, kept current by the owners.",
      items: [
        { title: "Feels bespoke", description: "The boat and the water, not a list of tours." },
        { title: "Book in one place", description: "From browsing to booked without leaving." },
        { title: "Theirs to run", description: "The owners update it themselves." },
      ],
    },
  },
  {
    slug: "swift-bank-reconciliation",
    card: { title: "Bookkeeping for Swift" },
    name: "Automated Bookkeeping",
    client: "Swift Auto Rentals",
    clientNamed: true,
    tagline:
      "Bank statements that categorise themselves, so Swift's books are done in minutes instead of an afternoon of typing.",
    summary:
      "Swift uploads a bank statement, and every line is categorised, matched and sent to Zoho, with no typing.",
    sector: "Vehicle rental & leasing",
    services: ["automation", "integrations", "bespoke-software"],
    platforms: ["Web app", "Zoho Books & Expense"],
    accent: "swift",
    status: "live",
    featured: true,
    order: 2,
    hero: { product: "swiftbooks", view: "review", frame: "browser" },
    headline: { title: "Bank statements", accent: "that sort themselves." },
    glance: [
      { title: "Seconds", detail: "To categorise a statement" },
      { title: "Per vehicle", detail: "Every cost on the right car" },
      { title: "Matched", detail: "Payments applied to invoices" },
      { title: "Zoho", detail: "Expenses and payments synced" },
    ],
    challenge: {
      intro: "Cayman banks don't connect to Zoho, so every line was typed in by hand.",
      points: [
        { problem: "Expenses written up one by one from vague bank memos", fix: "AI sorts each line, flags the unsure" },
        { problem: "Hours spent finding the supplier, account and vehicle", fix: "Supplier, account and plate filled in" },
        { problem: "Payments matched to invoices by eye", fix: "Deposits matched to invoices" },
        { problem: "No real cost per vehicle", fix: "Every cost tied to a plate" },
      ],
    },
    solution: {
      intro: "Upload a statement, check the exceptions, send it to Zoho.",
      features: [
        { title: "Any statement", description: "CSV or Excel, from any bank" },
        { title: "AI categories", description: "Unsure lines flagged for review" },
        { title: "Per vehicle", description: "Costs tied to the licence plate" },
        { title: "Matched deposits", description: "Payments applied to invoices" },
        { title: "Deposit refunds", description: "Kept off the expense report" },
        { title: "One click to Zoho", description: "Updates, never duplicates" },
      ],
    },
    gallery: [
      {
        product: "swiftbooks",
        view: "review",
        frame: "browser",
        title: "Review, don't retype",
        caption: "Every line arrives categorised. Only the amber ones need a person.",
      },
      {
        product: "swiftbooks",
        view: "credits",
        frame: "browser",
        title: "Payments matched to invoices",
        caption: "Deposits matched to invoices and applied in Zoho.",
      },
      {
        product: "swiftbooks",
        view: "report",
        frame: "browser",
        title: "Books done, with cost per vehicle",
        caption: "Sent to Zoho, with the cost of each vehicle.",
      },
    ],
    impact: {
      intro: "An afternoon of typing is now a short review.",
      items: [
        { title: "Minutes, not hours", description: "Staff only check the exceptions." },
        { title: "Cost per car", description: "Every cost on the right vehicle." },
        { title: "Typed once", description: "Payments recorded straight from the bank." },
      ],
    },
  },
  {
    slug: "roster",
    card: { title: "Payroll for commission teams", line: "Roster by Manage.ky" },
    name: productNames.people,
    client: "Austech product", // not shown; the screens use a made-up company and staff
    tagline:
      "Payroll and HR for teams paid on commission: sales reports in, commission and tips worked out, payslips out. Now Roster on manage.ky.",
    summary:
      "Payroll and HR for teams paid on commission: sales reports in, pay worked out, payslips out. Now Roster on manage.ky.",
    sector: "HR & payroll",
    services: ["business-apps", "automation", "integrations"],
    platforms: ["Web app", "Employee app", "Part of manage.ky"],
    accent: "people",
    status: "live",
    featured: false,
    order: 3,
    hero: {
      screenshot: "/work/roster/pay-run-desktop.jpg",
      alt: "Roster pay run for October with gross pay, deductions, net pay and employer cost, and a line for each person's pay",
      address: "manage.ky/payroll",
      frame: "browser",
    },
    headline: { title: "Payroll,", accent: "worked out for you." },
    glance: [
      { title: "Any pay", detail: "Salary, hourly, commission and tips" },
      { title: "Sales in", detail: "Commission worked out from the reports" },
      { title: "Leave", detail: "Balances, lieu days and a team calendar" },
      { title: "Any phone", detail: "Staff see pay, shifts and leave" },
    ],
    story: {
      title: "Follow one pay run",
      intro: "From the commission rules to a payslip.",
      steps: [
        {
          label: "The rules",
          title: "Put the commission rules in once",
          text: "Rates for services and products, a step up after a sales amount, day rates and how discounts count.",
          screen: {
            screenshot: "/work/roster/commission-plan-desktop.jpg",
            alt: "A commission plan: service commission at 15% rising to 18% after KYD 6,000, with day rate and discount options, and the people on the plan",
            address: "manage.ky/hr/policies",
            frame: "browser",
          },
        },
        {
          label: "The pay run",
          title: "Everyone's pay, worked out",
          text: "Drop in the sales reports. Each person's commission is worked out, with gross, deductions and take-home pay.",
          screen: {
            screenshot: "/work/roster/pay-run-desktop.jpg",
            alt: "Roster pay run for October with gross pay, deductions, net pay and employer cost, and a line for each person's pay",
            address: "manage.ky/payroll",
            frame: "browser",
          },
        },
        {
          label: "The payslip",
          title: "The working is on the payslip",
          text: "What was sold and the rate it earned, next to salary, tips, pension and health insurance.",
          screen: {
            screenshot: "/work/roster/payslip-desktop.jpg",
            alt: "A payslip in the pay run with salary, service and retail commission, tips, pension and health insurance",
            address: "manage.ky/payroll",
            frame: "browser",
          },
        },
        {
          label: "Their phone",
          title: "Staff see it themselves",
          text: "Their last pay, next shift and leave, from any phone.",
          screen: {
            screenshot: "/work/roster/portal-mobile.jpg",
            alt: "Employee app on a phone with the next shift, leave balances and last pay",
            frame: "phone",
          },
        },
      ],
    },
    challenge: {
      intro: "Commission was worked out by hand from sales reports every month.",
      points: [
        { problem: "Long sales reports, person by person", fix: "Drop in the reports, nothing typed" },
        { problem: "Discounts and free services needed their own rules", fix: "You decide what counts" },
        { problem: "Rates were hard to apply the same way every time", fix: "Rates set once, applied every time" },
        { problem: "Payslips, pension and bank transfers were separate jobs", fix: "Payslips and bank list in one go" },
      ],
    },
    solution: {
      intro: "One app for the whole pay cycle.",
      features: [
        { title: "Commission from sales", description: "Drop in reports, nothing typed" },
        { title: "Rates your way", description: "By service, product or person" },
        { title: "Sales steps", description: "A higher rate past a target" },
        { title: "Day rates", description: "Different rates on chosen days" },
        { title: "Discounts", description: "You decide what counts" },
        { title: "Tips", description: "Their own line on the payslip" },
        { title: "Payslips & bank", description: "Emailed in one go, bank list ready" },
        { title: "Leave & staff app", description: "Pay, shifts and leave on their phone" },
      ],
    },
    gallery: [
      {
        screenshot: "/work/roster/payslip-desktop.jpg",
        alt: "A payslip in the pay run with salary, service and retail commission, tips, pension and health insurance",
        address: "manage.ky/payroll",
        frame: "browser",
        title: "Commission, worked out",
        caption: "What was sold and the rate it earned, on the payslip.",
      },
      {
        screenshot: "/work/roster/commission-plan-desktop.jpg",
        alt: "A commission plan: service commission at 15% rising to 18% after KYD 6,000, with day rate and discount options, and the people on the plan",
        address: "manage.ky/hr/policies",
        frame: "browser",
        title: "Commission plans",
        caption: "Rates, steps, day rates and discounts, set once.",
      },
      {
        screenshot: "/work/roster/time-off-desktop.jpg",
        alt: "Time off calendar for October with vacation, a sick day and a birthday",
        address: "manage.ky/hr/calendar",
        frame: "browser",
        title: "Time off",
        caption: "Everyone's time off on one calendar.",
      },
      {
        screenshot: "/work/roster/overview-desktop.jpg",
        alt: "Roster overview with headcount, who's out this week, a month calendar and leave requests waiting for approval",
        address: "manage.ky/hr",
        frame: "browser",
        title: "The week at a glance",
        caption: "Who's out and what's waiting, when you sign in.",
      },
      {
        screenshot: "/work/roster/portal-mobile.jpg",
        alt: "Employee app on a phone with the next shift, leave balances and last pay",
        frame: "phone",
        caption: "Staff see their next shift, leave and last pay from any phone.",
      },
    ],
    impact: {
      intro: "Pay day is a review and an approval, not a spreadsheet.",
      items: [
        { title: "No sums", description: "Commission worked out the same way every time." },
        { title: "Pay they can follow", description: "Staff see the sales behind their pay." },
        { title: "One record", description: "Leave and pay in the same place." },
      ],
    },
    seo: {
      title: "Roster payroll and HR case study",
      description:
        "Payroll and HR built around commission: sales reports in, commission and tips worked out, payslips, leave and bank payments in one place. Now Roster on manage.ky.",
    },
    productSlug: "roster",
  },
  {
    slug: "swift-vehicle-tracking",
    card: { title: "Fleet tracking for Swift" },
    name: "Swift Fleet",
    client: "Swift", // Vehicle leasing & rental
    clientNamed: true,
    tagline: "A live vehicle tracking platform for a leasing and rental fleet.",
    summary:
      "A live map of Swift's whole fleet: where every vehicle is, how it's used and what needs attention.",
    sector: "Vehicle leasing & rental",
    services: ["bespoke-software", "integrations", "automation"],
    platforms: ["Web app", "Mobile web", "Telematics integration"],
    accent: "swift",
    status: "coming-soon",
    featured: true,
    order: 4,
    hero: { product: "swift", view: "map", frame: "browser" },
    challenge: {
      intro: "Finding a vehicle meant a separate portal, one car at a time.",
      points: [
        { problem: "No single view of the fleet", fix: "The whole fleet on one live map" },
        { problem: "Unusual activity spotted late", fix: "Geofence alerts the moment it happens" },
        { problem: "Mileage reports done by hand", fix: "Mileage reports build themselves" },
      ],
    },
    solution: {
      intro: "A map-first platform for the whole fleet.",
      features: [
        { title: "Live map", description: "Every vehicle, updating live" },
        { title: "Trip history", description: "Replay any route" },
        { title: "Geofences", description: "Alerts when a vehicle leaves an area" },
        { title: "Service reminders", description: "Based on mileage" },
        { title: "Lease details", description: "Who has it, on what terms" },
        { title: "Reports", description: "Usage and mileage, automatic" },
      ],
    },
    gallery: [
      { product: "swift", view: "map", frame: "browser", caption: "Live fleet map with status filters and vehicle list." },
      { product: "swift", view: "vehicle", frame: "browser", caption: "Vehicle detail: trip history, alerts, service and lease context in one place." },
      { product: "swift", view: "mobile", frame: "phone", caption: "Locate any vehicle from the yard or on the road." },
    ],
    impact: {
      intro: "From one-off lookups to a live picture of the fleet.",
      items: [
        { title: "One view", description: "Every vehicle in one place." },
        { title: "Early warnings", description: "Alerts before problems cost money." },
        { title: "No spreadsheets", description: "Reports ready when needed." },
      ],
    },
  },
  {
    slug: "relay",
    card: { title: "WhatsApp inbox for teams", line: "Relay" },
    name: productNames.relay,
    client: "Austech product",
    tagline: "A shared WhatsApp inbox so a whole team can serve customers from one business number.",
    summary:
      `${productNames.relay} lets a whole team answer customers from one WhatsApp business number.`,
    sector: "Customer communication",
    services: ["bespoke-software", "integrations"],
    platforms: ["Web app", "WhatsApp Business Platform"],
    accent: "relay",
    status: "coming-soon",
    featured: true,
    order: 5,
    hero: { product: "relay", view: "inbox", frame: "browser" },
    challenge: {
      intro: "A business WhatsApp number usually lives on one person's phone.",
      points: [
        { problem: "Only one person could reply", fix: "The whole team shares one inbox" },
        { problem: "No way to hand a chat over", fix: "Assign any chat in a click" },
        { problem: "History lost when a phone changed hands", fix: "History stays with the business" },
        { problem: "No view of response times", fix: "Response times at a glance" },
      ],
    },
    solution: {
      intro: "One shared WhatsApp inbox for the whole team.",
      features: [
        { title: "Shared inbox", description: "Every chat on your number" },
        { title: "Assignment", description: "Every chat has an owner" },
        { title: "Internal notes", description: "Talk privately beside the chat" },
        { title: "Quick replies", description: "Consistent answers, fast" },
        { title: "Customer history", description: "Stays with the business" },
        { title: "Team insights", description: "Response times and workload" },
      ],
    },
    gallery: [
      { product: "relay", view: "inbox", frame: "browser", caption: "Shared inbox with assignment, notes and customer context." },
      { product: "relay", view: "team", frame: "browser", caption: "Team overview: open conversations, response times and workload." },
      { product: "relay", view: "mobile", frame: "phone", caption: "Reply from anywhere, with the same shared inbox." },
    ],
    impact: {
      intro: "One phone becomes a team channel.",
      items: [
        { title: "No single point of failure", description: "Anyone can pick up a chat." },
        { title: "Clear ownership", description: "Nothing slips through." },
        { title: "A view for managers", description: "Workload at a glance." },
      ],
    },
    productSlug: "relay",
  },
];
