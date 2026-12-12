import React from 'react';
import { Helmet } from "react-helmet-async";

const SkincareClientele = () => {
    const services = [
        { icon: '🧴', title: 'Formulation BOM & Batch Costing', desc: 'Tracking active ingredient yields, essential oil ratios, primary/secondary packaging BOMs, and batch-wise manufacturing cost variances.' },
        { icon: '🛒', title: 'D2C & Beauty Marketplace Settlements', desc: 'Reconciling orders, RTO returns, commissions, shipping fees, and TCS/TDS across Shopify, Nykaa, Amazon, Flipkart, Myntra, and Purplle.' },
        { icon: '⏳', title: 'FEFO Batch, Expiry & Tester Stock Control', desc: 'Managing FEFO (First-Expired, First-Out) inventory, QC quarantine lots, near-expiry alerts, and promotional sample/tester write-offs.' },
        { icon: '🧾', title: 'Cosmetics GST, HSN & Export Refunds', desc: 'Navigating multi-slab skincare & cosmetic GST rates (18%/28%), e-Invoicing, e-Way Bills, GSTR-2B ITC matching, and global export LUT/IGST refunds.' },
        { icon: '📣', title: 'Influencer, Ad Spend & CAC Margin MIS', desc: 'Tracking Meta/Google ad budgets, creator/affiliate payouts with TDS compliance, PR gifting costs, and SKU-level contribution margins.' },
        { icon: '🔄', title: 'Third-Party OEM & White-Label Accounting', desc: 'Managing contract manufacturing agreements, outward/inward job-work challans (ITC-04), and bulk-to-retail SKU conversion tracking.' },
        { icon: '💆', title: 'Salon, Clinic & Retail POS Sync', desc: 'Daily reconciliation of flagship store POS, dermatology clinic billing, prepaid service packages, and payment gateway settlements.' },
        { icon: '⚙️', title: 'ERP & E-Commerce Stack Integration', desc: 'Connecting Shopify, Unicommerce, Shiprocket, Razorpay, and Stripe with TallyPrime, Odoo, Zoho Books, QuickBooks, or SAP.' },
    ];

    const benefits = [
        'True SKU-wise formulation, packaging, and landed cost visibility', 'Clean reconciliation of Nykaa, Amazon, and D2C website payouts', 'Airtight control over batch shelf-life, expiry, and PR sample stock',
        '100% compliance with skincare GST slabs, e-Invoicing, and TDS on creators', 'Real-time visibility into marketing CAC vs. net contribution margin', 'Faster GST LUT/IGST refund realizations for international D2C exports',
        'Seamless accounting for white-label and contract-manufactured SKUs', 'Zero unrecorded payment gateway, COD, or RTO settlement leakages', 'Audit-ready financial statements and stock valuation schedules',
        'Chartered Accountant-led virtual CFO governance for scaling beauty brands'
    ];

    const whyChooseUs = [
        'Chartered Accountants and D2C, Retail & FMCG Finance Specialists', 'Deep domain experience across skincare startups, cosmetic plants, and aesthetic clinics',
        'Hands-on integration of e-commerce OMS/WMS tools with Tally, Odoo, QuickBooks, and SAP', 'Specialized knowledge of GST on cosmetic HSN codes, free samples, and combo kits',
        'Proven marketplace reconciliation frameworks handling thousands of daily D2C orders', 'Strict FEFO batch tracking and physical stock audit protocols to curb expiry losses',
        'End-to-end TDS compliance (194C/194J) for influencer campaigns and digital agencies', 'Actionable channel-wise, SKU-wise, and cohort profitability MIS dashboards',
        'Dedicated support for Hyderabad beauty brands, PAN-India D2C labels, and global exporters', 'Transparent engagement models tailored for emerging D2C startups and established OEMs'
    ];

    const reportTypes = [
        'SKU-Wise Formulation & Packaging Cost Variance Sheet', 'D2C Website & Marketplace (Nykaa/Amazon) Settlement Pack', 'FEFO Batch, Expiry & Sample/Tester Stock Aging Log', 'Marketing CAC, Influencer Payout & Contribution Margin MIS',
        'Third-Party OEM / Job-Work & ITC-04 Reconciliation Summary', 'GSTR-1, GSTR-3B & GSTR-2B ITC Compliance Working File', 'Export LUT/IGST Refund & Multi-Currency D2C Ledger', 'Year-End Statutory & Inventory Audit Finalization Pack'
    ];

    const industries = [
        'D2C Skincare & Clean Beauty Brands', 'Cosmetics & Personal Care Manufacturers', 'Ayurvedic, Herbal & Organic Skincare Units', 'Dermatology, Cosmeceutical & Aesthetic Clinics',
        'Luxury Spa, Salon & Wellness Chains', 'Third-Party & Private-Label Skincare OEMs', 'Beauty Aggregators & Omnichannel Retailers', 'Haircare, Fragrance & Grooming Brands',
        'Skincare Ingredient & Essential Oil Formulators', 'Export-Oriented Beauty & Wellness Brands', 'Cosmetic Packaging & Bottle Suppliers', 'Subscription Box & Beauty E-Commerce Startups'
    ];

    return (
        <>
            <Helmet>
                <title>Best Skincare Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best skincare services, beauty accounting & inventory costing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Skincare services, Best Skincare services, Skincare service in Hyderabad, Skincare service in India, Skincare service in USA, Skincare service in Australia, Skincare service in Dubai, Skincare service in UAE, Skincare service in KSA, Skincare service in Canada, Skincare service in UK, Skincare and Cosmetics Accounting Services Hyderabad, Beauty Brand Bookkeeping Outsourcing, Batch and Expiry Inventory Valuation, Formulation and BOM Costing, D2C E-Commerce and Marketplace Reconciliation, Skincare GST and Regulatory Compliance, Salon and Clinic Financial Reporting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/skincare" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Skincare Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end skincare services, cosmetics accounting, batch and expiry inventory valuation, formulation costing, D2C marketplace reconciliation, and tax compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/skincare" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Skincare Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best skincare services, beauty accounting & inventory costing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta name="twitter:image" content="https://lavinadvisors.in/images/logo.png" />
            </Helmet>

            <div className="bg-dark text-white font-sans">
                {/* Hero Section */}
                <section className="about-us-section position-relative w-100 overflow-hidden">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-8 col-md-10">
                                <h1 className="about-title display-3 fw-bold mb-2">
                                    Skincare Services
                                </h1>
                                 
                                <p className="about-description mb-4 col-lg-9 fs-5 text-justify">
                                    Maximize SKU contribution margins, automate D2C &amp; marketplace settlements, and keep batch expiry inventory under tight control. We deliver specialized formulation costing, cosmetics GST compliance, and e-commerce accounting for skincare brands across Hyderabad, India, and global markets.
                                </p>
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {['D2C & Marketplace Sync', 'Formulation Costing', 'FEFO Expiry Control', 'Cosmetics GST', 'CAC & Margin MIS'].map((tag, index) => (
                                        <span key={index} className="badge-pill px-4 py-2 rounded-pill text-black border border-secondary bg-transparent">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Experience Badge */}
                            <div className="col-lg-4 d-none d-lg-flex justify-content-end align-items-center">
                                <div className="rotating-badge-wrapper position-relative d-flex justify-content-center align-items-center">
                                    <svg className="rotating-circle" viewBox="0 0 200 200" width="160" height="160">
                                        <path
                                            id="textPath"
                                            fill="none"
                                            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                                        />
                                        <text fill="#000" fontSize="13.5" letterSpacing="3px">
                                            <textPath href="#textPath" startOffset="0%">
                                                YEARS OF EXPERIENCE - YEARS OF EXPERIENCE -
                                            </textPath>
                                        </text>
                                    </svg>
                                    <div className="position-absolute center-number display-5 fw-bold text-black">
                                        17+
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="text-center pt-3">
                            <a href="#services" className="btn btn-dark rounded-pill px-5 py-2 text-uppercase tracking-wider fw-semibold">
                                Explore Skincare Solutions
                            </a>
                        </div>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.jpg"
                            alt="Skincare and Cosmetics Accounting, D2C Settlements and Financial Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Precision Unit Economics &amp; Compliance for Skincare &amp; Beauty Brands</h2>
                                <p className="fs-5 text-light opacity-75">
                                    High-growth skincare labels, cosmetic formulators, and aesthetic clinics juggle multi-channel D2C sales, marketplace deductions, short shelf-life batches, and heavy marketing spends. Our Skincare Accounting Services in Hyderabad, across India, and globally give founders complete clarity over net profitability.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From active ingredient &amp; packaging BOM costing and Nykaa/Amazon settlement reconciliations to FEFO expiry stock audits, influencer TDS compliance, and international export GST refunds, we keep your beauty business audit-ready and investor-grade.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Skincare &amp; Cosmetics Accounting Solutions</h2>
                            <div className="bg-warning mx-auto mt-2" style={{ width: '60px', height: '3px' }}></div>
                        </div>

                        <div className="row g-4">
                            {services.map((service, index) => (
                                <div className="col-md-6 col-lg-3" key={index}>
                                    <div className="card h-100 bg-dark text-white border-secondary p-3 rounded-4 shadow-sm">
                                        <div className="card-body d-flex flex-column">
                                            <div className="fs-1 mb-3">{service.icon}</div>
                                            <h5 className="card-title fw-bold mb-3">{service.title}</h5>
                                            <p className="card-text text-secondary fs-6 flex-grow-1">{service.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Key Deliverables Section */}
                <section className="py-5 bg-dark border-top border-bottom border-secondary">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Skincare &amp; Beauty Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🧴 {report}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Choose Us & Benefits Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Skincare Finance Experts?</h3>
                                <ul className="list-unstyled">
                                    {whyChooseUs.map((item, index) => (
                                        <li key={index} className="mb-3 d-flex align-items-center">
                                            <span className="badge bg-warning text-dark me-3 rounded-circle p-1">✓</span>
                                            <span className="fs-6 text-light">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Operational &amp; Financial Benefits</h3>
                                <div className="row g-3">
                                    {benefits.map((benefit, index) => (
                                        <div className="col-6" key={index}>
                                            <div className="p-3 border border-secondary rounded-3 bg-black text-center h-100 d-flex align-items-center justify-content-center">
                                                <span className="fs-6 text-light">{benefit}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Hyderabad & Pan-India / Global Coverage */}
                <section className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Skincare &amp; Clinic Accounting in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    D2C beauty startups, Ayurvedic formulators, dermatology clinics, and luxury salon chains across Hyderabad rely on our finance specialists for POS &amp; marketplace reconciliation, GST compliance, and batch inventory audits.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India D2C &amp; Global Beauty Export Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting omnichannel skincare brands across Mumbai, Bengaluru, Delhi NCR, Pune, and Ahmedabad alongside international beauty exporters selling in the US, UK, UAE, and Europe with multi-currency bookkeeping and virtual CFO governance.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Skincare &amp; Beauty Sectors We Serve</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {industries.map((industry, index) => (
                                <div key={index} className="px-4 py-2 border border-secondary rounded-pill bg-black text-light fs-6">
                                    {industry}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default SkincareClientele;