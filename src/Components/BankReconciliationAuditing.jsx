import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const BankReconciliationAuditing = () => {
    const services = [
        { icon: '🏦', title: 'Multi-Bank Ledger Reconciliation', desc: 'Matching bank statement entries with general ledger records across multiple bank accounts, currencies, and entities.' },
        { icon: '💳', title: 'Credit Card & Gateway Reconciliation', desc: 'Reconciling merchant payment gateways (Razorpay, Stripe, Paytm) and corporate credit cards against bank settlements.' },
        { icon: '⏳', title: 'Uncleared Checks & Deposits Tracking', desc: 'Identifying outstanding checks, deposits in transit, uncleared deposits, and stale-dated checks to prevent cash misstatements.' },
        { icon: '🔍', title: 'Unrecorded Fee & Interest Audit', desc: 'Detecting unrecorded bank charges, hidden processing fees, interest charges, NSF fees, and unexpected direct debits.' },
        { icon: '🛡️', title: 'Fraud & Discrepancy Detection', desc: 'Auditing unauthorized wire transfers, duplicate payments, suspicious withdrawals, and fraudulent check alterations.' },
        { icon: '🤖', title: 'Automated Bank Feed Rule Setup', desc: 'Configuring automated matching rules and bank feed integrations in QuickBooks, Xero, Zoho Books, and Tally to minimize manual errors.' },
        { icon: '⚖️', title: 'Inter-Company Cash Reconciliation', desc: 'Auditing funds transferred between parent companies, subsidiaries, and branch offices to ensure balanced ledger entries.' },
        { icon: '📋', title: 'Audit-Ready Monthly Reconciliations', desc: 'Generating detailed bank reconciliation statements (BRS) with supporting documentation for statutory and external audit checks.' },
    ];

    const benefits = [
        'Prevent cash flow leakages & unexpected overdrafts', 'Detect unauthorized transactions or banking fraud early', 'Maintain 100% accurate, real-time cash visibility',
        'Simplify year-end statutory audit preparation', 'Eliminate manual spreadsheet errors in cash tracking', 'Ensure timely recovery of duplicate bank charges',
        'Streamline payment gateway settlements & fees', 'Maintain clear audit trails for multi-currency accounts', 'Improve credit control & working capital planning',
        'Scalable cash management for growing enterprises'
    ];

    const whyChooseUs = [
        'Experienced Chartered Accountants & Forensic Audit Specialists', 'Proven track record handling high-volume daily transactions',
        'Strict data privacy, encryption, and banking confidentiality', 'Fast turnaround times for monthly and quarterly closings',
        'Expertise across major accounting tools (Tally, NetSuite, Zoho, QBO)', 'Detailed discrepancy reporting—not just basic line matching',
        'Customized reconciliation schedules (Daily, Weekly, Monthly)', 'Dedicated cash management & reconciliation auditor',
        'Seamless integration with payment gateways & POS systems', 'Transparent pricing models with zero hidden charges'
    ];

    const reportTypes = [
        'Monthly Bank Reconciliation Statement (BRS)', 'Outstanding Checks & Uncleared Deposits Schedule', 'Merchant Gateway Settlement Audit', 'Unrecorded Bank Fees & Interest Report',
        'Inter-Company Cash Transfer Summary', 'Stale-Dated Check Clearing File', 'Credit Card Expense Matching Deck', 'Fraud & Suspicious Transaction Log'
    ];

    const industries = [
        'E-commerce & D2C Retail', 'IT, SaaS & Digital Platforms', 'Manufacturing & Wholesale Distribution', 'Healthcare & Hospital Chains',
        'Hospitality & Restaurant Chains', 'Real Estate & Property Management', 'Logistics & Supply Chain', 'Financial Services & Fintech',
        'Education & Training Institutions', 'Startups & Scale-ups', 'Professional & Managed Services', 'Non-Profit Organizations (NGOs)'
    ];


    return (
        <>
            <Helmet>
                <title>Best Bank Reconciliation Auditing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best bank reconciliation auditing & account matching services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Bank Reconciliation Auditing services, Best Bank Reconciliation Auditing services, Bank Reconciliation Auditing service in Hyderabad, Bank Reconciliation Auditing service in India, Bank Reconciliation Auditing service in USA, Bank Reconciliation Auditing service in Australia, Bank Reconciliation Auditing service in Dubai, Bank Reconciliation Auditing service in UAE, Bank Reconciliation Auditing service in KSA, Bank Reconciliation Auditing service in Canada, Bank Reconciliation Auditing service in UK, Bank Reconciliation Services Hyderabad, Multi-Bank Statement Reconciliation, Ledger to Bank Matching, Unreconciled Items and Discrepancy Audit, Payment Gateway Reconciliation, Cash Flow and Treasury Audit, Outsourced Bank Reconciliation, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/bank-reconciliation-auditing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Bank Reconciliation Auditing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Eliminate ledger discrepancies, detect unauthorized transactions, and streamline multi-bank and payment gateway matching with Lavin Advisors' bank reconciliation auditing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/bank-reconciliation-auditing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Bank Reconciliation Auditing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best bank reconciliation auditing & account matching services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Bank Reconciliation Auditing Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Ensure complete cash visibility, catch banking errors, and prevent financial leakages. We deliver precise, audit-ready bank reconciliation auditing tailored for modern businesses.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['BRS Audits', 'Gateway Reconciliation', 'Fraud Detection', 'Cash Flow Control', 'Ledger Matching'].map((tag, index) => (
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
                            alt="Bank Reconciliation Auditing and Cash Control"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Precision Cash Matching & Fraud-Proof Bank Audits</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Unreconciled bank balances, unrecorded charges, and delayed payment gateway settlements create hidden cash leakages and misstated financial balance sheets. Our Bank Reconciliation Auditing Services in Hyderabad and across India ensure every penny flowing in and out of your business is verified.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From multi-currency bank accounts and payment gateway audits to detecting fraudulent transfers and clearing long-outstanding checks, our team provides complete clarity and audit-ready Bank Reconciliation Statements (BRS).
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Bank Reconciliation Auditing Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Reconciliation Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🏦 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Reconciliation Auditors?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Business Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Bank Reconciliation Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Fast-growing SaaS firms, e-commerce brands, and multi-branch enterprises in Hyderabad rely on accurate bank reconciliations to maintain cash control and simplify monthly closings. We partner with finance teams across major commercial hubs to deliver audit-ready bank statements.
                                </p>
                               
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Support for Enterprises</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From retail chains processing thousands of daily transactions to corporate groups with multiple bank accounts across states, our audit specialists assist leadership teams throughout India with precise cash and ledger matching.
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

export default BankReconciliationAuditing;