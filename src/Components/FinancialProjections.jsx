import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const FinancialProjections = () => {
    const services = [
        { icon: '🚀', title: 'Multi-Year Financial Projections', desc: 'Building comprehensive 3-to-5 year integrated financial models (P&L, Balance Sheet, Cash Flow) tailored for strategic expansion.' },
        { icon: '💎', title: 'Valuation & DCF Modeling', desc: 'Discounted Cash Flow (DCF) models, terminal value assessments, and precedent transaction multiples for fundraising and M&A.' },
        { icon: '💼', title: 'Investor Pitch Deck Financials', desc: 'Audit-ready, visual financial projections and unit economics formatted for Venture Capital, Private Equity, and Angel investors.' },
        { icon: '🏦', title: 'Bank Loan & Credit Appraisal Models', desc: 'Structured CMA data reports, debt coverage ratio analysis (DSCR/ICR), and loan drawdown schedules for bank financing.' },
        { icon: '🔬', title: 'Sensitivity & Stress Testing', desc: 'Evaluating financial viability across optimistic, realistic, and conservative scenarios to manage risk under changing market dynamics.' },
        { icon: '📏', title: 'Unit Economics & LTV/CAC Analysis', desc: 'Granular projectable metrics focusing on Customer Lifetime Value, Acquisition Costs, Contribution Margins, and Payback periods.' },
        { icon: '🏭', title: 'CapEx & Project Viability Reports', desc: 'Financial feasibility models for new facility setups, product line extensions, real estate development, and machinery expansion.' },
        { icon: '📊', title: 'Capital Table & Dilution Modeling', desc: 'Simulating equity dilution across funding rounds, convertible note conversions, ESOP pools, and liquidation preferences.' },
    ];

    const benefits = [
        'Accelerate fundraising and bank loan approvals', 'Gain clarity on long-term capital requirements', 'Validate business model viability & unit margins',
        'Identify optimal capital structure (Debt vs. Equity)', 'Streamline due diligence with investor-ready models', 'Stress-test revenue assumptions against market risk',
        'Demonstrate clear ROI to board members and partners', 'Eliminate formula errors in complex spreadsheets', 'Customized metrics aligned with industry benchmarks',
        'Scalable 3-statement financial architecture'
    ];

    const whyChooseUs = [
        'Chartered Accountants & Certified Financial Modeling Experts', 'Custom-built dynamic models with full formula transparency',
        'Strict confidentiality and non-disclosure compliance', 'Proven track record with VC/PE funds and commercial banks',
        'Clear visual summaries and executive presentation decks', 'Incorporation of statutory tax and depreciation rules',
        'Interactive scenario switches (Base, Upside, Downside)', 'Dedicated FP&A consultant for model review & walk-throughs',
        'Fast turnaround times for critical deal deadlines', 'Comprehensive post-delivery adjustment support'
    ];

    const reportTypes = [
        '5-Year Integrated 3-Statement Model', 'DCF Valuation & Sensitivity Matrix', 'Bank CMA & DSCR Credit Report', 'Cap Table & Dilution Schedule',
        'SaaS / E-commerce Unit Economics', 'Project Viability & ROI Study', 'M&A Merger & Synergy Model', 'Investor Deck Financial Summary'
    ];

    const industries = [
        'Tech & SaaS Platforms', 'E-commerce & D2C Brands', 'Manufacturing & Heavy Industry', 'Healthcare, Biotech & Pharma',
        'Real Estate & Infrastructure', 'Renewable Energy & Cleantech', 'Logistics & Supply Chain', 'Hospitality & Leisure',
        'Fintech & Financial Services', 'Startups & Scale-ups', 'Education & EdTech', 'Consumer Services'
    ];


    return (
        <>
            <Helmet>
                <title>Best Financial Projections &amp; Modelling Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best financial projections & modelling services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada for growth."
                />

                <meta
                    name="keywords"
                    content="Financial Projections and Modelling services, Best Financial Projections and Modelling services, Financial Projections and Modelling service in Hyderabad, Financial Projections and Modelling service in India, Financial Projections and Modelling service in USA, Financial Projections and Modelling service in Australia, Financial Projections and Modelling service in Dubai, Financial Projections and Modelling service in UAE, Financial Projections and Modelling service in KSA, Financial Projections and Modelling service in Canada, Financial Projections and Modelling service in UK, Financial Projections Services Hyderabad, Financial Modelling Services, 3-Statement Financial Model, Investor Pitch Financial Projections, Startup Valuation and Cash Flow Modelling, Scenario and Sensitivity Analysis, Virtual CFO Financial Modelling, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/projections-financial-reports" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Financial Projections & Modelling Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Build investor-ready 3-statement financial models, multi-year revenue projections, cash flow forecasts, and scenario analyses with Lavin Advisors' financial projections and modelling services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/projections-financial-reports" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Financial Projections & Modelling Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best financial projections & modelling services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada for growth."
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
                                    Financial Projections and Modelling services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Secure capital and plan long-term growth with confidence. We craft investor-ready 3-statement financial projections, valuation models, and bank credit reports designed for results.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['5-Year Projections', 'DCF Valuation', 'Bank CMA Data', 'Unit Economics', 'Cap Table'].map((tag, index) => (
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
                            Explore Modeling Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Financial Projections and Valuation Modeling"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Robust Financial Modeling for Raising Capital & Strategic Decisions</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Investors, lenders, and board members demand clear, defensible, and well-structured financial forecasts. Our Financial Projections and Modeling Services in Hyderabad and across India bridge the gap between operational strategy and investor expectations.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether you are preparing for an equity pitch round, applying for bank credit facilities (CMA data), evaluating a major capital project, or planning a merger/acquisition, our financial experts deliver dynamic, fully integrated models tailored to your industry.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Financial Projection & Modeling Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Financial Models We Deliver</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    📈 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Financial Analysts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Financial Projections in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Scale-ups, tech ventures, and industrial firms in Hyderabad rely on thorough financial projections to raise equity capital and secure bank financing. We partner with founders and CFOs across major commercial hubs to present institutional-grade numbers.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Support for Growth Enterprises</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From startups preparing seed pitch decks to established corporations expanding across states, our financial modeling specialists assist leadership teams throughout India with robust 3-statement models and valuation decks.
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

export default FinancialProjections;