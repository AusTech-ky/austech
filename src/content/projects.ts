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
      "One system for a fuel retailer and its account customers: pump attendants record fills on a tablet, cashiers approve them at the till, invoices and statements go out automatically, and customers manage their own drivers, vehicles and limits online.",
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
      intro: "Customers fuel on credit. That meant paper slips at the pump, re-keying at the till and invoices pieced together at month-end.",
      points: [
        "Fills written down, then typed in again",
        "No quick check on a driver or account",
        "Invoices built by hand every month",
        "Customers couldn't see what they owed",
      ],
    },
    solution: {
      intro: "Five portals on one ledger, so staff and customers always see the same numbers.",
      features: [
        { title: "Pump app", description: "Works offline and syncs when the signal is back." },
        { title: "Cashier desk", description: "Fills wait by pump number for a quick approval." },
        { title: "Customer portal", description: "Balance, credit and invoices on any phone, no app." },
        { title: "Drivers & limits", description: "Customers set their own drivers, vehicles and limits." },
        { title: "Invoices on approval", description: "Approved fills become invoices and statements." },
        { title: "QuickBooks sync", description: "Invoices go out and payments come back." },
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
        { title: "No re-keying", description: "Captured once at the pump, billed untouched." },
        { title: "Fewer calls", description: "Customers check balances and invoices themselves." },
        { title: "A live credit book", description: "Sales and balances across every station, as they happen." },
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
      "Inventory management software for a home furnishings store in Grand Cayman. Stock that's still on its way to the island can be sold before it lands, purchase orders track every shipment from the supplier to the shelf, and the warehouse team receives deliveries and finds any item from their phones.",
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
    story: {
      title: "Follow one order",
      intro: "From the purchase order to the warehouse floor.",
      steps: [
        {
          label: "Ordering",
          title: "Every order, from draft to confirmed",
          text: "What's in it and when it should land, on an iPad.",
          screen: {
            screenshot: "/work/furniture-inventory/ipad-po-list.jpg",
            alt: "Warehouse portal on an iPad: purchase orders with draft and confirmed orders, line and unit counts and expected arrival dates",
            frame: "tablet",
          },
        },
        {
          label: "At the desk",
          title: "Costs and suppliers beside the lines",
          text: "Landed costs, notes and supplier details in one view.",
          screen: {
            screenshot: "/work/furniture-inventory/desktop-po.jpg",
            alt: "A purchase order in the desktop view, with costs, landed costs, notes and supplier details beside the lines",
            address: "Warehouse · Purchase order",
            frame: "browser",
          },
        },
        {
          label: "It lands",
          title: "Counted on an iPad",
          text: "Each line checked against the order, with damage and photos noted.",
          screen: {
            screenshot: "/work/furniture-inventory/ipad-receive.jpg",
            alt: "Receiving a shipment on an iPad: expected and received counts per line, with location, damaged and photo options",
            frame: "tablet",
          },
        },
        {
          label: "On the floor",
          title: "Found in seconds",
          text: "Stock and its bay, from any phone.",
          screen: {
            screenshot: "/work/furniture-inventory/phone-product.jpg",
            alt: "Warehouse portal on a phone showing a product's stock on island and incoming, and its warehouse location",
            frame: "phone",
          },
        },
      ],
    },
    challenge: {
      intro: "Almost everything comes in by sea, so stock spent a month or more on the water before anyone could buy it.",
      points: [
        "Incoming stock couldn't be sold",
        "No clear count of what's here, coming or promised",
        "Orders, shipments and invoices kept apart",
        "Finding stock relied on memory and paper",
      ],
    },
    solution: {
      intro: "A Shopify app for purchasing and a warehouse portal for iPads and phones, sharing one stock count.",
      features: [
        { title: "Sell before it lands", description: "Customers preorder incoming stock, with arrival dates." },
        { title: "One stock count", description: "On island, incoming and promised, side by side." },
        { title: "Purchase orders", description: "Shipments, costs and supplier invoices together." },
        { title: "Landed cost", description: "Freight and duty spread across each item." },
        { title: "iPad receiving", description: "Deliveries counted against the order, with photos." },
        { title: "Bay locations", description: "Every item tied to the spot it sits in." },
      ],
    },
    gallery: [
      {
        screenshot: "/work/furniture-inventory/ipad-po-list.jpg",
        alt: "Warehouse portal on an iPad: purchase orders with draft and confirmed orders, line and unit counts and expected arrival dates",
        frame: "tablet",
        title: "Purchase orders",
        caption: "The portal is built for an iPad on the warehouse floor: every order from draft to confirmed, with what's in it and when it's expected to land.",
      },
      {
        screenshot: "/work/furniture-inventory/desktop-po.jpg",
        alt: "A purchase order in the desktop view, with costs, landed costs, notes and supplier details beside the lines",
        address: "Warehouse · Purchase order",
        frame: "browser",
        title: "Desk or phone",
        caption: "The purchasing team switch to a desktop view with notes and supplier details alongside the order. The same order opens on a phone for a quick check away from the desk.",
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
        caption: "Deliveries are counted line by line against the order on an iPad, with damage, photos and a location recorded on the spot.",
      },
      {
        screenshot: "/work/furniture-inventory/phone-product.jpg",
        alt: "Warehouse portal on a phone showing a product's stock on island and incoming, and its warehouse location",
        frame: "phone",
        caption: "What's on island, what's incoming and which bay it's in, from any phone on the warehouse floor.",
      },
    ],
    impact: {
      intro: "Stock sells from the moment it's ordered.",
      items: [
        { title: "Sales don't wait for the boat", description: "Customers preorder weeks before it clears customs." },
        { title: "One answer to “do we have it?”", description: "Staff see what's here, coming and promised at once." },
        { title: "A warehouse anyone can use", description: "Every item has a place, so nothing gets searched for." },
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
      "The website for a private luxury catamaran charter in Grand Cayman. Drone video of the boat leads every page, live conditions come from the Stingray City sandbar, guests book a date through an embedded Peek checkout, and the owners edit the site themselves.",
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
    story: {
      title: "Inside the site",
      intro: "What guests see, and what the owners use.",
      steps: [
        {
          label: "The yacht",
          title: "The boat sells the day",
          text: "Drone video, with the numbers guests ask about.",
          screen: {
            screenshot: "/work/19-north/boat-desktop.jpg",
            alt: "Yacht section over drone video of the catamaran, with length, cabins, kitchen, jetski, crew and power",
            address: "Charter website · The yacht",
            frame: "browser",
          },
        },
        {
          label: "On a phone",
          title: "Conditions and booking, one tap away",
          text: "Live sandbar readings and booking on any phone.",
          screen: {
            screenshot: "/work/19-north/home-mobile.jpg",
            alt: "Charter home page on a phone, with live sandbar conditions",
            frame: "phone",
          },
        },
        {
          label: "Page editor",
          title: "The owners edit it themselves",
          text: "Drag in sections, change words and photos, preview, publish.",
          screen: {
            screenshot: "/work/19-north/page-editor-hd.jpg",
            alt: "Page editor with the home page open",
            address: "Charter website · Page editor",
            frame: "browser",
          },
        },
        {
          label: "Enquiries",
          title: "Every enquiry, emailed",
          text: "The owners and the guest both get a branded email.",
          screen: {
            screenshot: "/work/19-north/email-crew.jpg",
            alt: "Branded email the owners receive when someone sends the contact form",
            address: "Mail · Contact enquiry from Hannah Reid",
            frame: "browser",
          },
        },
      ],
    },
    challenge: {
      intro: "A private catamaran charter, one group at a time. It needed a site that sold that feeling, and one the owners could run themselves.",
      points: [
        "Most charter sites read like ticketed tours",
        "The owners wanted to edit pages without a developer",
      ],
    },
    solution: {
      intro: "A fast, video-led site with booking built in, run by the owners.",
      features: [
        { title: "Drone video", description: "The boat on the water leads every page." },
        { title: "Live sandbar", description: "Water, wind and weather at Stingray City." },
        { title: "Peek booking", description: "Pick a date and pay without leaving the site." },
        { title: "Page editor", description: "The owners change words, photos and sections." },
        { title: "Questions & answers", description: "Added and reordered from their dashboard." },
        { title: "Email alerts", description: "Branded emails to the owners and the guest." },
      ],
    },
    gallery: [
      {
        screenshot: "/work/19-north/boat-desktop.jpg",
        alt: "Yacht section over drone video of the catamaran, with length, cabins, kitchen, jetski, crew and power",
        address: "Charter website · The yacht",
        frame: "browser",
        title: "Meet the yacht",
        caption: "The yacht section opens on video of the boat itself, with the numbers guests ask about laid out underneath.",
      },
      {
        screenshot: "/work/19-north/page-editor-hd.jpg",
        alt: "Page editor with the home page open",
        address: "Charter website · Page editor",
        frame: "browser",
        title: "Page editor",
        caption: "The owners drag in sections and change wording, photos and video themselves, previewing on desktop, tablet and phone before they publish.",
      },
      {
        screenshot: "/work/19-north/email-crew.jpg",
        alt: "Branded email the owners receive when someone sends the contact form",
        address: "Mail · Contact enquiry from Hannah Reid",
        frame: "browser",
        title: "Email alerts",
        caption: "When someone gets in touch, the owners and the customer both get a branded email.",
      },
      {
        screenshot: "/work/19-north/home-mobile.jpg",
        alt: "Charter home page on a phone, with live sandbar conditions",
        frame: "phone",
        caption: "Live conditions and one-tap booking, on any phone.",
      },
    ],
    impact: {
      intro: "A private day on the water, sold the way the owners tell it.",
      items: [
        { title: "Bespoke, not a tour list", description: "Guests see the boat and a day planned around them." },
        { title: "Book without leaving", description: "From browsing to a confirmed date in one place." },
        { title: "Run by the owners", description: "They keep pages and answers current themselves." },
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
      "A bank processing tool for Swift Auto Rentals. Staff upload a bank statement, every transaction is categorised and matched to a supplier, a customer invoice or a vehicle, and the result goes straight into Zoho as expenses and payments.",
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
    story: {
      title: "Follow one statement",
      intro: "From the bank file to finished books.",
      steps: [
        {
          label: "Review",
          title: "Sorted before you look",
          text: "Every line arrives categorised. Only the amber ones need a person.",
          screen: { product: "swiftbooks", view: "review", frame: "browser" },
        },
        {
          label: "Payments",
          title: "Matched to invoices",
          text: "Deposits are matched and applied in Zoho Books in one go.",
          screen: { product: "swiftbooks", view: "credits", frame: "browser" },
        },
        {
          label: "Done",
          title: "Books done, cost per car included",
          text: "Sent to Zoho Expense with totals by account and vehicle.",
          screen: { product: "swiftbooks", view: "report", frame: "browser" },
        },
      ],
    },
    challenge: {
      intro: "Cayman banks don't connect to accounting software, so every line of every statement was typed in by hand.",
      points: [
        "Vague bank memos, written up one by one",
        "Hours finding the supplier, account and vehicle",
        "Payments matched to invoices by eye",
        "No real cost per car",
      ],
    },
    solution: {
      intro: "Upload a statement, check what's been sorted, send it to Zoho. All in one sitting.",
      features: [
        { title: "Any statement", description: "CSV or Excel, from any bank." },
        { title: "AI sorting", description: "Account and supplier for every line, unsure ones flagged." },
        { title: "Cost per vehicle", description: "Licensing, insurance and repairs on the right plate." },
        { title: "Payments matched", description: "Deposits applied to open invoices in Zoho Books." },
        { title: "Deposit refunds", description: "Spotted and kept off the expense report." },
        { title: "One click to Zoho", description: "Expenses sent as a report, never duplicated." },
      ],
    },
    gallery: [
      {
        product: "swiftbooks",
        view: "review",
        frame: "browser",
        title: "Review, don't retype",
        caption: "Every bank line arrives categorised, with its supplier, account and vehicle. Only the amber, low-confidence lines need a person.",
      },
      {
        product: "swiftbooks",
        view: "credits",
        frame: "browser",
        title: "Payments matched to invoices",
        caption: "Deposits are matched to open invoices and applied in Zoho Books in one go. Anything unclear is left for a quick pick.",
      },
      {
        product: "swiftbooks",
        view: "report",
        frame: "browser",
        title: "Books done, with cost per vehicle",
        caption: "The finished statement goes to Zoho Expense as a report, with totals by account, what each vehicle cost to run and which licence renewals are paid.",
      },
    ],
    impact: {
      intro: "An afternoon of typing is now a short review.",
      items: [
        { title: "Minutes, not hours", description: "Staff check the exceptions, not every line." },
        { title: "Every cost on the right car", description: "Fleet decisions use real numbers." },
        { title: "Payments recorded once", description: "Straight from the statement, nothing typed twice." },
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
      "A payroll and HR app for businesses that pay on salary, commission and tips. Sales reports go in and every person's commission comes out, by service, product or amount sold, with your own rules for discounts. Payslips, leave and bank payments are done in the same place. It's now Roster, part of manage.ky.",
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
      intro: "From the commission rules to a payslip on a phone.",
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
      intro: "Staff earn salary, commission and tips, so every month the sales reports went through a spreadsheet before anyone was paid.",
      points: [
        "Commission worked out by hand",
        "Discounts and free services needed their own rules",
        "Rates hard to apply the same way each time",
        "Payslips, pension and bank transfers were separate jobs",
      ],
    },
    solution: {
      intro: "One app for the whole pay cycle: sales in, pay checked, payslips out.",
      features: [
        { title: "Commission from sales", description: "Drop in the reports, commission comes out." },
        { title: "Rates your way", description: "By service, product or person." },
        { title: "Steps & day rates", description: "Higher rates past a target or on chosen days." },
        { title: "Discounts & tips", description: "Your rules for what counts, tips on their own line." },
        { title: "Payslips & bank files", description: "Emailed in one go, with a list for each bank." },
        { title: "Leave & staff app", description: "Leave, lieu days and payslips on any phone." },
      ],
    },
    gallery: [
      {
        screenshot: "/work/roster/payslip-desktop.jpg",
        alt: "A payslip in the pay run with salary, service and retail commission, tips, pension and health insurance",
        address: "manage.ky/payroll",
        frame: "browser",
        title: "Commission, worked out",
        caption: "Each payslip shows what was sold and the rate it earned, next to salary, tips, pension and health insurance.",
      },
      {
        screenshot: "/work/roster/commission-plan-desktop.jpg",
        alt: "A commission plan: service commission at 15% rising to 18% after KYD 6,000, with day rate and discount options, and the people on the plan",
        address: "manage.ky/hr/policies",
        frame: "browser",
        title: "Commission plans",
        caption: "Rates for services and products, steps that rise with sales, a different rate on some days, and how discounts count.",
      },
      {
        screenshot: "/work/roster/time-off-desktop.jpg",
        alt: "Time off calendar for October with vacation, a sick day and a birthday",
        address: "manage.ky/hr/calendar",
        frame: "browser",
        title: "Time off",
        caption: "Vacation, sick days and birthdays on one calendar, with requests approved in a click.",
      },
      {
        screenshot: "/work/roster/overview-desktop.jpg",
        alt: "Roster overview with headcount, who's out this week, a month calendar and leave requests waiting for approval",
        address: "manage.ky/hr",
        frame: "browser",
        title: "The week at a glance",
        caption: "Who's out, what's waiting for approval and whose work permit is due, as soon as you sign in.",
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
        { title: "Commission without the sums", description: "Worked out the same way, every time." },
        { title: "Pay people can follow", description: "Each payslip shows the sales behind it." },
        { title: "Pay and leave together", description: "One record per person, nothing typed twice." },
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
      "A real-time fleet platform for Swift, a vehicle leasing and rental company. It shows where every vehicle is, how it's being used and what needs attention, on a map the whole team can work from.",
    sector: "Vehicle leasing & rental",
    services: ["bespoke-software", "integrations", "automation"],
    platforms: ["Web app", "Mobile web", "Telematics integration"],
    accent: "swift",
    status: "coming-soon",
    featured: true,
    order: 4,
    hero: { product: "swift", view: "map", frame: "browser" },
    challenge: {
      intro:
        "Swift's fleet is its business. When vehicles are out on lease or rental, the team needs to know where they are, whether they're being used as agreed, and when they need attention. The information existed, but it was scattered and hard to act on.",
      points: [
        "Locating a vehicle meant logging into a separate tracking portal, one vehicle at a time",
        "No single view of which vehicles were moving, idle, parked or overdue for service",
        "Unusual activity, like after-hours movement or leaving an area, was spotted late, if at all",
        "Reporting on utilisation and mileage was manual and slow",
      ],
    },
    solution: {
      intro:
        "A fast, map-first web platform that shows the whole fleet live, with vehicle history, alerts and reporting one click away.",
      features: [
        { title: "Live fleet map", description: "Every vehicle's position and status, updating in real time, with filters for moving, idle and parked." },
        { title: "Trip history", description: "Replay any vehicle's routes, stops and mileage for any date range." },
        { title: "Geofences & alerts", description: "Define zones and rules; get notified when a vehicle leaves an area or moves out of hours." },
        { title: "Service scheduling", description: "Mileage-based service reminders keep maintenance ahead of breakdowns." },
        { title: "Lease & rental context", description: "See which customer has a vehicle and the terms of the agreement next to its live status." },
        { title: "Utilisation reports", description: "Usage and mileage reporting across the fleet, generated automatically." },
      ],
    },
    gallery: [
      { product: "swift", view: "map", frame: "browser", caption: "Live fleet map with status filters and vehicle list." },
      { product: "swift", view: "vehicle", frame: "browser", caption: "Vehicle detail: trip history, alerts, service and lease context in one place." },
      { product: "swift", view: "mobile", frame: "phone", caption: "Locate any vehicle from the yard or on the road." },
    ],
    impact: {
      intro:
        "Swift's team moved from reactive lookups to a live operational picture of the fleet.",
      items: [
        { title: "One view of the fleet", description: "Location, status and history for every vehicle in a single place instead of a vehicle-by-vehicle lookup." },
        { title: "Problems surfaced early", description: "Alerts flag unusual movement and upcoming service before they become costly." },
        { title: "Reporting without the spreadsheet", description: "Utilisation and mileage data is ready when it's needed." },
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
      `${productNames.relay} lets multiple team members manage one WhatsApp business number together, with shared conversations, assignments, internal notes and a full history, so customers get fast, consistent answers.`,
    sector: "Customer communication",
    services: ["bespoke-software", "integrations"],
    platforms: ["Web app", "WhatsApp Business Platform"],
    accent: "relay",
    status: "coming-soon",
    featured: true,
    order: 5,
    hero: { product: "relay", view: "inbox", frame: "browser" },
    challenge: {
      intro:
        "For many Caribbean businesses, WhatsApp is the customer service channel. But a WhatsApp number usually lives on one phone, in one person's pocket.",
      points: [
        "Only one person could reply, so messages waited when they were busy or off shift",
        "No way to hand a conversation to a colleague with the context intact",
        "Customer history disappeared when a phone was replaced or a staff member left",
        "Managers had no view of response times or unanswered chats",
      ],
    },
    solution: {
      intro:
        "A web app where the whole team works from one shared WhatsApp inbox, with clear ownership of every conversation.",
      features: [
        { title: "Shared team inbox", description: "Every conversation on your business number, visible to the people who need it." },
        { title: "Assignment & ownership", description: "Assign chats to teammates so customers always know someone's on it." },
        { title: "Internal notes", description: "Discuss a conversation privately with colleagues, right next to the customer thread." },
        { title: "Quick replies & labels", description: "Answer common questions consistently and organise conversations by topic or status." },
        { title: "Customer history", description: "Full history per contact that stays with the business, not someone's phone." },
        { title: "Team insights", description: "Response times, open conversations and workload across the team." },
      ],
    },
    gallery: [
      { product: "relay", view: "inbox", frame: "browser", caption: "Shared inbox with assignment, notes and customer context." },
      { product: "relay", view: "team", frame: "browser", caption: "Team overview: open conversations, response times and workload." },
      { product: "relay", view: "mobile", frame: "phone", caption: "Reply from anywhere, with the same shared inbox." },
    ],
    impact: {
      intro:
        `${productNames.relay} turns a single phone into a team channel, so customers get answers faster and the business keeps its own history.`,
      items: [
        { title: "No more single point of failure", description: "Any teammate can pick up a conversation, with full context." },
        { title: "Clear ownership", description: "Every chat has an owner and a status, so nothing slips through." },
        { title: "Visibility for managers", description: "See workload and response times without looking over anyone's shoulder." },
      ],
    },
    productSlug: "relay",
  },
];
