import React from 'react';
import { Helmet } from "react-helmet-async";

const OdooAccountingExpertise = () => {
    const services = [
        { icon: '⚙️', title: 'Odoo Accounting Setup & Localization', desc: 'End-to-end Odoo ERP Accounting configuration, Chart of Accounts structuring, fiscal positions, tax grids, and multi-company setup.' },
        { icon: '🤖', title: 'AI Invoice Digitization & OCR Automation', desc: 'Automating vendor bill scanning, optical character recognition (OCR) data extraction, and three-way matching with purchase orders.' },
        { icon: '🧾', title: 'GST, e-Invoicing & TDS Compliance', desc: 'Complete Indian localization (l10n_in) setup for automated GST calculation, IRN e-Invoicing, e-Way Bills, TDS deductions, and GSTR-1/3B/2B reporting.' },
        { icon: '🏦', title: 'Live Bank Sync & Smart Reconciliation', desc: 'Direct bank statement feeds, automated reconciliation models, batch SEPA/NEFT payment files, and real-time cash flow tracking.' },
        { icon: '🌍', title: 'Multi-Currency & Global Consolidation', desc: 'Automated daily exchange rate updates, unrealized gain/loss entries, inter-company transactions, and consolidated multi-entity reporting.' },
        { icon: '📊', title: 'Analytic Accounting & Budget Control', desc: 'Department, project, and cost-center tracking with real-time budget vs. actual variance analysis and automated approval workflows.' },
        { icon: '🔗', title: 'Odoo Module Integration & Migration', desc: 'Seamless integration across Odoo Sales, Inventory, POS, and Payroll, plus clean data migration from Tally, QuickBooks, SAP, or Excel.' },
        { icon: '📈', title: 'Dynamic MIS & Audit-Ready Reporting', desc: 'Real-time Profit & Loss, Balance Sheet, Cash Flow, Aged Receivable/Payable drill-downs, and year-end audit lock controls.' },
    ];

    const benefits = [
        'Up to 80% faster bookkeeping with AI-powered vendor bill digitization', 'Real-time Balance Sheet, P&L, and Cash Flow dashboards at any moment', '100% statutory accuracy with automated GST, e-Invoicing, and TDS rules',
        'Zero-error bank reconciliations using smart rule-based matching', 'Seamless native integration between Inventory, Sales, CRM, and Accounts', 'Effortless multi-company and multi-currency global financial consolidation',
        'Granular project and department profitability via Analytic Accounting', 'Complete audit trails with lock dates and role-based access permissions', 'Cloud-ready accessibility for distributed teams across India and overseas',
        'Lower ERP total cost of ownership compared to legacy enterprise systems'
    ];

    const whyChooseUs = [
        'Functional Odoo Accounting specialists paired with Chartered Accountants', 'Deep expertise across Odoo Enterprise and Community editions',
        'Proven implementation of Indian GST localization alongside US/UK/UAE tax rules', 'Seamless end-to-end migration from TallyPrime, QuickBooks, Zoho, and legacy ERPs',
        'Custom Odoo Studio workflows, automated follow-ups, and bespoke MIS reports', 'Tight reconciliation between Odoo Inventory valuation and General Ledger accounts',
        'Dedicated post-go-live bookkeeping, month-end closing, and troubleshooting support', 'Strict role-based access controls and financial lock-date governance',
        'Transparent milestone-based implementation and outsourced accounting packages', 'Hands-on role-specific training for CFOs, finance managers, and billing teams'
    ];

    const reportTypes = [
        'Odoo Chart of Accounts & Fiscal Mapping Blueprint', 'Automated Bank Reconciliation & Matching Rule Matrix', 'GSTR-1, GSTR-3B & GSTR-2B Reconciliation Summary', 'Multi-Company & Multi-Currency Consolidation Pack',
        'Analytic Cost-Center & Budget Variance Report', 'Inventory-to-GL Valuation Reconciliation Log', 'Aged Receivable & Automated Follow-Up Scorecard', 'Legacy-to-Odoo Opening Balance Audit Trail'
    ];

    const industries = [
        'E-Commerce & Omnichannel Retail Brands', 'Manufacturing, Assembly & Engineering Units', 'Trading, Wholesale & Distribution Networks', 'IT, SaaS & Technology Companies',
        'Healthcare, Clinics & Pharmacy Chains', 'Logistics, Supply Chain & Fleet Operators', 'Construction, Real Estate & Project Contractors', 'Hospitality, Restaurants & Cloud Kitchens',
        'Import-Export & Cross-Border Enterprises', 'Professional Services & Consulting Firms', 'Education, EdTech & Non-Profit Institutions', 'Startups & High-Growth SMEs'
    ];

    return (
        <>
            <Helmet>
                <title>Best Odoo Accounting Software Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Odoo accounting software, ERP & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Odoo Accounting Software services, Best Odoo Accounting Software services, Odoo Accounting Software service in Hyderabad, Odoo Accounting Software service in India, Odoo Accounting Software service in USA, Odoo Accounting Software service in Australia, Odoo Accounting Software service in Dubai, Odoo Accounting Software service in UAE, Odoo Accounting Software service in KSA, Odoo Accounting Software service in Canada, Odoo Accounting Software service in UK, Odoo ERP Accounting Services Hyderabad, Odoo Finance Module Implementation, Odoo Bookkeeping Outsourcing, Odoo Bank Reconciliation and Invoicing, Odoo Multi-Currency and Tax Compliance, Odoo Data Migration and Chart of Accounts, Outsourced Odoo Accounting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/odoo-accounting-software" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Odoo Accounting Software Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Odoo accounting software services, Odoo ERP finance implementation, automated bank reconciliation, multi-currency bookkeeping, and tax compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/odoo-accounting-software" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Odoo Accounting Software Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Odoo accounting software, ERP & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Odoo Accounting Software Services
                                </h1>
                                
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5 text-justify">
                                    Transform your financial operations with modern Odoo Accounting solutions. From AI-powered bill digitization and automated bank feeds to Indian GST localization and multi-currency consolidation, we deliver faster closing and real-time visibility.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Odoo Accounting', 'AI Invoice OCR', 'GST & e-Invoicing', 'Multi-Currency', 'Live Bank Sync'].map((tag, index) => (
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
                            Explore Odoo Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.jpg"
                            alt="Odoo ERP Accounting Software Expertise and Financial Automation"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Automating Bookkeeping &amp; Financial Control with Odoo ERP</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Odoo Accounting connects seamlessly with Sales, Inventory, Purchase, and POS to eliminate duplicate data entry. Our Odoo Accounting Expertise Services in Hyderabad, across India, and for global businesses help you configure, migrate, and manage your Odoo books with complete precision.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether you are transitioning from legacy accounting software, configuring Indian GST and e-Invoicing rules, or managing multi-currency international subsidiaries, our Chartered Accountants and functional ERP specialists ensure clean ledgers and instant MIS insights.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Odoo Accounting Expertise &amp; Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Odoo Deliverables We Provide</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Odoo Accounting Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Odoo Accounting Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Startups, e-commerce brands, manufacturing units, and service enterprises across Hyderabad rely on our Odoo functional consultants and accountants for seamless ERP setup, GST localization, and monthly closing.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India &amp; Global Odoo Accounting Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting growing businesses across India and international markets (US, UK, UAE, and Europe) with remote Odoo bookkeeping, multi-currency consolidation, and dedicated virtual accounting teams.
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

export default OdooAccountingExpertise;