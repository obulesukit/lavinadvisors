// scripts/routes.js
const SITE_URL = "https://lavinadvisors.in";

const pages = [
  // Core Pages
  {
    path: "/",
    title: "Lavin Advisors | Accounting, Auditing, IT & Digital Marketing Services",
    description: "End-to-end accounting outsourcing, auditing, ERP software, digital marketing, and finance training services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/about",
    title: "About Lavin Advisors | Global Finance, IT & Training Experts",
    description: "Learn about Lavin Advisors, delivering accounting, auditing, HR, software, and practical finance training solutions globally."
  },
  {
    path: "/contact",
    title: "Contact Lavin Advisors | Hyderabad & Global Offices",
    description: "Get in touch with Lavin Advisors for accounting outsourcing, auditing, ERP implementation, digital marketing, and training inquiries."
  },

  // Digital Marketing Services
  {
    path: "/social-media-marketing",
    title: "Best Social Media Marketing Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best social media marketing & brand growth services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/seo",
    title: "Best SEO Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best SEO, technical audit & organic ranking services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/social-media-management",
    title: "Best Social Media Management Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best social media management & content scheduling services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/google-meta-ads",
    title: "Best Google & Meta Ads Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Google & Meta Ads PPC campaign management services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/content-marketing",
    title: "Best Content Marketing Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best content marketing, SEO writing & brand strategy services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/email-marketing",
    title: "Best Email Marketing Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best email marketing, drip campaign & lead nurturing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/influencer-marketing",
    title: "Best Influencer Marketing Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best influencer marketing, creator & brand campaign services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/automations",
    title: "Best Automations Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best automations, workflow & business process services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },

  // Training & Education Pages
  {
    path: "/finance-professional-development",
    title: "Best Finance Professional Development Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best finance professional development & skills training in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/corporate-accounting-training",
    title: "Best Corporate Accounting Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best corporate accounting training & team upskilling in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/job-oriented-accounting-training",
    title: "Best Job-Oriented Accounting Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best job-oriented accounting training & placement courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/accounts-training",
    title: "Best Accounts Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best accounts training, practical bookkeeping & ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/practical-accounting-training",
    title: "Best Practical Accounting Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best practical accounting training & hands-on ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/gst-accounting-training",
    title: "Best GST Accounting Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best GST accounting training & return filing courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/tally-accounting-training",
    title: "Best Tally Accounting Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Tally accounting training & TallyPrime courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/advanced-excel-training",
    title: "Best Advanced Excel Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Advanced Excel training & MIS reporting courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/sap-training",
    title: "Best SAP Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best SAP training, SAP FICO & S/4HANA courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/genisys-accounts-training",
    title: "Best Genisys Accounts Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Genisys accounts training & retail ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/odoo-accounts-training",
    title: "Best Odoo Accounts Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Odoo accounts training & Odoo ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/opticon-accounts-training",
    title: "Best Opticon Accounts Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Opticon accounts training & Opticon ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/quickbooks-accounts-training",
    title: "Best QuickBooks Accounts Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best QuickBooks accounts training & bookkeeping courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/focus-accounts-training",
    title: "Best Focus Accounts Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Focus accounts training & Focus ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  },
  {
    path: "/fusil-accounts-training",
    title: "Best Fusil Accounts Training Services in Hyderabad & Global | Lavin Advisors",
    description: "Lavin Advisors offers the best Fusil accounts training & Fusil ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
  }
  // Add your remaining Accounting, Auditing, HR, and Software routes here
];

module.exports = { SITE_URL, pages };