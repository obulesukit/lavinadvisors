import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const AccountsPayableOutsourcing = () => {
    const services = [
        { icon: '📥', title: 'Invoice Data Capture & Entry', desc: 'Automated extraction, indexing, and accurate entry of paper and digital vendor invoices into your accounting systems.' },
        { icon: '🔍', title: 'Three-Way Matching', desc: 'Rigorous cross-verification of vendor invoices against Purchase Orders (POs) and Goods Received Notes (GRNs) to prevent errors.' },
        { icon: '🤝', title: 'Vendor Management & Onboarding', desc: 'Streamlined vendor onboarding, maintaining up-to-date vendor records, handling inquiries, and resolving payment disputes.' },
        { icon: '📅', title: 'Payment Processing & Scheduling', desc: 'Optimized payment execution (ACH, Wire, Check) to take advantage of early payment discounts while maximizing working capital.' },
        { icon: '📑', title: 'Expense Report Processing', desc: 'Audit and processing of employee travel and operational expense reports for compliance, policy adherence, and timely reimbursement.' },
        { icon: '📊', title: 'AP Aging & Cash Flow Reporting', desc: 'Real-time reporting on outstanding liabilities, cash requirements, aging balances, and vendor payment analytics.' },
        { icon: '🧾', title: 'TDS & Statutory Compliance', desc: 'Accurate deduction and compliance management for Tax Deducted at Source (TDS), GST reconciliations, and regulatory filings.' },
        { icon: '☁️', title: 'Cloud ERP & Platform Integration', desc: 'Seamless management across tools like SAP, Oracle, QuickBooks, Tally, Zoho Books, Xero, Bill.com, and Microsoft Dynamics.' },
    ];

    const benefits = [
        'Reduce invoice processing costs', 'Eliminate late payment penalties', 'Capture early payment discounts',
        'Improve vendor relationships', 'Prevent fraudulent & duplicate payments', 'Enhance auditability & controls',
        'Gain visibility into liabilities', 'Scalable processing capacity', 'Ensure statutory TDS/GST compliance',
        'Optimize working capital'
    ];

    const whyChooseUs = [
        'Dedicated accounts payable specialists', 'Cost-effective payables management',
        'Strict 3-way matching and verification', 'Minimized processing cycle times',
        'Secure and encrypted financial data handling', 'Scalable team for peak business cycles',
        'Streamlined vendor dispute resolution', 'Dedicated account managers',
        'Tailored approval workflow rules', 'Transparent SLA-backed operations'
    ];

    const industries = [
        'Manufacturing', 'Healthcare', 'IT & Software', 'E-commerce', 'Retail & FMCG',
        'Construction & Real Estate', 'Hospitality', 'Logistics & Supply Chain',
        'Education', 'Professional Services', 'Startups & SMEs', 'Financial Services', 'Oil & Energy'
    ];

    // const cities = [
    //     'Hyderabad', 'Bengaluru', 'Chennai', 'Mumbai', 'Pune', 'Delhi NCR', 'Kolkata',
    //     'Ahmedabad', 'Jaipur', 'Kochi', 'Visakhapatnam', 'Vijayawada', 'Noida', 'Gurugram', 'Chandigarh'
    // ];

    //    const hyderabadLocations = ['HITEC City', 'Gachibowli', 'Madhapur', 'Financial District', 'Begumpet', 'Banjara Hills', 'Jubilee Hills'];

    return (
        <>
            <Helmet>
                <title>Best Accounts Payable Outsourcing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best accounts payable outsourcing & AP management services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Accounts Payable outsourcing services, Best Accounts Payable outsourcing services, Accounts Payable outsourcing service in Hyderabad, Accounts Payable outsourcing service in India, Accounts Payable outsourcing service in USA, Accounts Payable outsourcing service in Australia, Accounts Payable outsourcing service in Dubai, Accounts Payable outsourcing service in UAE, Accounts Payable outsourcing service in KSA, Accounts Payable outsourcing service in Canada, Accounts Payable outsourcing service in UK, Outsourced Accounts Payable Services, AP Management Services Hyderabad, Vendor Invoice Processing, Three-Way Matching Outsourcing, Procure to Pay P2P Outsourcing, Vendor Reconciliation Services, Virtual Accounts Payable Hyderabad, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/accounts-payable-outsourcing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Accounts Payable Outsourcing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Streamline vendor invoice processing, three-way matching, approvals, and Procure-to-Pay (P2P) workflows with Lavin Advisors' accounts payable outsourcing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/accounts-payable-outsourcing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Accounts Payable Outsourcing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best accounts payable outsourcing & AP management services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                     Accounts Payable Outsourcing Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Streamline vendor payments and control expenses with expert Accounts Payable outsourcing. Eliminate processing delays, ensure strict compliance, and optimize your cash outflows.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Invoice Processing', '3-Way Matching', 'Vendor Relations', 'Payment Scheduling', 'TDS & GST Compliance'].map((tag, index) => (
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
                            Explore AP Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/accounts-payable-outsourcing.jpg"
                            alt="Accounts Payable and Vendor Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Master Your Cash Outflows & Vendor Relationships</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Managing business payables effectively is crucial for preserving liquidity and maintaining strong vendor partnerships. Our Accounts Payable Outsourcing Services in Hyderabad and across India enable businesses to transform manual, error-prone AP operations into an efficient, automated workflow.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From invoice processing and PO matching to approval routing, vendor queries, TDS compliance, and payment execution, our experienced team ensures your operational expenses are rigorously controlled, accurate, and paid on time.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Accounts Payable Services</h2>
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

                {/* Why Choose Us & Benefits Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our AP Services?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">AP Outsourcing Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Fast-growing enterprises across Hyderabad require scalable payables systems to keep up with vendor volume. Companies operating in major business districts trust our outsourced AP team to eliminate processing backlogs, streamline invoice approvals, and manage supplier relationships seamless.
                                </p>
                                {/* <div className="d-flex flex-wrap gap-2">
                                    {hyderabadLocations.map((loc, index) => (
                                        <span key={index} className="badge bg-dark border border-secondary text-light px-3 py-2">
                                            {loc}
                                        </span>
                                    ))}
                                </div> */}
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Serving Clients Across India</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Whether you manage a centralized corporate office or decentralized multi-location facilities across India, our Accounts Payable experts ensure consistent, audited, and compliant expense management across all branches.
                                </p>
                                {/* <div className="d-flex flex-wrap gap-2">
                                    {cities.map((city, index) => (
                                        <span key={index} className="badge bg-dark border border-secondary text-light px-3 py-2">
                                            {city}
                                        </span>
                                    ))}
                                </div> */}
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

export default AccountsPayableOutsourcing;