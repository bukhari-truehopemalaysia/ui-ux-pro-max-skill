// Single source of truth for all copy, pricing, and structured content on
// the site. Transcribed directly from the WZMB business-context payload —
// edit here, not in the section components, when the business details change.

export const brand = {
  name: "WZMB Group",
  domain: "wzmb.my",
  tagline:
    "Malaysia's Digital Marketing Agency | Google Ads, Websites & Digital Growth for Malaysian Businesses.",
  valueProp:
    "Everything you need to grow online in one agency. Full Google stack, advanced WordPress, transparent reporting — direct from our agency to you.",
  location: "Kuala Lumpur, Malaysia",
  email: "support@wzmb.my",
  sla: "1-Day Response Time",
  whatsappNumberEnv: "NEXT_PUBLIC_WHATSAPP_NUMBER",
};

export const hero = {
  eyebrow: "Google Ads & Web Agency — Kuala Lumpur",
  headline: "Google Ads, Websites & Digital Growth for Malaysian Businesses.",
  subhead: brand.valueProp,
  primaryCta: "Book Free 15-Min Audit",
  secondaryCta: "WhatsApp Us",
};

export const problems = {
  heading: "Sound familiar?",
  subheading: "We've heard this before.",
  points: [
    {
      title: "Ad spend with no clear return",
      body: "You've paid an agency for Google Ads before and still can't tell what it actually bought you.",
    },
    {
      title: "A website that search engines ignore",
      body: "Your site looks fine, but it doesn't rank, doesn't load fast, and doesn't bring in leads.",
    },
    {
      title: "No time to learn digital marketing yourself",
      body: "You're running a business — not a marketing department. You need a partner, not another tool to learn.",
    },
  ],
};

export const differentiators = {
  heading: "Built differently.",
  subheading:
    "Unlike large agencies that hide technical talent behind account managers, here's what you actually get.",
  items: [
    {
      title: "Zero markup on ad spend",
      body: "Ad spend is paid directly to Google — zero markup, zero mystery. You pay us strictly for management expertise.",
    },
    {
      title: "Direct WhatsApp access",
      body: "Talk straight to the project lead working on your account — no ticketing systems, no layers of account managers.",
    },
    {
      title: "Month-to-month, no lock-in",
      body: "Cancel anytime with 14 days' notice. No penalty. No drama.",
    },
    {
      title: "Real, transparent reporting",
      body: "Real data, no cherry-picking, delivered reliably by the 5th of every month.",
    },
  ],
};

export const servicePillars = [
  {
    key: "google-ads",
    title: "Google Ads Management",
    body: "Search, Display, YouTube, Maps and Google My Business — with meticulous conversion tracking via Google Tag Manager and Analytics.",
  },
  {
    key: "wordpress",
    title: "WordPress Website Development",
    body: "Custom-coded builds from a 5-page site to full WooCommerce e-commerce. Speed-optimized, DNS, SSL, caching, fully mobile responsive. Delivered in 14–21 working days.",
  },
  {
    key: "reporting",
    title: "Transparent Monthly Reporting",
    body: "Real data, clear reports, no spin — delivered reliably by the 5th of every month.",
  },
];

export const sectors = [
  "Food & Beverage (restaurants, cafés, cloud kitchens)",
  "Medical & Wellness (dental, aesthetic, spas)",
  "Retail & E-commerce",
  "Automotive (dealerships, detailing)",
  "Professional Services (lawyers, accountants, consultants)",
];

export type PricingTier = {
  name: string;
  monthly: number;
  setup: number;
  mostPopular?: boolean;
  target: string;
  includes: string[];
};

export const coreTiers: PricingTier[] = [
  {
    name: "KICKSTART",
    monthly: 500,
    setup: 2500,
    target: "New businesses, local shops, clinics, salons, F&B",
    includes: [
      "5-page WordPress site",
      "Google My Business full setup",
      "Local Maps Ads",
      "1 month post-launch monitoring",
      "Monthly reporting",
    ],
  },
  {
    name: "GROW",
    monthly: 1200,
    setup: 5100,
    mostPopular: true,
    target: "Established SMEs requiring consistent lead generation",
    includes: [
      "10-page WordPress site (WooCommerce optional)",
      "Google Search & Display Ads (remarketing)",
      "GMB / Maps optimization",
      "Google Analytics & Tag Manager",
      "Priority reporting",
    ],
  },
  {
    name: "DOMINATE",
    monthly: 2500,
    setup: 9000,
    target: "Brands scaling total digital market dominance",
    includes: [
      "Custom WordPress build (advanced caching/speed optimization)",
      "Full Google stack (Search, Display, YouTube, Maps)",
      "YouTube channel setup",
      "Priority support",
      "Monthly strategy calls",
    ],
  },
];

export type ScaleBundle = {
  name: string;
  monthly: number;
  target: string;
  includes: string[];
  bestValue?: boolean;
};

export const scaleBundles: ScaleBundle[] = [
  {
    name: "Starter Growth",
    monthly: 2499,
    target: "Small businesses beginning multi-channel digital journeys",
    includes: [
      "Basic SEO setup",
      "Google Ads management",
      "Social media management (2 posts/week)",
      "Monthly reporting",
    ],
  },
  {
    name: "Professional Scale",
    monthly: 4999,
    bestValue: true,
    target: "Comprehensive solution for aggressively growing SMEs",
    includes: [
      "Advanced SEO (on-page + off-page)",
      "Full ads strategy",
      "Social media management (4 posts/week)",
      "Weekly check-ins",
    ],
  },
  {
    name: "Enterprise Suite",
    monthly: 8999,
    target: "Custom-built strategy for large-scale corporate operations",
    includes: [
      "Full-stack marketing",
      "Dedicated content production",
      "Dedicated manager",
      "Custom CRM integrations",
    ],
  },
];

export type AddOn = {
  name: string;
  price: string;
};

export const addOns: AddOn[] = [
  { name: "SEO Optimization", price: "RM 1,500/mo" },
  { name: "Google Ads Only", price: "RM 1,200/mo" },
  { name: "Social Media Only", price: "RM 1,800/mo" },
  { name: "Web Design Only", price: "From RM 3,000" },
  { name: "Speed Optimization (one-time)", price: "RM 500" },
  { name: "Branding & Logo Design", price: "RM 800" },
  { name: "Professional Email Hosting", price: "RM 50/user/mo" },
];

export const process = {
  heading: "How it works",
  steps: [
    {
      title: "Choose",
      body: "Pick a package or mix services to match what your business actually needs.",
    },
    {
      title: "Consult",
      body: "Free 15-minute audit call to review your current setup.",
    },
    {
      title: "Secure",
      body: "Pay a 50% deposit to book your slot. Work begins within 24 hours.",
    },
    {
      title: "Launch",
      body: "Go live in 14–21 working days.",
    },
  ],
};

export const contact = {
  heading: "Ready to grow?",
  subheading:
    "Book a free 15-minute audit and see exactly where your ad spend and website are leaking leads.",
  formNote:
    "Tell us a bit about your business and we'll get back to you within 1 business day.",
};
