import React from 'react';
import { Helmet } from "react-helmet-async";

const OpticonAccountingExpertise = () => {
    const services = [
        { icon: '⚙️', title: 'Opticon Setup & Chart of Accounts', desc: 'End-to-end Opticon accounting configuration, Chart of Accounts structuring, tax master setup, and role-based user access controls.' },
        { icon: '📒', title: 'Outsourced Bookkeeping & Vouchers', desc: 'Daily recording and verification of sales invoices, purchase bills, debit/credit notes, receipts, payments, and journal entries in Opticon.' },
        { icon: '🧾', title: 'GST, e-Invoicing & Return Reconciliation', desc: 'Accurate GST tax mapping, IRN e-Invoicing, e-Way Bill compliance, GSTR-1/3B preparation, and automated GSTR-2B ITC matching.' },
        { icon: '📦', title: 'Inventory, Batch & Multi-Store Control', desc: 'Managing item masters, HSN codes, batch-wise expiry tracking, multi-godown stock transfers, and inventory-to-ledger valuation.' },
        { icon: '💳', title: 'Accounts Receivable & Payable Management', desc: 'Bill-by-bill customer and vendor reconciliation, credit limit tracking, aging schedules, and structured payment follow-ups.' },
        { icon: '🏦', title: 'Bank Reconciliation (BRS) & Cash Control', desc: 'Daily cashbook verification, multi-bank statement reconciliation, PDC tracking, and real-time working capital monitoring.' },
        { icon: '🚚', title: 'Data Migration & Legacy Cleanup', desc: 'Clean migration of opening balances, party ledgers, and stock masters from Tally, Excel, or legacy billing systems into Opticon.' },
        { icon: '📈', title: 'MIS Reporting & Year-End Finalization', desc: 'Store-wise profitability dashboards, Trial Balance scrutiny, P&L and Balance Sheet preparation, and complete statutory audit support.' },
    ];

    const benefits = [
        'Accurate month-end closing and real-time business profitability visibility', '100% statutory compliance with GST, TDS, e-Invoicing, and e-Way Bills', 'Zero-error bank reconciliations and tight daily cashbook controls',
        'Complete visibility over multi-store stock, batches, and expiry dates', 'Faster receivable collections through structured bill-by-bill aging tracking', 'Reduced back-office overhead with dedicated virtual Opticon accountants',
        'Audit-ready financial statements with clean supporting schedules', 'Eliminate ITC mismatches through regular GSTR-2B vs. books verification', 'Seamless synchronization between retail/wholesale billing and General Ledger',
        'Chartered Accountant-supervised financial governance for growing businesses'
    ];

    const whyChooseUs = [
        'Chartered Accountant-led accounting team paired with Opticon ERP specialists', 'Deep domain expertise across retail chains, wholesale distributors, and healthcare stores',
        'Proven workflows for high-volume daily billing and multi-location stock reconciliation', 'Strict compliance with Indian GST Council norms, HSN rules, and TDS provisions',
        'Fast, zero-data-loss migration and opening balance cleanup from legacy software', 'Actionable internal control checks to prevent billing leakages and stock shrinkage',
        'Dedicated virtual accounting desk with reliable turnaround and ongoing support', 'Customized MIS reports covering store-wise, brand-wise, and party-wise margins',
        'Flexible engagement models for Hyderabad businesses, PAN-India enterprises, and global clients', 'Hands-on guidance and workflow optimization for your in-house billing operators'
    ];

    const reportTypes = [
        'Opticon Chart of Accounts & GST Mapping Blueprint', 'GSTR-1, GSTR-3B & GSTR-2B ITC Reconciliation Summary', 'Multi-Location Stock & Batch Valuation Report', 'Bank Reconciliation (BRS) & Cash Flow Statement',
        'Aged Receivable & Vendor Payable Scorecard', 'Store-Wise & Category-Wise Profitability MIS', 'Opening Balance & Data Migration Audit Log', 'Year-End Trial Balance & Audit Finalization Pack'
    ];

    const industries = [
        'Retail Chains & Supermarkets', 'Wholesale & FMCG Distributors', 'Optical & Lifestyle Retail Stores', 'Pharmacies & Medical Distributors',
        'Healthcare Clinics & Diagnostic Centers', 'Consumer Electronics & Mobile Retailers', 'Textile, Apparel & Footwear Showrooms', 'Manufacturing & Assembly Units',
        'E-Commerce & Omnichannel Sellers', 'Hospitality, Food & Beverage Businesses', 'Logistics & Supply Chain Operators', 'Startups & Growing SMEs'
    ];

    return (
        <>
            <Helmet>
                <title>Best Opticon Accounting Software Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Opticon accounting software, ERP & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Opticon Accounting Software services, Best Opticon Accounting Software services, Opticon Accounting Software service in Hyderabad, Opticon Accounting Software service in India, Opticon Accounting Software service in USA, Opticon Accounting Software service in Australia, Opticon Accounting Software service in Dubai, Opticon Accounting Software service in UAE, Opticon Accounting Software service in KSA, Opticon Accounting Software service in Canada, Opticon Accounting Software service in UK, Opticon ERP Accounting Services Hyderabad, Opticon Construction and Project Accounting, Opticon Bookkeeping Outsourcing, Opticon GST Billing and Inventory Integration, Opticon Data Migration and Ledger Setup, Outsourced Opticon Accounting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/opticon-accounting-software" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Opticon Accounting Software Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Opticon accounting software services, Opticon ERP project and construction accounting, GST billing and inventory integration, data migration, and ledger reconciliation across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/opticon-accounting-software" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Opticon Accounting Software Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Opticon accounting software, ERP & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                     Opticon Accounting Software
                                </h1>
                                 
                                <p className="about-description mb-4 col-lg-9 fs-5 text-justify">
                                    Streamline your retail, wholesale, and enterprise finances with dedicated Opticon Accounting services. We handle Opticon configuration, daily bookkeeping, GST &amp; e-Invoicing compliance, multi-store inventory reconciliation, and accurate MIS reporting.
                                </p>
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {['Opticon Accounting', 'GST & e-Invoicing', 'Inventory & Batch Control', 'Bank Reconciliation', 'MIS & Finalization'].map((tag, index) => (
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
                                Explore Opticon Solutions
                            </a>
                        </div>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.jpg"
                            alt="Opticon Accounting Software Expertise and Bookkeeping Services"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Delivering Financial Accuracy &amp; Compliance with Opticon Accounting</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Fast-moving retail outlets, wholesale distributors, healthcare stores, and SMEs depend on Opticon for seamless billing, stock control, and accounting. Our Opticon Accounting Services in Hyderabad, across India, and globally keep your ledgers reconciled, compliant, and audit-ready.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From initial Chart of Accounts structuring and legacy data migration to daily voucher scrutiny, GSTR-2B ITC matching, multi-godown stock valuation, and year-end Balance Sheet finalization, our specialists manage your Opticon books with complete precision.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Opticon Accounting Expertise &amp; Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Opticon Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    📊 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Opticon Accounting Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Strategic Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Opticon Accounting Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Retailers, distributors, optical and pharmacy chains, and growing SMEs across Hyderabad rely on our Opticon specialists for accurate daily bookkeeping, GST return reconciliation, and inventory accounting.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India &amp; Global Opticon Accounting Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting multi-branch businesses across India and international clients with remote Opticon bookkeeping, centralized ledger consolidation, and dedicated virtual finance teams.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Sectors We Serve</h3>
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

export default OpticonAccountingExpertise;