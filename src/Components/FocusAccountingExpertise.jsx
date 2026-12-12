import React from 'react';
import { Helmet } from "react-helmet-async";

const FocusAccountingExpertise = () => {
    const services = [
        { icon: '⚙️', title: 'Focus ERP Setup & Chart of Accounts', desc: 'End-to-end Focus 8, Focus 9 & Focus X accounting configuration, Chart of Accounts structuring, fiscal calendars, and role-based security controls.' },
        { icon: '📒', title: 'Outsourced Bookkeeping & Voucher Scrutiny', desc: 'Daily recording and verification of sales invoices, purchase bills, debit/credit notes, receipts, payments, and journal entries in Focus ERP.' },
        { icon: '🧾', title: 'GST, e-Invoicing & Global VAT Compliance', desc: 'Complete Indian GST mapping, IRN e-Invoicing, e-Way Bill generation, TDS compliance, GSTR-1/3B/2B matching, and GCC/UAE VAT reporting.' },
        { icon: '📦', title: 'Inventory, Warehouse & Costing Integration', desc: 'Real-time synchronization between multi-warehouse stock movements, batch/serial tracking, landed cost allocation, and General Ledger accounts.' },
        { icon: '💳', title: 'Accounts Receivable & Payable Control', desc: 'Bill-by-bill customer and vendor reconciliation, credit limit enforcement, aging schedules, and automated payment follow-up workflows.' },
        { icon: '🏦', title: 'Automated Bank Reconciliation (BRS)', desc: 'Multi-bank statement imports, auto-matching rules, PDC and cheque management, and real-time working capital cash flow monitoring.' },
        { icon: '📊', title: 'Cost-Center & Budget Variance Tracking', desc: 'Department, branch, and project-level cost allocation with real-time budget vs. actual variance controls and approval hierarchies.' },
        { icon: '📈', title: 'Data Migration, MIS & Audit Finalization', desc: 'Zero-data-loss migration from Tally, SAP, or legacy systems into Focus ERP, custom MIS dashboards, and year-end Balance Sheet finalization.' },
    ];

    const benefits = [
        'Faster month-end closing and real-time multi-branch financial visibility', '100% statutory accuracy across Indian GST, TDS, e-Invoicing, and GCC VAT', 'Zero manual reconciliation errors with automated bank statement matching',
        'Tighter margin control through integrated inventory-to-GL valuation', 'Improved cash flow via structured bill-by-bill receivable aging tracking', 'Lower back-office overhead with dedicated virtual Focus ERP accountants',
        'Audit-ready Trial Balance, P&L, and Balance Sheet with clean schedules', 'Eliminate ITC leakages with regular GSTR-2B vs. Focus books verification', 'Granular branch, department, and project profitability tracking',
        'Chartered Accountant-supervised financial governance for growing enterprises'
    ];

    const whyChooseUs = [
        'Chartered Accountant-led accounting team paired with Focus ERP functional experts', 'Deep hands-on experience across Focus 8, Focus 9, Focus X, and Focus i suites',
        'Proven track record serving Hyderabad enterprises, PAN-India firms, and UAE/GCC clients', 'Specialized expertise in Indian GST, TDS, MCA audit trails, and international VAT norms',
        'Seamless opening balance cleanup and data migration from Tally, QuickBooks, and Excel', 'Strong internal control reviews covering voucher approvals and user permissions',
        'Dedicated virtual bookkeeping desk with reliable turnaround and ongoing support', 'Bespoke MIS reports using Focus Report Writer for CFOs and business owners',
        'Flexible engagement models tailored to SMEs, mid-market firms, and multi-entity groups', 'Practical workflow training and SOP documentation for your internal finance team'
    ];

    const reportTypes = [
        'Focus ERP Chart of Accounts & Tax Mapping Blueprint', 'GSTR-1, GSTR-3B & GSTR-2B ITC Reconciliation Summary', 'Multi-Branch & Multi-Currency Consolidation Pack', 'Automated Bank Reconciliation (BRS) Scorecard',
        'Inventory-to-General Ledger Valuation Log', 'Cost-Center & Budget vs. Actual Variance Report', 'Aged Receivable & Vendor Payable Aging Matrix', 'Year-End Trial Balance & Statutory Audit File'
    ];

    const industries = [
        'Manufacturing & Engineering Enterprises', 'Wholesale, Trading & FMCG Distribution', 'Retail Chains, Supermarkets & Lifestyle Brands', 'Pharmaceuticals & Healthcare Networks',
        'Construction, Real Estate & Infrastructure', 'Logistics, Freight & Supply Chain Operators', 'Automotive Dealerships & Spare Parts', 'Hospitality, Restaurants & Food Processing',
        'Import-Export & Cross-Border Trading Firms', 'IT, SaaS & Professional Service Companies', 'Education, Institutions & Non-Profits', 'Multi-Branch SMEs & Mid-Market Groups'
    ];

    return (
        <>
            <Helmet>
                <title>Best Focus Accounting Software Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Focus accounting software, ERP & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Focus Accounting Software services, Best Focus Accounting Software services, Focus Accounting Software service in Hyderabad, Focus Accounting Software service in India, Focus Accounting Software service in USA, Focus Accounting Software service in Australia, Focus Accounting Software service in Dubai, Focus Accounting Software service in UAE, Focus Accounting Software service in KSA, Focus Accounting Software service in Canada, Focus Accounting Software service in UK, Focus ERP Accounting Services Hyderabad, Focus 9 and Focus X Finance Implementation, Focus Bookkeeping Outsourcing, Focus GST and VAT Compliance, Focus Inventory and Ledger Setup, Focus Data Migration and Financial Reporting, Outsourced Focus Accounting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/focus-accounting-software" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Focus Accounting Software Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Focus accounting software services, Focus ERP and Focus 9 finance implementation, bookkeeping outsourcing, inventory reconciliation, and GST/VAT compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/focus-accounting-software" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Focus Accounting Software Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Focus accounting software, ERP & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Focus Accounting Software Services
                                </h1>
                                
                                <p className="about-description mb-4 col-lg-9 fs-5 text-justify">
                                    Maximize financial control and operational accuracy with specialized Focus Accounting services. From Focus 8, Focus 9, and Focus X setup to daily bookkeeping, GST &amp; e-Invoicing compliance, multi-branch consolidation, and real-time MIS reporting, we manage your books end-to-end.
                                </p>
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {['Focus 8 / 9 / X', 'GST & Global VAT', 'Multi-Branch Sync', 'Inventory-to-GL', 'MIS & Finalization'].map((tag, index) => (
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
                                Explore Focus ERP Solutions
                            </a>
                        </div>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.jpg"
                            alt="Focus ERP Accounting Software Expertise and Bookkeeping Services"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Driving Financial Precision &amp; Compliance with Focus ERP Accounting</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Mid-market enterprises, manufacturers, distributors, and multi-branch businesses rely on Focus ERP to unify operations and finance. Our Focus Accounting Services in Hyderabad, across India, and globally ensure your ledgers stay reconciled, compliant, and audit-ready.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether configuring Chart of Accounts and tax rules, reconciling multi-warehouse inventory with General Ledger balances, managing GSTR-2B ITC matching, or consolidating international subsidiaries, our Chartered Accountants and Focus specialists deliver dependable accuracy.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Focus Accounting Expertise &amp; Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Focus ERP Deliverables We Provide</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Focus Accounting Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Focus Accounting Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Manufacturing units, trading distributors, healthcare networks, and growing enterprises across Hyderabad trust our Focus ERP specialists for accurate bookkeeping, GST compliance, and monthly closing.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India &amp; Global Focus ERP Accounting Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting multi-location businesses across India and international enterprises (UAE, Saudi Arabia, GCC, and global markets) with remote Focus ERP bookkeeping, multi-currency consolidation, and dedicated virtual finance teams.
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

export default FocusAccountingExpertise;