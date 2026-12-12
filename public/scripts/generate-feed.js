const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://lavinadvisors.in';

const routes = [
  '/',
  '/about-us',
  '/careers',
  '/contact-us',
  '/accounting-outsourcing',
  '/accounts-receivable-outsourcing',
  '/accounts-payable-outsourcing',
  '/bookkeeping-outsourcing',
  '/migrating-accounting-system',
  '/mis-reports-financial-reports',
  '/budgeting-and-forecasting-financial-reports',
  '/projections-financial-reports',
  '/internal-and-external-auditing',
  '/bank-reconciliation-auditing',
  '/intercompany-reconciliation-auditing',
  '/inventory-audit',
  '/payroll-management',
  '/manpower-management',
  '/constructions-and-real-estate',
  '/healthcare',
  '/manufacturing',
  '/retail',
  '/textiles-and-garments-pharmaceuticals',
  '/skincare',
  '/sap-accounting',
  '/ginesys-accounting',
  '/tally-accounting',
  '/quickbook-accounting',
  '/odoo-accounting',
  '/opticon-accounting',
  '/focus-accounting',
  '/fusil-accounting',
  '/accounts-training',
  '/practical-accounting-training',
  '/gst-training',
  '/tally-training',
  '/advanced-excel-training',
  '/sap-training',
  '/genisys-accounts-training',
  '/odoo-accounts-training',
  '/opticon-accounts-training',
  '/quickbooks-accounts-training',
  '/focus-accounts-training',
  '/fusil-accounts-training',
  '/finance-professional-development',
  '/corporate-accounting-training',
  '/job-oriented-accounting-courses',
  '/web-design-and-development',
  '/social-media-marketing',
  '/search-engine-optimization',
  '/social-media-management',
  '/google-and-meta-ads',
  '/automations',
  '/content-marketing',
  '/email-marketing',
  '/influencer-marketing',
  '/privacy-policy',
  '/terms-and-conditions'
];

const buildDate = new Date().toUTCString();

const itemsXml = routes
  .map((route) => {
    const title =
      route === '/'
        ? 'Lavin Advisors – Accounting, Auditing & IT Solutions'
        : route
            .replace('/', '')
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');

    return `  <item>
    <title>${title}</title>
    <link>${SITE_URL}${route}</link>
    <guid>${SITE_URL}${route}</guid>
    <pubDate>${buildDate}</pubDate>
  </item>`;
  })
  .join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Lavin Advisors Hyderabad</title>
  <link>${SITE_URL}</link>
  <description>Accounting, Auditing, ERP Training &amp; IT Solutions in Hyderabad</description>
  <lastBuildDate>${buildDate}</lastBuildDate>
${itemsXml}
</channel>
</rss>`;

const publicDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, 'feed.xml'), rssXml, 'utf8');
console.log('Generated public/feed.xml successfully.');