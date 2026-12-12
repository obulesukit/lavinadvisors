import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const SAPAccountingExpertise = () => {
    const services = [
        { icon: '💻', title: 'SAP S/4HANA Finance Implementation', desc: 'End-to-end deployment, architecture configuration, and optimization of SAP S/4HANA Finance for real-time financial reporting.' },
        { icon: '🧩', title: 'SAP FI/CO Module Configuration', desc: 'Fine-tuning Financial Accounting (FI) and Controlling (CO) modules including GL, AP, AR, Asset Accounting, and Cost Centers.' },
        { icon: '🚚', title: 'SAP Migration & System Upgrades', desc: 'Seamlessly migrating legacy ECC 6.0 data and third-party accounting systems to S/4HANA with zero operational downtime.' },
        { icon: '📑', title: 'SAP Tax & Statutory Compliance Integration', desc: 'Automating Indian tax engine rules in SAP for seamless GST filings, e-Way bills, e-Invoicing, and TDS withholding tax returns.' },
        { icon: '🔄', title: 'Automated AP/AR Workflow Design', desc: 'Configuring SAP vendor invoice management (VIM), automated payment runs, bank interfaces, and customer dunning workflows.' },
        { icon: '📊', title: 'Financial Consolidation & Group Reporting', desc: 'Setting up SAP Group Reporting and EC-CS for multi-entity, multi-currency financial consolidation and intercompany eliminations.' },
        { icon: '🛡️', title: 'SAP Internal Controls & GRC Audit', desc: 'Auditing SAP segregation of duties (SoD), user authorization roles, T-code access permissions, and financial risk controls.' },
        { icon: '🎓', title: 'SAP Finance Training & End-User Support', desc: 'Delivering tailored SAP end-user training, custom functional documentation, and post-implementation functional helpdesk support.' },
    ];

    const benefits = [
        'Achieve real-time financial visibility & instant period-end closing', 'Automate complex multi-entity consolidation & currency translations', 'Ensure 100% statutory tax compliance (GST, e-Invoicing, TDS)',
        'Streamline Accounts Payable & Receivable automation', 'Strengthen internal financial controls with robust SAP GRC rules', 'Eliminate manual spreadsheet dependencies in financial reporting',
        'Accelerate external statutory audit response times', 'Optimize working capital with real-time cash flow analytics', 'Maximize ROI on corporate SAP software investments',
        'Scalable digital finance architecture for expanding enterprise groups'
    ];

    const whyChooseUs = [
        'Certified SAP S/4HANA Finance Consultants & CA/CPA Financial Experts', 'Deep functional expertise across SAP ECC 6.0 and S/4HANA environments',
        'Proven track record in multi-country, multi-currency SAP rollouts', 'Specialized knowledge of Indian tax localization (GST, TDS, TCS, Companies Act)',
        'Fast-track implementation frameworks & pre-configured finance templates', 'Actionable internal control reviews—not just technical code fixes',
        'Seamless integration of SAP with bank APIs, POS, and CRM platforms', 'Dedicated functional support lead throughout the engagement lifecycle',
        'Transparent engagement models with zero scope-creep surprises', 'Comprehensive end-user change management & post-go-live care'
    ];

    const reportTypes = [
        'SAP FI/CO Health Check & Diagnostic Report', 'S/4HANA Finance Migration Strategy Deck', 'SAP Tax & e-Invoicing Configuration Log', 'Segregation of Duties (SoD) & Access Audit File',
        'Consolidated Group Financial Reporting Template', 'AP/AR Process Automation Scorecard', 'Period-End Closing Optimization Blueprint', 'SAP User Authorization & T-Code Access Matrix'
    ];

    const industries = [
        'Manufacturing & Heavy Engineering', 'Pharmaceuticals & Life Sciences', 'IT, SaaS & Enterprise Technology', 'E-Commerce & Large Retail Networks',
        'Automobile & Spare Parts Industry', 'Consumer Packaged Goods (CPG) & FMCG', 'Infrastructure & Real Estate Conglomerates', 'Logistics, Supply Chain & Shipping',
        'Oil, Gas & Renewable Energy', 'Financial Services & Insurance', 'Hospitality & Leisure Chains', 'Chemicals & Process Industries'
    ];


    return (
        <>
            <Helmet>
                <title>Best SAP Accounting Software Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best SAP accounting software implementation & support services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="SAP Accounting Software services, Best SAP Accounting Software services, SAP Accounting Software service in Hyderabad, SAP Accounting Software service in India, SAP Accounting Software service in USA, SAP Accounting Software service in Australia, SAP Accounting Software service in Dubai, SAP Accounting Software service in UAE, SAP Accounting Software service in KSA, SAP Accounting Software service in Canada, SAP Accounting Software service in UK, SAP FICO Accounting Services Hyderabad, SAP Business One Accounting Outsourcing, SAP S/4HANA Finance Implementation and Support, SAP Bookkeeping and Ledger Management, SAP ERP Financial Reporting and GST Compliance, SAP Data Migration and Chart of Accounts Setup, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/sap-accounting-software" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best SAP Accounting Software Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end SAP accounting software services, SAP FICO and SAP Business One bookkeeping, S/4HANA implementation, data migration, and ERP financial reporting across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/sap-accounting-software" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best SAP Accounting Software Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best SAP accounting software implementation & support services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    SAP Accounting Software services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Unlock the full power of SAP S/4HANA Finance and FI/CO. We deliver expert SAP financial configuration, S/4HANA migration, statutory tax automation, and process optimization for enterprise growth.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['S/4HANA Finance', 'SAP FI/CO', 'SAP Migration', 'Tax Integration', 'AP/AR Automation'].map((tag, index) => (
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
                            Explore SAP Financial Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="SAP Accounting Software Expertise and Financial Solutions"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Transforming Finance Operations with Cutting-Edge SAP Expertise</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Modern enterprises require real-time financial reporting, automated statutory compliance, and flawless ledger controls. Our SAP Accounting Software Expertise Services in Hyderabad and across India help businesses implement, migrate, optimize, and audit their SAP S/4HANA Finance and ECC FI/CO ecosystems.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From configuring General Ledger (GL) and Cost Center Accounting to automating AP/AR workflows, GST/e-Invoicing integration, S/4HANA migrations, and financial consolidation, our certified functional experts bridge the gap between financial governance and technical SAP capabilities.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our SAP Financial Expertise & Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core SAP Finance Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    💻 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our SAP Financial Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">SAP Finance Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Enterprise majors, pharma giants, tech leaders, and manufacturing conglomerates across Hyderabad rely on our SAP finance experts to optimize their S/4HANA platforms and ensure seamless statutory compliance.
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
                                <h3 className="h2 fw-bold mb-3">Pan-India SAP Enterprise Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From multi-entity corporations to rapidly expanding pan-India businesses, our SAP functional specialists assist leadership teams throughout India with implementation, customization, and financial process optimization.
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

export default SAPAccountingExpertise;