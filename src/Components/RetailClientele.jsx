import React from 'react';
import { Helmet } from "react-helmet-async";

const RetailClientele = () => {
    const services = [
        { icon: '🧾', title: 'Daily POS, Cash & Payment Gateway Sync', desc: 'Automated daily reconciliation of store POS sales against cash deposits, UPI, credit/debit card settlements, and payment gateway payouts.' },
        { icon: '📦', title: 'Multi-Store Inventory & Shrinkage Control', desc: 'Tracking SKU-level stock movements, inter-store transfers, barcode/batch aging, dead-stock analysis, and physical-to-book shrinkage audits.' },
        { icon: '🏛️', title: 'Retail GST, HSN & B2C/B2B Compliance', desc: 'Accurate multi-rate GST mapping, HSN summaries, B2C/B2B invoice segregation, e-Invoicing, e-Way Bills, and GSTR-2B ITC matching.' },
        { icon: '🤝', title: 'Vendor Rebates, Schemes & AP Management', desc: 'Managing high-volume supplier bills, trade discounts, volume rebates, display allowances, debit notes, and scheduled vendor payouts.' },
        { icon: '🛒', title: 'Omnichannel & Marketplace Settlements', desc: 'Reconciling orders, returns, commissions, shipping fees, and TCS/TDS deductions across Amazon, Flipkart, Myntra, Swiggy, and D2C webstores.' },
        { icon: '⚙️', title: 'Retail ERP & POS Integration (Ginesys, Odoo, Tally)', desc: 'Seamless integration of Ginesys, Opticon, Fusil, Odoo, TallyPrime, and SAP retail POS modules with your central General Ledger.' },
        { icon: '📊', title: 'Store-Wise P&L, CAM & Margin MIS', desc: 'Tracking store-level gross margins, mall CAM charges, revenue-share rentals, footfall-to-sales ratios, and branch profitability dashboards.' },
        { icon: '👷', title: 'Store Staff Payroll, Incentives & Audits', desc: 'Managing multi-shift store payroll, sales commission payouts, PF, ESIC, PT compliance, and surprise store cash/stock audits.' },
    ];

    const benefits = [
        'Zero unrecorded cash, UPI, or card settlement leakages across stores', 'Real-time store-wise profitability and gross margin visibility', 'Airtight control over inventory shrinkage, pilferage, and dead stock',
        '100% accuracy in multi-rate retail GST, HSN, and GSTR-2B filings', 'Full recovery of vendor volume rebates, schemes, and debit notes', 'Clean reconciliation of marketplace commissions, returns, and TCS',
        'Faster month-end closing across 5 to 500+ retail outlets', 'Audit-ready store cashbooks, stock registers, and statutory schedules', 'Accurate tracking of mall rentals, CAM, and revenue-share leases',
        'Chartered Accountant-led governance for scaling retail brands'
    ];

    const whyChooseUs = [
        'Chartered Accountants and Retail Finance Specialists with multi-chain experience', 'Hands-on mastery of retail ERPs including Ginesys, Opticon, Fusil, Odoo, Tally, and SAP',
        'Proven daily POS-to-bank reconciliation frameworks for high-transaction retail stores', 'Specialized expertise in multi-rate GST compliance, e-Way Bills, and e-commerce TCS',
        'Structured physical stock audit and cycle-count protocols to curb store shrinkage', 'Complete tracking of brand vendor schemes, markdowns, and credit notes',
        'Scalable back-office desk handling thousands of daily store vouchers effortlessly', 'Actionable store-wise, category-wise, and SKU-level profitability MIS reports',
        'Dedicated support for Hyderabad retail chains, PAN-India brands, and global retailers', 'Standard Operating Procedures (SOPs) and training for store cashiers and billing teams'
    ];

    const reportTypes = [
        'Daily POS vs. Cash, UPI & Card Settlement Log', 'Store-Wise Profit & Loss and Margin Scorecard', 'Multi-Store Inventory Shrinkage & Aging Report', 'Marketplace & Payment Gateway Reconciliation Pack',
        'GSTR-1, GSTR-3B & GSTR-2B ITC Reconciliation Summary', 'Vendor Rebate, Scheme & Debit Note Tracker', 'Store Rental, CAM & Lease Compliance Schedule', 'Year-End Physical Stock & Statutory Audit File'
    ];

    const industries = [
        'Supermarkets, Hypermarkets & Grocery Chains', 'Fashion, Apparel & Footwear Retail Brands', 'Pharmacies, Wellness & Optical Store Chains', 'Consumer Electronics & Mobile Retailers',
        'Jewelry, Watches & Luxury Lifestyle Boutiques', 'QSRs, Cafes, Bakeries & Cloud Kitchens', 'Home Decor, Furniture & Hardware Showrooms', 'Cosmetics, Beauty & Personal Care Stores',
        'D2C & Omnichannel E-Commerce Brands', 'Departmental Stores & Franchise Networks', 'Automotive Accessories & Spare Parts Outlets', 'Specialty Retail & Convenience Chains'
    ];

    return (
        <>
            <Helmet>
                <title>Best Retail Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best retail services, store accounting & POS reconciliation in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Retail services, Best Retail services, Retail service in Hyderabad, Retail service in India, Retail service in USA, Retail service in Australia, Retail service in Dubai, Retail service in UAE, Retail service in KSA, Retail service in Canada, Retail service in UK, Retail Accounting Services Hyderabad, Multi-Store and Franchise Accounting, POS and Payment Gateway Reconciliation, Retail Inventory and Shrinkage Management, E-Commerce and Omnichannel Accounting, Retail GST and Sales Tax Compliance, Store Profitability and Margin Analysis, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/retail" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Retail Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end retail services, multi-store accounting, POS and payment gateway reconciliation, inventory valuation, and tax compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/retail" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Retail Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best retail services, store accounting & POS reconciliation in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Retail services
                                </h1>
                                 
                                <p className="about-description mb-4 col-lg-9 fs-5 text-justify">
                                    Eliminate cash leakages, control multi-store inventory shrinkage, and track true store-level margins. We deliver specialized POS reconciliation, retail GST compliance, marketplace settlement tracking, and ERP accounting for retail chains across Hyderabad, India, and global markets.
                                </p>
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {['POS & Gateway Sync', 'Multi-Store Inventory', 'Retail GST & HSN', 'Store-Wise P&L', 'Omnichannel Accounting'].map((tag, index) => (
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
                                Explore Retail Solutions
                            </a>
                        </div>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.jpg"
                            alt="Retail Accounting, POS Reconciliation and Multi-Store Financial Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">High-Volume Financial Control for Multi-Store &amp; Omnichannel Retailers</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Retail businesses process thousands of daily POS transactions, split tender payments, vendor schemes, and inter-store stock transfers across multiple outlets. Our Retail Accounting Services in Hyderabad, across India, and globally ensure every rupee of sales and stock is accurately accounted for.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From daily cash, UPI, and card settlement matching to multi-rate GST compliance, e-commerce marketplace reconciliations, store-level P&amp;L statements, and physical stock audits, we give retail founders complete visibility to expand profitably.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Retail Accounting &amp; POS Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Retail Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🏪 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Retail Finance Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Retail Accounting in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supermarkets, fashion showrooms, pharmacy chains, QSRs, and mall retailers across Hyderabad rely on our retail finance specialists for daily POS reconciliation, GST compliance, and store stock audits.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India &amp; Global Omnichannel Retail Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting multi-state retail chains across India and global D2C/e-commerce brands with centralized store-wise P&amp;L consolidation, payment gateway reconciliation, and virtual CFO governance.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Retail Sectors We Serve</h3>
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

export default RetailClientele;