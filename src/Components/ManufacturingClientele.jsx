import React from 'react';
import { Helmet } from "react-helmet-async";

const ManufacturingClientele = () => {
    const services = [
        { icon: '🏭', title: 'Bill of Materials (BOM) & Standard Costing', desc: 'Structuring multi-level BOMs, routing costs, machine-hour rates, and standard vs. actual production cost variance tracking.' },
        { icon: '📦', title: 'Raw Material, WIP & Finished Goods Valuation', desc: 'Accurate inventory valuation across raw stores, Work-In-Progress (WIP) shop floors, scrap/by-products, and finished warehouses.' },
        { icon: '🔄', title: 'Job Work & Sub-Contracting Accounting', desc: 'Tracking outward/inward job-work challans (ITC-04), material reconciliation at vendor sites, and conversion billing controls.' },
        { icon: '🧾', title: 'GST, e-Way Bill & Export Refund Compliance', desc: 'Managing manufacturing GST, e-Invoicing, e-Way Bills, GSTR-2B ITC matching, and LUT/IGST refunds for export-oriented units.' },
        { icon: '📊', title: 'Plant Overhead Allocation & Break-Even MIS', desc: 'Allocating fixed and variable factory overheads, power/fuel costs, and depreciation to determine SKU-level gross margins.' },
        { icon: '👷', title: 'Factory Payroll, PF, ESIC & Labor Compliance', desc: 'Managing shift-wise wages, overtime calculations, contract labor registers, PF, ESIC, PT, and Bonus Act statutory filings.' },
        { icon: '⚙️', title: 'ERP Accounting Integration (SAP, Tally, Odoo)', desc: 'Syncing shop-floor inventory, procurement, and dispatch modules in SAP, TallyPrime, Odoo, or Focus ERP with the General Ledger.' },
        { icon: '🛡️', title: 'Cost Audit, Stock Audit & Year-End Finalization', desc: 'Physical-to-book stock reconciliation, cost record maintenance (CRA-1), statutory audit schedules, and Balance Sheet finalization.' },
    ];

    const benefits = [
        'True SKU-wise and batch-wise manufacturing cost visibility', 'Airtight control over raw material wastage, scrap, and pilferage', '100% compliance with GST, e-Way Bills, ITC-04, and factory labor laws',
        'Accurate month-end Work-In-Progress (WIP) and stock valuation', 'Faster working capital release through optimized inventory aging', 'Seamless reconciliation between shop-floor stores and General Ledger',
        'Audit-ready cost records and statutory financial statements', 'Faster GST LUT/IGST export refund claims with clean documentation', 'Real-time plant overhead and budget variance monitoring',
        'Chartered Accountant-led financial governance for scaling plants'
    ];

    const whyChooseUs = [
        'Chartered Accountants and Manufacturing Cost Accounting Specialists', 'Deep experience across discrete, process, batch, and contract manufacturing',
        'Hands-on expertise with manufacturing ERPs (SAP, TallyPrime, Odoo, Focus, Ginesys)', 'Specialized knowledge of GST on job work, capital goods ITC, and export refunds',
        'Proven internal controls to curb shop-floor material shrinkage and yield loss', 'Comprehensive physical inventory verification and slow-moving stock analysis',
        'End-to-end handling of factory payroll, contract labor compliance, PF, and ESIC', 'Actionable plant-wise, product-line, and customer-wise profitability MIS',
        'Dedicated support for Hyderabad industrial belts, PAN-India plants, and global exporters', 'Transparent engagement models tailored for SME factories and mid-market OEMs'
    ];

    const reportTypes = [
        'SKU-Wise Standard vs. Actual Cost Variance Report', 'Raw Material, WIP & Finished Goods Valuation Log', 'Job-Work Challan & ITC-04 Reconciliation Summary', 'Plant Overhead Absorption & Break-Even Analysis',
        'GSTR-2B ITC & Export Refund Compliance Pack', 'Scrap, Yield Loss & Material Wastage Scorecard', 'Factory Payroll, PF & ESIC Statutory Register', 'Year-End Cost Audit & Financial Finalization File'
    ];

    const industries = [
        'Pharmaceuticals, Bulk Drugs & API Units', 'Engineering, CNC & Precision Machining', 'Automotive Components & Ancillaries', 'FMCG, Food & Beverage Processing',
        'Plastics, Polymers & Packaging Units', 'Textiles, Garments & Apparel Mills', 'Chemicals, Paints & Specialty Formulations', 'Electronics, Electricals & Cables',
        'Steel, Metal Fabrication & Foundries', 'Medical Devices & Healthcare Equipment', 'Agro-Processing, Seeds & Fertilizers', 'Export-Oriented Units (EOUs) & OEMs'
    ];

    return (
        <>
            <Helmet>
                <title>Best Manufacturing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best manufacturing services, factory accounting & costing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Manufacturing services, Best Manufacturing services, Manufacturing service in Hyderabad, Manufacturing service in India, Manufacturing service in USA, Manufacturing service in Australia, Manufacturing service in Dubai, Manufacturing service in UAE, Manufacturing service in KSA, Manufacturing service in Canada, Manufacturing service in UK, Manufacturing Accounting Services Hyderabad, Factory and Industrial Accounting Outsourcing, Bill of Materials BOM and Job Costing, Inventory Valuation and WIP Accounting, Cost Accounting and Variance Analysis, Plant Payroll and Statutory Compliance, ERP Manufacturing Accounting SAP Tally, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/manufacturing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Manufacturing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end manufacturing services, factory accounting, Bill of Materials (BOM) costing, WIP and inventory valuation, variance analysis, and plant payroll compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/manufacturing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Manufacturing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best manufacturing services, factory accounting & costing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta name="twitter:image" content="https://lavinadvisors.in/images/logo.png" />
            </Helmet>

            <div className="bg-dark text-white font-sans">
                {/* Hero Section */}
                <section className="about-us-section position-relative w-100 overflow-hidden">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-8 col-md-10">
                                <h1 className="about-title display-3 fw-bold mb-0">
                                    Manufacturing services
                                </h1>
                                <h1 className="about-subtitle display-3 fw-bold mb-4 text-warning">
                                     
                                </h1>
                                <p className="about-description mb-4 col-lg-9 fs-5 text-justify">
                                    Strengthen factory profitability, control production variances, and maintain seamless statutory compliance. We deliver specialized BOM costing, Work-In-Progress (WIP) valuation, job-work GST management, and ERP accounting for manufacturers across Hyderabad, India, and global export markets.
                                </p>
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {['BOM & Standard Costing', 'WIP & Stock Valuation', 'Job-Work & GST', 'Factory Payroll', 'Plant MIS Reports'].map((tag, index) => (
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

                        <div className="text-center pt-3">
                            <a href="#services" className="btn btn-dark rounded-pill px-5 py-2 text-uppercase tracking-wider fw-semibold">
                                Explore Manufacturing Solutions
                            </a>
                        </div>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.jpg"
                            alt="Manufacturing Accounting, Costing and Financial Management Solutions"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Precision Cost Accounting &amp; Financial Control for Manufacturing Units</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Manufacturing businesses operate on tight input-output ratios, multi-stage production cycles, and complex statutory regulations. Our Manufacturing Accounting Services in Hyderabad, across India, and globally empower plant owners and CFOs to track unit economics accurately while keeping books audit-ready.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From structuring Bill of Materials (BOM) and valuing Work-In-Progress (WIP) inventory to reconciling sub-contractor job-work challans, managing factory PF/ESIC payroll, and optimizing export GST refunds, we align shop-floor operations with executive financial reporting.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Manufacturing Accounting &amp; Costing Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Manufacturing Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🏭 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Manufacturing Finance Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Operational &amp; Financial Benefits</h3>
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

                {/* Hyderabad & Pan-India / Global Coverage */}
                <section className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Manufacturing Accounting in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Pharma units, engineering workshops, packaging plants, and industrial estates across Jeedimetla, Balanagar, Patancheru, Cherlapally, Shamshabad, and Hyderabad rely on our specialists for cost control, GST compliance, and inventory audits.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India &amp; Global Export Manufacturing Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting multi-plant manufacturers across India and export-oriented OEMs supplying global markets with centralized cost accounting, multi-currency export reconciliation, and virtual CFO governance.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Manufacturing Sectors We Serve</h3>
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

export default ManufacturingClientele;