import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const ConstructionRealEstateAccounting = () => {
    const services = [
        { icon: '🏗️', title: 'Project Job Costing & WIP Accounting', desc: 'Tracking direct and indirect project costs, material issues, work-in-progress (WIP) valuation, and cost-to-complete variance analysis.' },
        { icon: '📜', title: 'RERA Financial Compliance & Certification', desc: 'Managing dedicated RERA bank accounts, 70% withdrawal calculations, fund utilization monitoring, and Form-3 CA certifications.' },
        { icon: '🤝', title: 'Joint Development Agreement (JDA) Accounting', desc: 'Structuring landlord-developer revenue/area sharing ratios, capital gain tax implication mapping, and GST on development rights.' },
        { icon: '🧾', title: 'Real Estate GST & ITC Optimization', desc: 'Navigating complex GST rate structures (1%, 5%, 18%), reverse charge mechanisms (RCM) on unregistered purchases, and ITC restrictions.' },
        { icon: '📐', title: 'Sub-Contractor Billing & Retainage Audit', desc: 'Verifying RA bills, mobilization advances, retention money holdbacks, labor welfare cess deductions, and TDS withholding.' },
        { icon: '📊', title: 'Project Cash Flow & Budget Control', desc: 'Developing milestone-linked collection schedules, investor drawdowns, project-wise profit-and-loss accounts, and liquidity forecasting.' },
        { icon: '🏢', title: 'Unit Sales, Escalation & Customer Accounts', desc: 'Managing customer payment schedules, demand notices, interest on late payments, cancellation refunds, and possession handovers.' },
        { icon: '🛡️', title: 'Labor Law & Site Statutory Compliance', desc: 'Ensuring Building and Other Construction Workers (BOCW) Cess compliance, PF/ESI site registration, and contractor labor audits.' },
    ];

    const benefits = [
        'Real-time visibility into project-wise margins and cost overruns', '100% compliance with RERA financial mandates & bank drawdowns', 'Optimized tax structuring for JDA and landowners share allocations',
        'Accurate valuation of construction Work-In-Progress (WIP)', 'Airtight control over sub-contractor billing and retention holdbacks', 'Smooth statutory audits with complete site-level documentation',
        'Streamlined milestone collection notices for improved liquidity', 'Elimination of GST leakage and tax penalty risks across projects', 'Seamless integration of ERP accounting with site store registers',
        'Robust capital management across multi-site infrastructure projects'
    ];

    const whyChooseUs = [
        'Chartered Accountants and Real Estate Financial Specialists', 'In-depth expertise in RERA Act 2016 regulations and state authority filings',
        'Hands-on experience with construction ERP platforms (BuildSmart, Farvision, Tally, SAP)', 'Specialized knowledge of GST rules for residential, commercial, and plotted layouts',
        'Proven track record in handling complex Landowner-Developer JDA accounting', 'Actionable internal controls for site material procurement and wastage prevention',
        'Comprehensive sub-contractor RA bill verification and tax deduction protocols', 'Fast-track preparation of lender draw-down reports and debt syndication decks',
        'Transparent, milestone-based professional service engagement models', 'Dedicated site finance support and project controller assignment'
    ];

    const reportTypes = [
        'RERA Form-3 CA Compliance Certificate', 'Project-Wise Profitability & Cost-to-Complete Report', 'Sub-Contractor RA Bill & Retention Summary', 'Construction WIP & Material Inventory Valuation Log',
        'JDA Revenue Sharing & Tax Liability File', 'Real Estate GST & RCM Tax Audit Deck', 'Customer Payment Collections & Demand Aging Matrix', 'BOCW Cess & Site Labor Compliance Register'
    ];

    const industries = [
        'Residential High-Rise & Gated Communities', 'Commercial Complexes & IT Parks', 'Plotted Layouts & Land Developers', 'Industrial Parks & Warehousing Hubs',
        'Infrastructure & Highway Contractors', 'Civil Engineering & EPC Companies', 'Boutique Builders & Independent Villas', 'Hospitality & Resort Construction',
        'Urban Infrastructure & Smart City Projects', 'Interior Fit-Out & Turnkey Contractors', 'Pre-Cast & Modular Building Unit Makers', 'Retail Malls & Shopping Centers'
    ];



    const hyderabadLocations = ['HITEC City', 'Gachibowli', 'Madhapur', 'Financial District', 'Begumpet', 'Banjara Hills', 'Jubilee Hills', 'Kokapet', 'Tellapur', 'Kollur'];

    return (
        <>
            <Helmet>
                <title>Best Construction &amp; Real Estate Accounting Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best construction & real estate accounting services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Construction and Real Estate services, Best Construction and Real Estate services, Construction and Real Estate service in Hyderabad, Construction and Real Estate service in India, Construction and Real Estate service in USA, Construction and Real Estate service in Australia, Construction and Real Estate service in Dubai, Construction and Real Estate service in UAE, Construction and Real Estate service in KSA, Construction and Real Estate service in Canada, Construction and Real Estate service in UK, Construction Accounting Services Hyderabad, Real Estate Accounting Outsourcing, Project Costing and Job Costing, RERA Compliance and Accounting, Work-in-Progress WIP Accounting, Contractor Billing and Retention Management, Real Estate Financial Reporting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/constructions-and-real-estate" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Construction & Real Estate Accounting Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Streamline project costing, WIP accounting, contractor billing, RERA compliance, and real estate financial reporting with Lavin Advisors' construction and real estate services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/constructions-and-real-estate" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Construction & Real Estate Accounting Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best construction & real estate accounting services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Construction and Real Estate services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Master project profitability, ensure total RERA compliance, and optimize construction tax structures. We deliver specialized job costing, JDA accounting, and financial management for real estate developers and infrastructure builders.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Project Job Costing', 'RERA Compliance', 'JDA Accounting', 'Real Estate GST', 'WIP Valuation'].map((tag, index) => (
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
                            Explore Real Estate Financial Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Construction and Real Estate Financial Management Solutions"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Precision Financial Control for Multi-Site Real Estate Projects</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Real estate and construction projects demand strict financial discipline, stage-wise cash flow tracking, and stringent regulatory adherence. Our Construction & Real Estate Accounting Services in Hyderabad and nationwide empower developers, EPC contractors, and builders to maintain airtight project cost controls while navigating complex statutory landscapes.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From RERA Form-3 certifications and Joint Development Agreement (JDA) tax structuring to sub-contractor RA bill audits, GST reverse charge calculations, and Work-In-Progress (WIP) valuation, our financial specialists bridge the gap between site operations and executive balance sheets.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Real Estate & Construction Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Real Estate Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🏗️ {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Real Estate Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Real Estate Advisory in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Major builders, villa developers, commercial estate firms, and infrastructure projects across Hyderabad's prime growth corridors trust our financial controllers for end-to-end accounting and RERA compliance.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Project Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Providing multi-state real estate groups, township developers, and EPC infrastructure contractors across pan-India markets with centralized project financial control, tax optimization, and statutory audit readiness.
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

export default ConstructionRealEstateAccounting;