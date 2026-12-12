import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const GstTraining = () => {
    const services = [
        { icon: '📜', title: 'GST Fundamentals & Registration', desc: 'Complete walkthrough of CGST, SGST, IGST concepts, HSN/SAC classification, Composition vs. Regular schemes, and live GSTIN registration.' },
        { icon: '🧾', title: 'GSTR-1 & GSTR-3B Live Return Filing', desc: 'Hands-on portal practice preparing B2B, B2C, export, and credit/debit note summaries, tax liability computation, and monthly/QRMP filing.' },
        { icon: '🔄', title: 'GSTR-2B Reconciliation & ITC Rules', desc: 'Mastering Input Tax Credit (ITC) eligibility, blocked credits (Section 17(5)), IMS acceptance/rejection, and automated GSTR-2B vs. books matching.' },
        { icon: '🚚', title: 'e-Invoicing & e-Way Bill Automation', desc: 'Practical execution of IRN generation, QR code compliance, bulk JSON uploads, e-Way Bill rules, Part-A/Part-B updates, and validity tracking.' },
        { icon: '⚖️', title: 'Reverse Charge Mechanism (RCM) & Exports', desc: 'Handling GTA, legal services, and import RCM liabilities, LUT filing, zero-rated supplies, and GST refund claim procedures.' },
        { icon: '📑', title: 'Annual Return (GSTR-9 & 9C) Finalization', desc: 'Year-end GST turnover reconciliation with audited financial statements, ITC reversals, and step-by-step preparation of GSTR-9 and GSTR-9C.' },
        { icon: '🛡️', title: 'GST Notices, Replies & Audit Readiness', desc: 'Understanding ASMT-10, DRC-01, and mismatch notices, drafting compliant replies, and maintaining audit-ready GST working papers.' },
        { icon: '💻', title: 'TallyPrime & Excel GST Integration', desc: 'Configuring GST ledgers in TallyPrime, generating error-free JSON return files, and building automated Excel reconciliation dashboards.' },
    ];

    const benefits = [
        '100% practical training on live GST portal workflows and real business invoices', 'Confidence to independently handle monthly, quarterly, and annual GST filings', 'Eliminate costly late fees, interest penalties, and ITC mismatch notices',
        'Complete command over GSTR-2B reconciliation and Invoice Management System (IMS)', 'Hands-on mastery of e-Invoicing (IRN) and e-Way Bill generation rules', 'Up-to-date curriculum aligned with the latest GST Council notifications',
        'High-demand specialization boosting salary potential for accountants and graduates', 'Practical TallyPrime-to-GST-Portal JSON upload and error troubleshooting skills', 'Clear understanding of GST audit trails, RCM, and blocked credit provisions',
        'Industry-recognized GST Practitioner & Compliance Training certificate'
    ];

    const whyChooseUs = [
        'Delivered by practicing Chartered Accountants and senior indirect tax consultants', '90% practical execution using live GSTN simulation portals and real invoice sets',
        'Always-current syllabus covering the latest GST amendments, IMS, and advisory updates', 'Step-by-step Excel templates for GSTR-2B reconciliation and annual GSTR-9 workings',
        'Small interactive batches ensuring personalized doubt clearing and hands-on review', 'Real-world case studies spanning trading, manufacturing, services, and e-commerce',
        'Dedicated corporate GST workshops tailored for in-house billing and finance teams', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batch options',
        'Post-training support group for real-time help with workplace GST notices and filings', 'Practical assessment tests and interview preparation for GST Executive roles'
    ];

    const deliverables = [
        'Live GST Invoice, Credit Note & RCM Case Study Kit', 'GSTR-1, GSTR-3B & QRMP Step-by-Step Filing Manual', 'Automated Excel GSTR-2B vs. Books Reconciliation Sheet', 'e-Invoicing (IRN) & e-Way Bill Compliance Playbook',
        'GSTR-9 & GSTR-9C Annual Reconciliation Workbook', 'GST Notice Reply & Audit Working Paper Templates', 'TallyPrime GST Configuration & JSON Export Guide', 'Industry-Recognized Practical GST Training Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Graduates', 'Working Accountants & Billing Executives', 'Aspiring GST Practitioners & Tax Consultants', 'SME Business Owners & Traders',
        'CA, CMA & CS Articleship Trainees', 'Manufacturing & Export Unit Finance Staff', 'E-Commerce Sellers & Retail Chains', 'Real Estate & Works Contract Accountants',
        'Logistics, Transport & GTA Operators', 'IT, SaaS & Professional Service Firms', 'Healthcare & Pharma Distribution Teams', 'Corporate Indirect Tax & Compliance Teams'
    ];


    return (
        <>
            <Helmet>
                <title>Best GST Accounting Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best GST accounting training & return filing courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="GST Accounting Training services, Best GST Accounting Training services, GST Accounting Training service in Hyderabad, GST Accounting Training service in India, GST Accounting Training service in USA, GST Accounting Training service in Australia, GST Accounting Training service in Dubai, GST Accounting Training service in UAE, GST Accounting Training service in KSA, GST Accounting Training service in Canada, GST Accounting Training service in UK, Practical GST Filing Course Hyderabad, GSTR-1 GSTR-3B and GSTR-9 Return Filing Training, Input Tax Credit ITC Reconciliation Course, E-Invoice and E-Way Bill Generation Training, TallyPrime and SAP GST Accounting Course, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/gst-accounting-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best GST Accounting Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end GST accounting training services, practical GSTR-1, GSTR-3B, and GSTR-9 return filing courses, Input Tax Credit (ITC) reconciliation, e-invoicing and e-way bill training, and hands-on TallyPrime GST workshops across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/gst-accounting-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best GST Accounting Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best GST accounting training & return filing courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   GST Accounting Training Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Master end-to-end Goods and Services Tax compliance with hands-on portal practice. Learn GSTR-1, GSTR-3B, GSTR-2B ITC reconciliation, e-Invoicing, e-Way Bills, and annual returns from practicing tax experts.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['GSTR-1 & 3B', 'GSTR-2B & ITC', 'e-Invoicing', 'e-Way Bills', 'GSTR-9 & Notices'].map((tag, index) => (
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
                            Explore GST Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/img/img/gst-training.jpeg"
                            alt="Practical GST Training, Return Filing and ITC Reconciliation"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Hands-On GST Mastery for Accurate Filings & Zero-Notice Compliance</h2>
                                <p className="fs-5 text-light opacity-75">
                                    With automated GSTN scrutiny, Invoice Management System (IMS) validations, and strict e-Invoicing thresholds, businesses need professionals who understand GST practically—not just on paper. Our GST Training in Hyderabad and across India builds real-world indirect tax expertise.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From classifying HSN codes and filing error-free GSTR-1/3B returns to reconciling GSTR-2B Input Tax Credit, handling RCM liabilities, and preparing GSTR-9 annual returns, you gain complete command over the entire GST lifecycle.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our GST Training Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core GST Kits & Learning Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🧾 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our GST Training?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career & Compliance Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">GST Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Commerce graduates, practicing accountants, and corporate tax teams across Hyderabad attend our hands-on GST workshops and corporate upskilling sessions to master live portal filings and ITC compliance.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering instructor-led live online GST training, real-world reconciliation case kits, and customized enterprise compliance workshops across India.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This GST Training Is Built For</h3>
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

export default GstTraining;