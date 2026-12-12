import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const InternalAndExternalAuditing = () => {
    const services = [
        { icon: '🔍', title: 'Statutory External Audit Prep', desc: 'Preparing complete audit trails, schedules, and disclosures to ensure smooth, compliant statutory audits by independent certified auditors.' },
        { icon: '🛡️', title: 'Internal Controls & Risk Assessment', desc: 'Evaluating internal financial controls (IFC), mapping risk exposure, and closing operational gaps before they lead to leakages.' },
        { icon: '📑', title: 'Operational & Process Audits', desc: 'Reviewing core operational workflows, procurement cycles, and inventory management to boost efficiency and eliminate waste.' },
        { icon: '⚖️', title: 'Taxation & Statutory Compliance Reviews', desc: 'Conducting pre-audit checks on GST returns, TDS/TCS filings, corporate income tax compliance, and payroll tax accuracy.' },
        { icon: '🕵️‍♂️', title: 'Forensic Audit & Fraud Investigation', desc: 'Investigating financial discrepancies, detecting irregularities, and setting up preventive anti-fraud control systems.' },
        { icon: '📦', title: 'Physical Inventory & Fixed Asset Audit', desc: 'On-site stock verification, fixed asset tagging, reconciliation against ledger records, and write-off valuations.' },
        { icon: '💻', title: 'IT General Controls (ITGC) Audit', desc: 'Evaluating accounting software security, access permissions, audit trail integrity, and data backup compliance.' },
        { icon: '🤝', title: 'Management & Board Audit Support', desc: 'Drafting executive audit summaries, key risk indicators (KRIs), and corrective action plan (CAP) trackers for leadership review.' },
    ];

    const benefits = [
        'Ensure 100% compliance with statutory regulations', 'Mitigate risk of penalties, fines & litigation', 'Identify & prevent financial fraud or revenue leakages',
        'Strengthen internal financial controls (IFC)', 'Accelerate external audit timelines with clean schedules', 'Enhance board & investor confidence',
        'Improve operational efficiency & cost management', 'Protect company reputation & credit rating', 'Verify physical assets & inventory accuracy',
        'Establish clear audit-trail governance'
    ];

    const whyChooseUs = [
        'Chartered Accountants & Certified Internal Auditors (CIA)', 'Thorough knowledge of Companies Act, GST, and Income Tax laws',
        'Independent, unbiased, and objective evaluation', 'Risk-based audit methodology tailored to your business',
        'Strict confidentiality & secure data handling standards', 'Clear, actionable recommendations—not just flaw listings',
        'Seamless coordination with external statutory auditors', 'Dedicated audit manager throughout the engagement',
        'Comprehensive post-audit implementation support', 'Scalable audit frameworks for growing enterprises'
    ];

    const reportTypes = [
        'Statutory Audit Readiness File', 'Internal Control Evaluation Report', 'Pre-Audit GST & Tax Compliance Check', 'Forensic Discrepancy Findings',
        'Fixed Asset & Stock Reconciliation', 'ITGC Access & Security Audit', 'Management Action Plan (MAP)', 'Operational Efficiency Deck'
    ];

    const industries = [
        'Manufacturing & Heavy Industry', 'IT & Software Companies', 'Healthcare & Pharmaceuticals', 'E-commerce & Retail Chains',
        'Real Estate & Construction', 'Hospitality & Leisure', 'Logistics & Supply Chain', 'Financial Services & NBFCs',
        'Education & EdTech', 'Startups & Scale-ups', 'Renewable Energy', 'Non-Profit Organizations (NGOs)'
    ];


    return (
        <>
            <Helmet>
                <title>Best Internal &amp; External Auditing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best internal & external auditing and compliance services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Internal and External Auditing services, Best Internal and External Auditing services, Internal and External Auditing service in Hyderabad, Internal and External Auditing service in India, Internal and External Auditing service in USA, Internal and External Auditing service in Australia, Internal and External Auditing service in Dubai, Internal and External Auditing service in UAE, Internal and External Auditing service in KSA, Internal and External Auditing service in Canada, Internal and External Auditing service in UK, Internal Audit Services Hyderabad, External Audit Support Services, Statutory Audit Compliance, Risk Assessment and Internal Controls, Financial Audit Services, Operational and Compliance Audit, Audit Readiness Services, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/internal-and-external-auditing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Internal & External Auditing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Strengthen internal controls, statutory compliance, risk assessments, and audit-ready financial schedules with Lavin Advisors' internal and external auditing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/internal-and-external-auditing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Internal & External Auditing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best internal & external auditing and compliance services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Internal and External Auditing Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Protect your business, ensure statutory compliance, and eliminate financial risks. We provide comprehensive internal audits and seamless statutory audit preparation tailored for total transparency.
                                </p>
                                
                                <div className="d-flex flex-wrap gap-2">
                                    {['Internal Audits', 'Statutory Readiness', 'Risk Assessment', 'Forensic Reviews', 'Tax Compliance'].map((tag, index) => (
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
                            Explore Auditing Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Internal and External Auditing Services"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Uncompromised Financial Governance & Risk Assurance</h2>
                                <p className="fs-5 text-light opacity-75">
                                    A healthy organization requires both internal vigilance and statutory compliance. Our Internal and External Auditing Services in Hyderabad and across India help businesses safeguard assets, tighten internal financial controls (IFC), and prepare flawless audit trails for statutory reviews.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From routine internal risk assessments and process evaluations to statutory audit support, forensic reviews, and tax compliance checks, our team provides leadership with complete clarity and peace of mind.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Auditing & Assurance Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Audit Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🛡️ {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Audit Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Audit & Assurance Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Dynamic enterprise hubs, technology majors, and healthcare providers in Hyderabad rely on strong audit controls to maintain compliance and support investor confidence. We partner with leadership teams across major commercial hubs to ensure audit readiness.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Support for Enterprises</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From multi-state manufacturing entities to expanding retail chains, our auditing team assists corporate entities across India in establishing risk-resilient governance and seamless external audit completions.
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

export default InternalAndExternalAuditing;