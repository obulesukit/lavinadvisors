import React from 'react';
import { Helmet } from "react-helmet-async";

const TextilesAndGarmentsClientele = () => {
    const services = [
        { icon: '🧵', title: 'Style, Lot & BOM Cost Accounting', desc: 'Tracking yarn-to-garment Bill of Materials (BOM), dye-lot variances, fabric consumption yields, and order-wise CM (Cut & Make) costing.' },
        { icon: '📦', title: 'Fabric, Roll & Finished Stock Control', desc: 'Managing multi-warehouse inventory across grey fabric, dyed lots, trims, accessories, size/color SKU matrices, and dead-stock aging.' },
        { icon: '🔄', title: 'Job-Work & Stitching Unit Accounting', desc: 'Tracking outward/inward job-work challans (ITC-04) across spinning, weaving, dyeing, embroidery, and stitching units with wastage reconciliation.' },
        { icon: '🧾', title: 'Textile GST, Inverted Duty & Export Refunds', desc: 'Navigating multi-slab apparel GST rates, inverted duty structure ITC refunds, LUT exports, Duty Drawback, and RoSCTL compliance.' },
        { icon: '🏪', title: 'Wholesale, Showroom & E-Commerce Sync', desc: 'Reconciling B2B wholesale billing, multi-brand showroom POS sales, and marketplace settlements across Myntra, Ajio, Amazon, and Flipkart.' },
        { icon: '👷', title: 'Factory & Piece-Rate Payroll Compliance', desc: 'Managing shift-wise mill wages, piece-rate tailoring incentives, contract labor registers, PF, ESIC, PT, and Bonus Act statutory filings.' },
        { icon: '⚙️', title: 'Apparel ERP & POS Integration', desc: 'Connecting Ginesys, TallyPrime, SAP, Odoo, and Focus ERP production, barcode, and showroom modules directly with the General Ledger.' },
        { icon: '📊', title: 'Season-Wise Margin & Cash Flow MIS', desc: 'Delivering collection-wise gross margins, end-of-season markdown analysis, working capital cycle tracking, and statutory audit finalization.' },
    ];

    const benefits = [
        'True style-wise and order-wise garment margin visibility', 'Airtight control over fabric wastage, shrinkage, and cutting losses', '100% compliance with textile GST slabs, e-Way Bills, and ITC-04',
        'Faster recovery of GST inverted duty, RoSCTL, and export refunds', 'Accurate size-color-style SKU inventory across mills and showrooms', 'Clean reconciliation of multi-stage dyeing and stitching job work',
        'Zero-error marketplace settlement tracking for apparel D2C brands', 'Audit-ready financial statements and cost records for bank limits', 'Streamlined piece-rate tailoring and shift-wise mill payroll',
        'Chartered Accountant-led financial governance for scaling apparel brands'
    ];

    const whyChooseUs = [
        'Chartered Accountants and Textile & Apparel Finance Specialists', 'Deep domain knowledge across spinning, weaving, processing, RMG, and retail',
        'Hands-on expertise with apparel ERPs including Ginesys, TallyPrime, SAP, and Odoo', 'Proven track record in handling GST inverted duty and export incentive claims',
        'Strict job-work challan tracking to eliminate third-party material leakages', 'Comprehensive physical stock audits and slow-moving fashion inventory reviews',
        'End-to-end handling of factory labor compliance, PF, ESIC, and piece-rate wages', 'Actionable season-wise, channel-wise, and SKU-level profitability MIS reports',
        'Dedicated support for Hyderabad textile hubs, PAN-India clusters, and global exporters', 'Transparent engagement models tailored for mills, garment units, and fashion labels'
    ];

    const reportTypes = [
        'Style-Wise BOM & Fabric Consumption Variance Sheet', 'Job-Work Challan & ITC-04 Reconciliation Summary', 'Export RoSCTL, Duty Drawback & GST Refund Pack', 'Size-Color-Style Inventory & Dead-Stock Aging Log',
        'Showroom, Wholesale & Marketplace P&L Scorecard', 'Piece-Rate & Shift Payroll Statutory Register', 'GSTR-2B ITC & Inverted Duty Working File', 'Year-End Financial & Statutory Audit Finalization Pack'
    ];

    const industries = [
        'Spinning, Weaving & Composite Textile Mills', 'Dyeing, Printing & Fabric Processing Houses', 'Ready-Made Garment (RMG) Manufacturers', 'Knitwear, Hosiery & Athleisure Units',
        'Ethnic Wear, Saree & Handloom Enterprises', 'Apparel Exporters & International Buying Houses', 'Fashion Retail Chains & Brand Showrooms', 'Technical Textiles & Non-Woven Producers',
        'Home Furnishings, Linen & Carpet Makers', 'D2C & Omnichannel Fashion Brands', 'Wholesale Textile Traders & Distributors', 'Uniform & Institutional Apparel Suppliers'
    ];

    return (
        <>
            <Helmet>
                <title>Best Textiles &amp; Garments Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best textiles & garments services, apparel accounting & costing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Textiles and Garments services, Best Textiles and Garments services, Textiles and Garments service in Hyderabad, Textiles and Garments service in India, Textiles and Garments service in USA, Textiles and Garments service in Australia, Textiles and Garments service in Dubai, Textiles and Garments service in UAE, Textiles and Garments service in KSA, Textiles and Garments service in Canada, Textiles and Garments service in UK, Textile and Apparel Accounting Services Hyderabad, Garment Costing and Style-Wise Profitability, Yarn and Fabric Inventory Valuation, Job Work and Subcontracting Accounting, Export Documentation and Duty Drawback Compliance, Textile GST and E-Way Bill Management, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/textiles-and-garments" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Textiles & Garments Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end textiles and garments services, apparel accounting, style-wise costing, yarn and fabric inventory valuation, job work reconciliation, and export compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/textiles-and-garments" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Textiles & Garments Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best textiles & garments services, apparel accounting & costing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta name="twitter:image" content="https://lavinadvisors.in/images/logo.png" />
            </Helmet>

            <div className="bg-dark text-white font-sans">
                {/* Hero Section */}
                <section className="about-us-section position-relative w-100 overflow-hidden">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-8 col-md-10">
                                <h1 className="about-title display-3 fw-bold mb-20">
                                     Textiles and Garments services
                                </h1>
                                 
                                <p className="about-description mb-4 col-lg-9 fs-5 text-justify">
                                    Control yarn-to-garment production costs, streamline multi-stage job-work tracking, and maximize export &amp; GST refunds. We deliver specialized style costing, inventory management, and ERP accounting for textile mills, apparel manufacturers, and fashion brands across Hyderabad, India, and global markets.
                                </p>
                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {['Style & BOM Costing', 'Job-Work & ITC-04', 'Textile GST & Refunds', 'SKU Stock Control', 'Omnichannel MIS'].map((tag, index) => (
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
                                Explore Textiles &amp; Garments Solutions
                            </a>
                        </div>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.jpg"
                            alt="Textiles and Garments Accounting, Costing and Financial Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Precision Costing &amp; Tax Compliance for Textile &amp; Apparel Businesses</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Textile and garment enterprises navigate complex multi-stage processing, seasonal fashion cycles, high SKU variations, and evolving GST structures. Our Textiles &amp; Garments Accounting Services in Hyderabad, across India, and globally keep your unit costs tight and books audit-ready.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From style-wise BOM costing and dyeing/stitching job-work reconciliations to inverted duty GST refunds, RoSCTL export documentation, showroom POS syncing, and piece-rate payroll compliance, we align factory operations with executive financial reporting.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Textiles &amp; Garments Accounting Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Textiles &amp; Garments Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🧵 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Textile &amp; Apparel Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Textiles &amp; Garments Accounting in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Apparel manufacturers, wholesale textile markets, handloom enterprises, and fashion retail chains across Hyderabad and Telangana rely on our specialists for style costing, GST compliance, and stock audits.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Clusters &amp; Global Export Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting garment exporters and textile groups across major Indian hubs (Surat, Tiruppur, Ludhiana, Mumbai, Bengaluru, Delhi NCR) and international buying houses with centralized bookkeeping and export refund management.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Textile &amp; Apparel Sectors We Serve</h3>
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

export default TextilesAndGarmentsClientele;