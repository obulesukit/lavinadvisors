import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const TallyAccountingExpertise = () => {
    const services = [
        { icon: '📊', title: 'TallyPrime Setup & Configuration', desc: 'End-to-end implementation, Chart of Accounts structuring, security controls, and ledger creation tailored to your business model.' },
        { icon: '🧾', title: 'GST, e-Invoicing & e-Way Bill Automation', desc: 'Direct e-Invoicing and e-Way Bill generation, GST return preparation (GSTR-1, GSTR-3B), and automated GSTR-2B reconciliation.' },
        { icon: '🛠️', title: 'Custom TDL Development & Customization', desc: 'Developing custom Tally Definition Language (TDL) modules for bespoke invoice formats, approval workflows, and specialized voucher entries.' },
        { icon: '☁️', title: 'Tally on Cloud & Multi-Location Sync', desc: 'Setting up secure, remote cloud hosting and real-time multi-branch data synchronization for seamless cross-location accounting.' },
        { icon: '📦', title: 'Advanced Inventory & Batch Tracking', desc: 'Configuring multi-godown tracking, FIFO/LIFO valuation, manufacturing BOM (Bill of Materials), expiry dates, and batch-wise stock controls.' },
        { icon: '🏦', title: 'Automated Bank Reconciliation (E-Banking)', desc: 'Integrating electronic bank statements, automated payment file generation, and real-time bank reconciliation directly within Tally.' },
        { icon: '🚚', title: 'Data Migration & Legacy Data Cleanup', desc: 'Migrating financial data seamlessly from legacy Tally versions, Excel, or third-party ERPs to TallyPrime with zero data loss.' },
        { icon: '🎓', title: 'Tally Audit, Security & Corporate Training', desc: 'Role-based security access configuration, Tally Audit track enablement, and structured training for in-house accounting teams.' },
    ];

    const benefits = [
        'Instant period-end closing and real-time financial reporting', '100% statutory compliance with GST, TDS, e-Invoicing, and e-Way bills', 'Zero manual entry errors through automated bank reconciliations',
        'Secure multi-user remote access via Tally on Cloud solutions', 'Optimized inventory tracking with multi-godown & batch-level controls', 'Customized invoice templates & vouchers tailored to brand identity',
        'Accelerated external statutory audit readiness with complete audit trails', 'Eliminate tax reconciliation mismatches with automated GSTR-2B sync', 'Scalable financial architecture built for multi-branch corporate structures',
        'Reduced operational costs through automated workflow customizations'
    ];

    const whyChooseUs = [
        'Certified Tally Functional Specialists & Chartered Accountant-led delivery', 'Deep expertise across TallyPrime, Tally.ERP 9, and enterprise TDL customizations',
        'Proven track record in multi-branch Tally sync & cloud deployment setups', 'Specialized knowledge of Indian statutory tax laws (GST, TDS, TCS, MCA Audit Trail)',
        'Fast-track data cleaning, verification, and Excel-to-Tally migration utilities', 'Actionable internal control reviews and role-based voucher security audits',
        'Dedicated ongoing support helpline and emergency troubleshooting assistance', 'Seamless integration of Tally with custom CRMs, e-commerce, and bank APIs',
        'Transparent engagement terms with structured, step-by-step implementation', 'Comprehensive end-user training for finance managers and junior accountants'
    ];

    const reportTypes = [
        'Tally Data Integrity & Security Audit File', 'Custom TDL Architecture & Configuration Blueprint', 'GSTR-2B vs. Books Reconciliation Summary', 'Multi-Branch Sync & Cloud Deployment Log',
        'Stock Valuation & Godown Aging Analysis Report', 'Voucher Type Security & Access Permission Matrix', 'Automated Bank Reconciliation Scorecard', 'Year-End Closing & Migration Compliance Checklist'
    ];

    const industries = [
        'Manufacturing & Engineering Units', 'Wholesale, Trading & Distribution Networks', 'Retail, Supermarkets & FMCG Chains', 'Services, IT & Professional Consulting',
        'Construction, Real Estate & Infrastructure', 'Logistics, Transport & Supply Chain', 'Pharmaceuticals & Medical Supplies', 'Hospitality, Restaurants & Food Outlets',
        'Textile, Apparel & Garment Manufacturers', 'E-Commerce Platforms & Online Sellers', 'Education, Institutions & NGOs', 'Automotive Dealers & Service Stations'
    ];

    return (
        <>
            <Helmet>
                <title>Best Tally Accounting Software Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Tally accounting software, TallyPrime & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Tally Accounting Software services, Best Tally Accounting Software services, Tally Accounting Software service in Hyderabad, Tally Accounting Software service in India, Tally Accounting Software service in USA, Tally Accounting Software service in Australia, Tally Accounting Software service in Dubai, Tally Accounting Software service in UAE, Tally Accounting Software service in KSA, Tally Accounting Software service in Canada, Tally Accounting Software service in UK, TallyPrime Accounting Services Hyderabad, Tally ERP 9 Bookkeeping Outsourcing, Tally GST E-Invoice and E-Way Bill Filing, Tally Data Migration and Synchronization, Tally Ledger Setup and Audit Support, Outsourced Tally Accounting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/tally-accounting-software" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Tally Accounting Software Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Tally accounting software services, TallyPrime bookkeeping, GST and e-way bill filing, data migration, and ledger audit support across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/tally-accounting-software" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Tally Accounting Software Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Tally accounting software, TallyPrime & bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Tally Accounting Software Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Master your business finances with expert Tally Prime solutions. We deliver custom TDL development, cloud synchronization, e-Invoicing automation, and comprehensive GST reconciliation.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['TallyPrime', 'Custom TDL', 'Tally on Cloud', 'GST & e-Invoicing', 'Bank Reconciliation'].map((tag, index) => (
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
                            Explore Tally Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Tally Accounting Software Expertise and Financial Solutions"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Driving Financial Accuracy & Compliance through Specialized Tally Solutions</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Tally remains the backbone of accounting for growing enterprises across India. Our Tally Accounting Software Expertise Services in Hyderabad and nationwide help organizations setup, customize, secure, and scale their TallyPrime environment for total operational speed and statutory precision.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From advanced TDL programming and multi-godown manufacturing setups to automated e-Invoicing, GSTR-2B ITC reconciliations, remote cloud hosting, and Tally Audit trail enforcement, our certified specialists ensure your ledger accounts reflect true financial health.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Tally Accounting Expertise & Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Tally Deliverables We Provide</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Tally Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Tally Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Manufacturing hubs, trading companies, technology startups, and retail businesses across Hyderabad count on our Tally functional architects for seamless TallyPrime setup, TDL customizations, and statutory compliance.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Tally Enterprise Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Assisting multi-location business enterprises across pan-India markets with cloud hosting, central data consolidation, TDL integration, and nationwide accounting support.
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

export default TallyAccountingExpertise;