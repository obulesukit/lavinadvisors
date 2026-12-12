import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const HealthcareFinancialManagement = () => {
    const services = [
        { icon: '🏥', title: 'Revenue Cycle Management (RCM)', desc: 'End-to-end patient billing, cash-to-credit conversion tracking, claims submission, and aging analysis to minimize revenue leakage.' },
        { icon: '💳', title: 'TPA & Insurance Claims Reconciliation', desc: 'Streamlining Third-Party Administrator (TPA) settlement cycles, disallowance management, short-payment reconciliation, and write-off audits.' },
        { icon: '🩺', title: 'Doctor Payout & Share Structuring', desc: 'Automating fee-split calculations, visiting consultant guarantees, procedural share allocations, and TDS withholding tax compliance.' },
        { icon: '💊', title: 'Pharmacy & Surgical Inventory Control', desc: 'Implementing batch-wise FIFO inventory tracking, expiry date management, hospital store audits, and high-value implant reconciliations.' },
        { icon: '📜', title: 'GST & Medical Tax Compliance', desc: 'Navigating complex GST exemption rules, composite supplies (IPD vs. OPD billing), bio-medical waste tax treatment, and ITC restrictions.' },
        { icon: '🛏️', title: 'Bed-Costing & Departmental Profitability', desc: 'Analyzing ICU, OT, and ward-wise operational costs, unit margin performance, equipment ROI, and bed-occupancy financial ratios.' },
        { icon: '🛡️', title: 'Clinical Statutory & Healthcare Audits', desc: 'Ensuring compliance with the Clinical Establishments Act, PF/ESI nursing staff rules, bio-medical waste regulations, and NABH financial audits.' },
        { icon: '📊', title: 'Hospital Budgeting & Capital Management', desc: 'Structuring capital expenditure (CapEx) models for advanced medical devices, diagnostic equipment leasing, and new facility expansion.' },
    ];

    const benefits = [
        'Accelerate TPA and insurance claim settlements while reducing rejection rates', 'Plug revenue leakage across IPD, OPD, pharmacy, and diagnostic counters', 'Maintain transparent, automated doctor share calculations and timely payouts',
        'Prevent stock obsolescence and leakage in pharmacy and surgical stores', '100% compliance with complex healthcare GST rules and statutory taxes', 'Gain clear visibility into department-wise profitability (ICU, OT, Labs, Radiology)',
        'Improve hospital operating cash flow and working capital cycles', 'Audit-ready financial books meeting NABH and statutory healthcare standards', 'Streamline patient billing disputes with automated itemized charging',
        'Data-driven insights for strategic medical equipment investments'
    ];

    const whyChooseUs = [
        'Chartered Accountants & Healthcare Financial Controllers with deep domain experience', 'In-depth expertise in hospital ERP platforms (HIS/HMS, Tally, SAP, Oracle Health)',
        'Proven track record in optimizing Revenue Cycle Management (RCM) for multi-specialty hospitals', 'Specialized knowledge of Indian healthcare GST rules, TDS on doctor fees, and Clinical Acts',
        'Airtight TPA and government scheme (Ayushman Bharat, Aarogyasri) reconciliation frameworks', 'Actionable internal control setups for high-value surgical implants and pharmacy stocks',
        'Dedicated site-level healthcare finance leads and medical billing auditors', 'Fast-track preparation of hospital valuation decks and bank credit syndication files',
        'Transparent engagement terms with structured, milestone-based service delivery', 'Comprehensive training for hospital front-desk, billing, and accounting teams'
    ];

    const reportTypes = [
        'Hospital Revenue Cycle & Leakage Audit Report', 'TPA & Insurance Claims Reconciliation Summary', 'Doctor Payout & Consultant Share File', 'Pharmacy & Surgical Inventory Valuation Deck',
        'Healthcare GST & Tax Exemption Audit File', 'Department-Wise Profitability & Bed-Cost Analysis', 'Ayushman / Aarogyasri Scheme Settlement Log', 'NABH Financial & Statutory Compliance Checklist'
    ];

    const industries = [
        'Multi-Specialty & Super-Specialty Hospitals', 'Single-Specialty Clinics & Surgical Centers', 'Diagnostic Labs & Pathology Chains', 'Radiology & Advanced Imaging Centers',
        'Eye Care & Ophthalmic Hospitals', 'Dental Clinics & Chain Practices', 'IVF & Fertility Centers', 'Ayurveda, Wellness & Rehabilitation Centers',
        'Dialysis & Kidney Care Centers', 'Pharma Retail & Hospital Pharmacies', 'Home Healthcare & Telemedicine Providers', 'Medical Equipment & Device Manufacturers'
    ];


    return (
        <>
            <Helmet>
                <title>Best Healthcare Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best healthcare services, hospital accounting & medical billing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Healthcare services, Best Healthcare services, Healthcare service in Hyderabad, Healthcare service in India, Healthcare service in USA, Healthcare service in Australia, Healthcare service in Dubai, Healthcare service in UAE, Healthcare service in KSA, Healthcare service in Canada, Healthcare service in UK, Healthcare Accounting Services Hyderabad, Hospital and Clinic Accounting Outsourcing, Medical Billing and Revenue Cycle Management RCM, TPA Insurance Claim Reconciliation, Healthcare Payroll and Compliance, Pharmacy and Diagnostic Center Accounting, Healthcare Financial Reporting, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/healthcare" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Healthcare Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end healthcare services, hospital and clinic accounting, medical billing, TPA insurance reconciliation, and payroll compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/healthcare" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Healthcare Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best healthcare services, hospital accounting & medical billing in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta name="twitter:image" content="https://lavinadvisors.in/images/logo.png" />
            </Helmet>
            <div className="bg-dark text-white font-sans">
                {/* Hero Section */}
                <section className="about-us-section position-relative w-100 min-vh-100 d-flex flex-column justify-content-between p-4 p-md-5">
                    <div className="container my-auto">
                        <div className="row align-items-center py-5">
                            <div className="col-lg-8 col-md-10">
                                <h1 className="about-title display-3 fw-bold mb-0">
                                    Healthcare & Hospital
                                </h1>
                                <h1 className="about-subtitle display-3 fw-bold mb-4 text-warning">
                                    Financial Management Expertise
                                </h1>
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Optimize hospital revenue cycles, eliminate TPA claim leakages, and ensure flawless statutory tax compliance. We deliver specialized financial management and accounting solutions for healthcare institutions.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Revenue Cycle Management', 'TPA Reconciliation', 'Doctor Payouts', 'Pharmacy Inventory', 'Healthcare GST'].map((tag, index) => (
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
                            Explore Healthcare Financial Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Healthcare Financial Management and Hospital Accounting Expertise"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Precision Financial Engineering for Hospitals & Medical Institutions</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Managing complex medical billing, insurance write-offs, consultant payouts, and high-turnover pharmacy stocks requires domain-specific accounting discipline. Our Healthcare Financial Management Services in Hyderabad and nationwide empower hospitals and healthcare enterprises to maintain airtight financial control.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From end-to-end Revenue Cycle Management (RCM) and TPA disallowance audits to doctor share structuring, hospital GST applicability, bed-cost optimization, and NABH financial readiness, our specialized controllers turn healthcare operational data into strong balance sheet health.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Healthcare Financial Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Healthcare Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🏥 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Healthcare Finance Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Healthcare Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Healthcare Advisory in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Leading multi-specialty hospital chains, diagnostic networks, specialty clinics, and pharma entities across Hyderabad's healthcare corridors count on our financial controllers for end-to-end accounting and RCM optimization.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Healthcare Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting pan-India medical groups, diagnostic lab chains, and surgical centers with centralized financial controls, TPA claim audits, tax structuring, and statutory compliance.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Healthcare Sectors We Serve</h3>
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

export default HealthcareFinancialManagement;