export const clientProjects = [
  {
    slug: "urban-wash",
    name: "Urban Wash",
    url: "https://www.urbanwash.co.in/",
    location: "Lucknow, Uttar Pradesh, India",
    industry: "Doorstep car care",
    service: "Booking platform upgrade",
    duration: "About 8 weeks, October–December 2026",
    summary:
      "Drivers can now browse all 17 car care services before signing in. We upgraded WhatsApp login, booking confirmation and payment retries on Urban Wash’s existing platform.",
    challenge:
      "Urban Wash offers one-time detailing and monthly car cleaning at customers’ homes. Ahead of launch, customers had trouble signing in with WhatsApp, and cancelled payments could leave them unsure whether they had a booking.",
    deliverables: [
      {
        title: "Browsing and sign-in",
        text: "We opened the service catalogue to guests, refined the mobile layout and added WhatsApp one-time codes for registration and login.",
      },
      {
        title: "Bookings and payments",
        text: "We updated the booking steps for individual services and subscriptions. The server checks Razorpay payments before confirming a booking, and customers can retry after a cancellation or failure.",
      },
      {
        title: "Partner operations",
        text: "We improved job assignment and earnings tracking, corrected the admin and partner sign-in routes, and removed test records. We also simplified the partner URL and added a sitemap.",
      },
    ],
    outcome:
      "Guests can explore all 17 services, then sign in with a WhatsApp code. In Razorpay Test Mode, we verified cancellations, failed payments and successful retries. The system recorded each successful payment once.",
    status:
      "We deployed the updates to production. Final pre-launch checks are underway, with live payment testing pending client approval.",
    stack: ["React", "TypeScript", "Tailwind CSS", "TanStack Router", "Supabase", "PostgreSQL", "Razorpay", "WhatsApp API (Wapblaster)", "Capacitor", "Lovable", "GitHub"],
  },
  {
    slug: "deepmat-aagreh",
    name: "DEEPMAT AAGREH Services LLP",
    url: "https://deepmataagreh.com/",
    location: "Lucknow, Uttar Pradesh, India",
    industry: "Publishing, events and consulting",
    service: "WordPress design & development",
    summary:
      "We built a website where publishers, schools and businesses can explore past projects, preview AAGREH products and contact the team about a new brief.",
    challenge:
      "DEEPMAT AAGREH needed one place to show its printing and publishing work, book fairs, events and development consulting. The team also wanted to introduce its AAGREH range ahead of the online store launch.",
    deliverables: [
      {
        title: "A custom WordPress site",
        text: "We designed a responsive theme and built a content plugin. Dedicated pages explain each service, and a homepage video shows the printing process.",
      },
      {
        title: "From portfolio to enquiry",
        text: "A project gallery and leadership profiles introduce the work and the people behind it. Visitors can send a project brief through the enquiry form, WhatsApp or email.",
      },
      {
        title: "An early look at AAGREH",
        text: "We created a catalogue for upcoming sattu drinks, packaged drinking water and paper products. We also added an XML sitemap to help search engines discover the site.",
      },
    ],
    outcome:
      "The website is live. Visitors can compare services, view previous projects and send enquiries from a phone or desktop. We verified that search engines can access the key pages.",
    status:
      "Once the client finalises the product details, the next phase will add a WooCommerce store, shopping cart, checkout and online payments.",
    stack: ["WordPress", "Custom theme", "Custom plugin", "PHP", "HTML", "CSS", "JavaScript", "Hostinger"],
  },
];

export type ClientProject = (typeof clientProjects)[number];
