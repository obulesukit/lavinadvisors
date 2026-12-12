import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const QuickBooksAccountingExpertise = () => {
    const services = [
        { icon: '⚡', title: 'QBO & Desktop Setup & Configuration', desc: 'End-to-end setup of QuickBooks Online/Desktop, customized Chart of Accounts, class & location tracking, and user permission hierarchies.' },
        { icon: '🔄', title: 'Bank Feed & Card Rule Automation', desc: 'Configuring automated bank feeds, clearing accounts, custom bank rules, and multi-account matching to eliminate manual entry.' },
        { icon: '🌐', title: 'Multi-Currency & Global Accounting', desc: 'Managing multi-currency transactions, exchange rate gain/loss tracking, overseas vendor billings, and cross-border client invoicing.' },
        { icon: '📦', title: 'Inventory & Order Management Sync', desc: 'Setting up FIFO inventory valuation, reorder alerts, assembly builds, landed cost allocations, and PO-to-bill workflows in QuickBooks.' },
        { icon: '🔌', title: 'App Integration & Ecosystem Sync', desc: 'Connecting QuickBooks with third-party apps like Stripe, PayPal, Shopify, Bill.com, Gusto, and Hubdoc for streamlined data flow.' },
        { icon: '📑', title: 'Accounts Payable & Receivable Automation', desc: 'Designing custom branded invoice templates, recurring billing rules, customer dunning notices, and vendor payment approval gates.' },
        { icon: '🧹', title: 'Catch-up, Cleanup & Account Reconciliation', desc: 'Auditing legacy ledgers, resolving unreconciled bank balances, fixing misplaced transactions, and bringing backlogged books up to date.' },
        { icon: '🚚', title: 'Data Migration to QuickBooks', desc: 'Seamlessly migrating financial history, customer/vendor master data, and open balances from Excel, Tally, or Xero to QuickBooks.' },
    ];

    const benefits = [
        'Real-time financial dashboard access anytime, anywhere via cloud', 'Eliminate hours of manual data entry with intelligent bank rules', 'Seamless multi-currency support for cross-border and global businesses',
        'Accurate real-time inventory tracking and landed cost calculations', 'Frictionless client invoicing with integrated online payment collection', 'Clean, audit-ready financial statements (P&L, Balance Sheet, Cash Flow)',
        'Automated bill pay workflows to maintain strong vendor relations', 'Streamlined e-commerce & payment gateway sales reconciliations', 'Scalable accounting architecture that grows with your business entity',
        'Reduced period-end closing times from weeks to just a few days'
    ];

    const whyChooseUs = [
        'Certified QuickBooks ProAdvisors & Experienced Finance Specialists', 'Deep expertise across QuickBooks Online (Simple Start, Plus, Advanced) & Desktop Enterprise',
        'Proven track record in cleaning up complex, backlogged, or messy accounting books', 'Specialized knowledge of cross-border financial workflows & foreign currency rules',
        'Expertise in integrating QBO with top SaaS, e-commerce, and fintech platforms', 'Actionable internal control setups to safeguard business funds and prevent fraud',
        'Fast-track data migration frameworks from legacy systems with zero data loss', 'Dedicated accounting leads providing responsive, ongoing functional support',
        'Transparent engagement terms with structured, milestone-based deliverables', 'Comprehensive training for in-house teams on best-practice QuickBooks usage'
    ];

    const reportTypes = [
        'QuickBooks File Health & Diagnostic Audit Report', 'Chart of Accounts & Class Tracking Architecture Blueprint', 'Bank & Credit Card Monthly Reconciliation File', 'E-Commerce & Payment Gateway Settlement Audit',
        'Inventory Aging & Valuation Reconciliation Deck', 'Multi-Currency Realized/Unrealized Gain-Loss Log', 'Accounts Receivable Aging & Dunning Summary', 'Year-End Closing & Tax-Ready Financial Package'
    ];

    const industries = [
        'IT, SaaS & Tech Startups', 'E-Commerce & Direct-to-Consumer Brands', 'Professional Services & Digital Agencies', 'Wholesale, Import & Export Businesses',
        'Consulting, Advisory & Legal Firms', 'Healthcare & Medical Practices', 'Real Estate & Property Management', 'Non-Profits & Social Enterprises',
        'Media, Marketing & Entertainment', 'Logistics, Transport & Supply Chain', 'Construction & Field Services', 'Hospitality & Boutique Food Chains'
    ];

    return (
        <>
            <Helmet>
                <title>Best QuickBooks Accounting Software Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best QuickBooks accounting software & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="QuickBooks Accounting Software services, Best QuickBooks Accounting Software services, QuickBooks Accounting Software service in Hyderabad, QuickBooks Accounting Software service in India, QuickBooks Accounting Software service in USA, QuickBooks Accounting Software service in Australia, QuickBooks Accounting Software service in Dubai, QuickBooks Accounting Software service in UAE, QuickBooks Accounting Software service in KSA, QuickBooks Accounting Software service in Canada, QuickBooks Accounting Software service in UK, QuickBooks Online Accounting Services Hyderabad, QuickBooks Desktop and Enterprise Migration, Intuit Enterprise Suite Support, QuickBooks Bookkeeping Outsourcing, QuickBooks Bank Feed Reconciliation, QuickBooks Payroll and Tax Compliance, Outsourced QuickBooks Accounting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/quickbooks-accounting-software" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best QuickBooks Accounting Software Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end QuickBooks accounting software services, QuickBooks Online and Enterprise bookkeeping, bank feed reconciliation, data migration, and tax compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/quickbooks-accounting-software" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best QuickBooks Accounting Software Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best QuickBooks accounting software & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta name="twitter:image" content="https://lavinadvisors.in/images/logo.png" />
            </Helmet>

            <div className="bg-dark text-white font-sans">
                {/* Hero Section */}
                <section className="about-us-section position-relative w-100 min-vh-100 d-flex flex-column justify-content-between p-4 p-md-5">
                    <div className="container my-auto">
                        <div className="row align-items-center py-5">
                            <div className="col-lg-8 col-md-10">
                                <h1 className="about-title display-3 fw-bold mb-2">
                                    QuickBooks Accounting Software Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Scale your business with certified QuickBooks solutions. We specialize in system setup, book cleanup, app integrations, multi-currency management, and automated financial reporting.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['QuickBooks Online', 'ProAdvisor Certified', 'App Integration', 'Book Cleanup', 'Multi-Currency'].map((tag, index) => (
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
                    </div>

                    <div className="text-center pb-3">
                        <a href="#services" className="btn btn-outline-light rounded-pill px-5 py-2 text-uppercase tracking-wider fw-semibold">
                            Explore QuickBooks Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="QuickBooks Accounting Software Expertise and Financial Solutions"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Unlocking Financial Clarity with Certified QuickBooks Management</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Growing enterprises, startups, and cross-border businesses rely on QuickBooks to maintain seamless financial control. Our QuickBooks Accounting Software Expertise Services in Hyderabad and nationwide help organizations configure, clean up, integrate, and maximize their QuickBooks platform.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From structuring customized Charts of Accounts and class tracking to setting up automated bank feed rules, multi-currency ledger management, third-party app synchronization, and tax-ready closing, our certified experts ensure your financial data is accurate, insightful, and audit-ready.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our QuickBooks Expertise & Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core QuickBooks Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    ⚡ {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our QuickBooks Experts?</h3>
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

                {/* Hyderabad & Pan-India Coverage */}
                <section className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">QuickBooks Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    IT firms, SaaS startups, agencies, and global businesses across Hyderabad rely on our certified QuickBooks experts for seamless QBO setup, data cleanup, and integrated cloud financial workflows.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India & Global Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting high-growth startups, e-commerce brands, and global entities across pan-India markets with cloud accounting, multi-currency management, and third-party app integrations.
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

export default QuickBooksAccountingExpertise;