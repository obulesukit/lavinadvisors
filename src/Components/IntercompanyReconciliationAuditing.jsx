import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const IntercompanyReconciliationAuditing = () => {
    const services = [
        { icon: '🌐', title: 'Multi-Entity Ledger Matching', desc: 'Cross-matching intercompany payables and receivables across parent, subsidiary, and sister entities to eliminate balance mismatches.' },
        { icon: '💱', title: 'Multi-Currency & FX Difference Audit', desc: 'Auditing foreign exchange rate fluctuations and currency conversion timing differences across international group entities.' },
        { icon: '🔄', title: 'Consolidation & Elimination Entries', desc: 'Preparing precise intercompany elimination journals (investments, sales, dividends, and loans) for group financial statements.' },
        { icon: '🏷️', title: 'Transfer Pricing Ledger Reconciliation', desc: 'Ensuring intercompany transactions, management fees, and royalty allocations strictly adhere to transfer pricing agreements.' },
        { icon: '📈', title: 'Intercompany Loan & Interest Audit', desc: 'Tracking interest calculations, principal repayments, loan schedules, and tax withholdings across group financing arrangements.' },
        { icon: '🔍', title: 'Unmatched Discrepancy Resolution', desc: 'Investigating timing differences, missing invoices, cut-off errors, and disputed charges between group entities.' },
        { icon: '📦', title: 'Intercompany Inventory & COGS Audit', desc: 'Reconciling intercompany sales of goods, markup eliminations, in-transit inventory, and unrealized profit margin adjustments.' },
        { icon: '🤖', title: 'Intercompany Process Automation', desc: 'Setting up automated matching rules, standardizing dispute workflows, and streamlining period-end consolidation routines.' },
    ];

    const benefits = [
        'Accelerate period-end financial consolidation', 'Eliminate group balance mismatches & audit write-offs', 'Ensure compliance with Transfer Pricing & Tax Laws',
        'Gain accurate visibility into true group profitability', 'Prevent double-counting of revenues and expenses', 'Simplify external group statutory audit reviews',
        'Standardize intercompany invoicing & settlement workflows', 'Mitigate foreign exchange & currency translation risks', 'Clear long-standing historical discrepancies',
        'Scalable governance for expanding corporate groups'
    ];

    const whyChooseUs = [
        'Experienced Chartered Accountants & Group Audit Specialists', 'Deep expertise in AS, Ind AS, IFRS, and US GAAP consolidation standards',
        'Proven track record handling complex multi-national corporate structures', 'Robust data privacy, security, and intercompany governance',
        'Advanced automated matching workflows & FX error detection', 'Actionable dispute resolution frameworks—not just error logging',
        'Seamless integration with ERPs (SAP, Oracle NetSuite, Microsoft Dynamics, Tally)', 'Dedicated intercompany reconciliation project lead',
        'Transparent engagement models tailored to group complexity', 'Comprehensive post-audit consolidation support'
    ];

    const reportTypes = [
        'Intercompany Matrix & Mismatch Schedule', 'Consolidation Elimination Journal Entry File', 'Transfer Pricing Reconciliation Deck', 'Intercompany Loan & Interest Audit Schedule',
        'Unrealized Margin & Inventory Elimination Report', 'FX Translation & Revaluation Audit Log', 'Group Cut-off & Timing Discrepancy File', 'Multi-Entity Settlement Reconciliation'
    ];

    const industries = [
        'Multi-National Corporations (MNCs)', 'Manufacturing & Global Supply Chain', 'IT, SaaS & Software Groups', 'E-commerce & Retail Enterprises',
        'Real Estate & Conglomerates', 'Healthcare & Pharmaceuticals', 'Logistics & Shipping Networks', 'Financial Services & Holding Companies',
        'Renewable Energy Groups', 'Hospitality & Hotel Chains', 'Engineering & EPC Contracts', 'Franchise & Retail Networks'
    ];

    return (
        <>
            <Helmet>
                <title>Best Intercompany Reconciliation Auditing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers best intercompany reconciliation auditing & multi-entity services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Intercompany Reconciliation Auditing services, Best Intercompany Reconciliation Auditing services, Intercompany Reconciliation Auditing service in Hyderabad, Intercompany Reconciliation Auditing service in India, Intercompany Reconciliation Auditing service in USA, Intercompany Reconciliation Auditing service in Australia, Intercompany Reconciliation Auditing service in Dubai, Intercompany Reconciliation Auditing service in UAE, Intercompany Reconciliation Auditing service in KSA, Intercompany Reconciliation Auditing service in Canada, Intercompany Reconciliation Auditing service in UK, Intercompany Reconciliation Services Hyderabad, Multi-Entity Reconciliation Audit, Intercompany Elimination and Consolidation, Transfer Pricing Reconciliation, Subsidiary Ledger Matching, Group Accounting Audit Services, Outsourced Intercompany Reconciliation, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/intercompany-reconciliation-auditing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Intercompany Reconciliation Auditing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Eliminate inter-entity ledger mismatches, verify transfer pricing entries, and streamline group consolidation schedules with Lavin Advisors' intercompany reconciliation auditing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/intercompany-reconciliation-auditing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Intercompany Reconciliation Auditing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers best intercompany reconciliation auditing & multi-entity services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Intercompany Reconciliation Auditing services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Eliminate group balance mismatches, simplify period-end consolidation, and stay compliant. We deliver rigorous intercompany reconciliation auditing tailored for multi-entity businesses.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Group Consolidation', 'Elimination Entries', 'Transfer Pricing', 'Multi-Currency', 'Entity Matching'].map((tag, index) => (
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
                            Explore Reconciliation Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Intercompany Reconciliation Auditing and Group Consolidation"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Seamless Group Consolidation & Zero-Mismatch Assurance</h2>
                                <p className="fs-5 text-light opacity-75">
                                    As companies expand into multi-entity, multi-location, or global holding structures, intercompany transactions increase exponentially. Unreconciled balances between group entities delay monthly closings, distort financial statements, and attract regulatory scrutiny under transfer pricing laws.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Our Intercompany Reconciliation Auditing Services in Hyderabad and across India systematically match payables, receivables, loans, management charges, and equity entries across all group entities—ensuring clean elimination entries and audit-ready consolidated financial statements.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Intercompany Auditing Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Group Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🔄 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Intercompany Audit Specialists?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Strategic Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Intercompany Audit Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Fast-scaling tech conglomerates, holding entities, and multi-branch enterprises in Hyderabad rely on accurate intercompany reconciliations to streamline multi-entity reporting and pass statutory audits. We partner with finance leadership across major commercial hubs.
                                </p>
                               
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India & Cross-Border Group Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From domestic corporate groups operating across states to multinational organizations managing cross-border subsidiaries, our audit specialists assist finance teams across India in establishing seamless consolidation pipelines.
                                </p>
                               
                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Industries We Serve</h3>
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

export default IntercompanyReconciliationAuditing;