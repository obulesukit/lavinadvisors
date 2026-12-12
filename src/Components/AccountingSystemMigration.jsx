import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const AccountingSystemMigration = () => {
    const services = [
        { icon: '🗺️', title: 'Pre-Migration Assessment & Planning', desc: 'Evaluating existing accounting workflows, assessing historical data volume, and defining a clear migration blueprint and timeline.' },
        { icon: '🧹', title: 'Data Scrubbing & Cleansing', desc: 'Cleaning historical records, purging duplicate contacts, standardizing customer/vendor profiles, and resolving ledger inconsistencies.' },
        { icon: '📐', title: 'Chart of Accounts (COA) Mapping', desc: 'Redesigning and mapping legacy charts of accounts to match the structure and analytical needs of the new platform.' },
        { icon: '📦', title: 'Historical Data Extraction & Transfer', desc: 'Securely extracting and importing opening balances, unpaid invoices, bill backlogs, fixed asset registers, and inventory records.' },
        { icon: '⚙️', title: 'Platform Setup & Configuration', desc: 'Configuring taxation rules (GST/TDS), bank feeds, approval workflows, user permissions, and custom reporting templates.' },
        { icon: '🔄', title: 'Parallel Run & Reconciliation', desc: 'Running both legacy and new accounting systems simultaneously to verify transactional accuracy and financial statement parity.' },
        { icon: '🔌', title: 'Third-Party App Integration', desc: 'Connecting your new accounting software with CRM, payroll, payment gateways, e-commerce platforms, and inventory systems.' },
        { icon: '👩‍🏫', title: 'Staff Training & Post-Go-Live Support', desc: 'Hands-on team training, user documentation, and dedicated post-migration technical support to ensure seamless adoption.' },
    ];

    const benefits = [
        'Zero downtime & uninterrupted business continuity', 'Prevent data loss or transactional corruption', 'Eliminate manual double-entry during switchover',
        'Clean, optimized Chart of Accounts', 'Seamless GST & statutory tax setup', 'Reduced transition timeline & effort',
        'Automated workflows & system integrations', 'Comprehensive post-go-live technical support', 'Enhanced reporting capabilities',
        'Scalable foundation for future growth'
    ];

    const whyChooseUs = [
        'Certified migration & implementation specialists', 'Proven multi-platform migration expertise',
        'Strict end-to-end data security & encryption', 'Minimal operational downtime guarantee',
        'Thorough historical data cleansing & verification', 'Custom workflow & permissions configuration',
        'Seamless integration with third-party apps', 'Dedicated migration project manager',
        'Hands-on staff training and user manuals', 'Clear, transparent pricing without hidden fees'
    ];

    const platforms = [
        'QuickBooks to NetSuite', 'Tally to Zoho Books', 'Legacy ERP to SAP S/4HANA', 'Xero to Microsoft Dynamics',
        'Zoho Books to QuickBooks', 'Excel/Manual to Cloud Accounting', 'Sage to NetSuite', 'Custom ERP to Tally Prime'
    ];

    const industries = [
        'Manufacturing', 'Healthcare', 'IT & Software', 'E-commerce & Retail', 'Construction & Infrastructure',
        'Real Estate', 'Hospitality', 'Logistics & Supply Chain', 'Education', 'Professional Services',
        'Startups & Fast-Scaling SMEs', 'Financial Services'
    ];


    return (
        <>

            <Helmet>
                <title>Best Migrating Accounting System Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best migrating accounting system & ERP transition services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Migrating Accounting System services, Best Migrating Accounting System services, Migrating Accounting System service in Hyderabad, Migrating Accounting System service in India, Migrating Accounting System service in USA, Migrating Accounting System service in Australia, Migrating Accounting System service in Dubai, Migrating Accounting System service in UAE, Migrating Accounting System service in KSA, Migrating Accounting System service in Canada, Migrating Accounting System service in UK, Accounting System Migration Services, ERP Migration Services Hyderabad, Cloud Accounting Migration, Tally to SAP Migration, QuickBooks to Odoo Migration, Historical Data Migration, Chart of Accounts Mapping, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/migrating-accounting-system" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Migrating Accounting System Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Transition seamlessly to TallyPrime, SAP, Odoo, QuickBooks, or Xero with zero data loss and verified opening balances through Lavin Advisors' migrating accounting system services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/migrating-accounting-system" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Migrating Accounting System Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best migrating accounting system & ERP transition services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Migrating Accounting  System Service
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Upgrade your financial infrastructure with seamless Accounting System Migration. We ensure 100% data accuracy, zero downtime, and complete statutory compliance during software transitions.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Data Scrubbing', 'COA Mapping', 'ERP Implementation', 'Parallel Testing', 'System Integration'].map((tag, index) => (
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
                            Explore Migration Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Accounting Software Migration and Data Transition"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Flawless Accounting System Transitions with Zero Friction</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Moving to a modern cloud ERP or new accounting software is a major operational milestone. Our Accounting System Migration Services in Hyderabad and across India eliminate the risks of data loss, double entry, reporting mismatches, and business disruption.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether you are upgrading from spreadsheets to cloud accounting, moving from legacy desktop systems like Tally to Zoho Books/QuickBooks, or scaling to enterprise systems like NetSuite, SAP, or Microsoft Dynamics, our experts guide you through planning, mapping, execution, testing, and team training.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Migration & Implementation Services</h2>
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

                {/* Supported Platforms / Common Migration Paths */}
                <section className="py-5 bg-dark border-top border-bottom border-secondary">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4 text-warning">Popular Migration Pathways</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {platforms.map((path, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🔄 {path}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Migration Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">System Migration Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Rapidly expanding tech firms, SaaS companies, and manufacturing hubs in Hyderabad rely on modern accounting software to manage multi-entity finances. Our specialized transition team assists businesses in key tech sectors to modernize their accounting infrastructure without operational disruption.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Serving Enterprises Across India</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Whether you are consolidating branches, executing a post-merger accounting consolidation, or transitioning to a unified cloud platform across multiple Indian states, our experts ensure seamless, audited, and compliant software migration.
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

export default AccountingSystemMigration;