import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const InventoryAudit = () => {
    const services = [
        { icon: '📦', title: 'Physical Stock Count & Verification', desc: 'Conducting comprehensive wall-to-wall physical inventory counts across warehouses, retail outlets, and production facilities.' },
        { icon: '⚖️', title: 'Ledger vs. Physical Variance Reconciliation', desc: 'Reconciling physical count results against ERP records (SAP, Tally, Zoho, NetSuite) to identify overages and shortages.' },
        { icon: '🔄', title: 'Cycle Counting Program Implementation', desc: 'Setting up continuous ABC analysis-based cycle counting frameworks to maintain inventory accuracy year-round.' },
        { icon: '🔍', title: 'Shrinkage, Theft & Leakage Audit', desc: 'Investigating unexplained inventory losses, damaged stock, expiry write-offs, and supply chain internal control gaps.' },
        { icon: '📊', title: 'Inventory Valuation (AS 2 / Ind AS 2)', desc: 'Auditing inventory valuation methods (FIFO, Weighted Average, Lower of Cost or Net Realizable Value) for statutory compliance.' },
        { icon: '🏷️', title: 'Fixed Asset & Stock Barcode Tagging', desc: 'Deploying RFID, QR code, and barcode tagging systems to standardize inventory tracking and asset management.' },
        { icon: '🚚', title: 'Goods-in-Transit & Vendor Stock Audit', desc: 'Verifying stock held at third-party logistics (3PL) facilities, job workers, consignment agents, and transit pipelines.' },
        { icon: '🏭', title: 'Work-in-Progress (WIP) & Raw Material Audit', desc: 'Assessing shop-floor raw material utilization, WIP stage valuations, scrap generation rates, and yield variances.' },
    ];

    const benefits = [
        'Eliminate phantom stock & prevent stockout risks', 'Detect & curb inventory shrinkage, leakage, and theft', 'Ensure 100% statutory compliance with AS 2 / Ind AS 2',
        'Accelerate year-end statutory financial audit sign-offs', 'Identify slow-moving, obsolete, and expired stock (SLOB)', 'Optimize working capital tied up in excess inventory',
        'Improve warehouse space utilization & operational flow', 'Maintain accurate real-time inventory visibility across ERPs', 'Minimize stock write-downs and unexpected write-offs',
        'Strengthen internal warehouse dispatch & receiving controls'
    ];

    const whyChooseUs = [
        'Chartered Accountants & Certified Supply Chain Audit Professionals', 'Pan-India stock audit execution teams capable of simultaneous multi-location counts',
        'Barcoding, RFID, and digital mobile-app-based count methodologies', 'Independent, objective verification with zero operational bias',
        'Deep industry experience spanning retail, FMCG, manufacturing, and pharmaceuticals', 'Fast turnaround for stock sheet reconciliations and audit reporting',
        'Strict adherence to physical verification guidelines under the Companies Act', 'Customized audit schedules (Annual, Quarterly, Monthly, or Surprise counts)',
        'Clear, actionable corrective action plans (CAP) for warehouse managers', 'Seamless integration with existing ERP and inventory management systems'
    ];

    const reportTypes = [
        'Physical Verification & Reconciliation Summary', 'Slow-Moving & Obsolete Stock (SLOB) Analysis', 'Stock Shrinkage & Variance Finding Report', 'Inventory Valuation Compliance File (Ind AS 2)',
        '3PL & Transit Stock Verification Certificate', 'WIP & Raw Material Scrap Yield Report', 'Cycle Counting Audit Scorecard', 'Warehouse Internal Control Evaluation Deck'
    ];

    const industries = [
        'Retail Chains & E-Commerce Superstores', 'Manufacturing & Heavy Industry', 'Pharmaceuticals & Medical Devices', 'FMCG & Food Processing',
        'Automobile & Spare Parts Distribution', 'Consumer Electronics & Hardware', 'Logistics, Warehousing & 3PL Operators', 'Apparel, Fashion & Textile Mills',
        'Chemicals & Petrochemicals', 'Construction & Building Materials', 'Hospitality, Hotels & Restaurants', 'Distributors & Super-Stockists'
    ];


    return (
        <>
            <Helmet>
                <title>Best Inventory &amp; Stock Auditing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best inventory & stock auditing and verification services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Inventory and Stock Auditing services, Best Inventory and Stock Auditing services, Inventory and Stock Auditing service in Hyderabad, Inventory and Stock Auditing service in India, Inventory and Stock Auditing service in USA, Inventory and Stock Auditing service in Australia, Inventory and Stock Auditing service in Dubai, Inventory and Stock Auditing service in UAE, Inventory and Stock Auditing service in KSA, Inventory and Stock Auditing service in Canada, Inventory and Stock Auditing service in UK, Inventory Audit Services Hyderabad, Physical Stock Verification Services, Warehouse Inventory Audit, Cycle Counting and Stock Reconciliation, Inventory Valuation and Shrinkage Audit, ERP Stock Reconciliation, Fixed Asset Audit Services, Outsourced Stock Audit, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/inventory-audit" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Inventory & Stock Auditing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Ensure accurate physical stock verification, cycle counting, shrinkage analysis, and ERP inventory reconciliation with Lavin Advisors' inventory and stock auditing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/inventory-audit" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Inventory & Stock Auditing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best inventory & stock auditing and verification services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta name="twitter:image" content="https://lavinadvisors.in/images/logo.png" />
            </Helmet>
            <div className="bg-dark text-white font-sans">
                {/* Hero Section */}
                <section className="about-us-section position-relative w-100 min-vh-100 d-flex flex-column justify-content-between p-4 p-md-5">
                    <div className="container my-auto">
                        <div className="row align-items-center py-5">
                            <div className="col-lg-9 col-md-10">
                                <h1 className="about-title display-3 fw-bold mb-2">
                                   Inventory and Stock Auditing services
                                </h1>
                                
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5 text-justify">
                                    Protect your working capital, eliminate stock shrinkage, and achieve 100% ledger-to-physical inventory accuracy. We deliver independent, tech-enabled inventory
                                    auditing for businesses across  Construction, Real Estate, Manufacturing, Pharmaceuticals, Retail, Textiles, and Garments, serving clients across India and international markets..
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Physical Verification', 'Stock Reconciliation', 'Shrinkage Control', 'Ind AS 2 Valuation', '3PL Audits'].map((tag, index) => (
                                        <span key={index} className="badge-pill px-4 py-2 rounded-pill text-black border border-secondary bg-transparent">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Experience Badge */}
                            <div className="col-lg-3 d-none d-lg-flex justify-content-end align-items-center">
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
                            Explore Inventory Audit Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Inventory Audit and Stock Verification Services"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Complete Stock Control & Uncompromised Inventory Assurance</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Inventory is often a company’s largest current asset, making physical stock discrepancies, damage, and unauthorized leakage direct threats to profitability. Our Inventory Auditing Services in Hyderabad and across India ensure your physical stock matches your financial books with absolute accuracy.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From wall-to-wall year-end inventory counts and perpetual cycle counting programs to stock valuation compliance (AS 2 / Ind AS 2), raw material WIP reviews, and 3PL warehouse audits, our specialist teams provide management with complete stock transparency.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Inventory Audit Solutions</h2>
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
                                    📦 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Inventory Auditors?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Inventory Audit Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Industrial hubs, logistics parks, manufacturing plants, and retail centers across Hyderabad depend on accurate physical stock audits to maintain working capital efficiency and satisfy statutory audit requirements.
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
                                <h3 className="h2 fw-bold mb-3">Pan-India Multi-Location Stock Audits</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From regional distribution centers and multi-state warehouse networks to manufacturing plants across India, our audit specialists execute synchronized physical inventory counts with rapid consolidation.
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

export default InventoryAudit;