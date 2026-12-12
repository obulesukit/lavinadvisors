import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const TallyTraining = () => {
    const services = [
        { icon: '💻', title: 'TallyPrime Setup & Fundamentals', desc: 'Hands-on mastery of company creation, Chart of Accounts, ledger grouping, voucher types, keyboard shortcuts, and Edit Log configuration.' },
        { icon: '🧾', title: 'GST, e-Invoicing & e-Way Bills in Tally', desc: 'Practical execution of GST-compliant billing, HSN/SAC configuration, direct e-Invoicing (IRN), e-Way Bill generation, and GSTR-1/3B/2B exports.' },
        { icon: '📦', title: 'Advanced Inventory & Manufacturing BOM', desc: 'Managing stock groups, multi-godown transfers, batch and expiry tracking, FIFO/LIFO valuation, purchase orders, and Bill of Materials (BOM).' },
        { icon: '🏦', title: 'Banking, BRS & Cheque Management', desc: 'Recording post-dated cheques, cheque printing, payment advice generation, and automated Bank Reconciliation Statements (BRS) in TallyPrime.' },
        { icon: '🏛️', title: 'TDS, TCS & Payroll Management', desc: 'Configuring TDS nature of payments, automated deductions, Form 26Q exports, employee attendance, salary structures, and PF/ESI payroll processing.' },
        { icon: '📊', title: 'MIS Reports & Financial Finalization', desc: 'Generating and interpreting Trial Balances, Profit & Loss accounts, Balance Sheets, cash flow statements, ratio analysis, and aging reports.' },
        { icon: '🔒', title: 'Data Security, Backup & Tally Audit', desc: 'Setting up user roles, TallyVault encryption, automated cloud/local backups, data splitting for new financial years, and MCA Audit Trail controls.' },
        { icon: '🎓', title: 'Corporate Upskilling & Placement Prep', desc: 'Customized workshops for SME finance teams alongside practical software tests, resume reviews, and mock interviews for job-ready graduates.' },
    ];

    const benefits = [
        '100% hands-on practice on the latest TallyPrime interface with real business bills', 'Master fast, keyboard-driven voucher entry to boost daily workplace productivity', 'Confidence to handle end-to-end GST billing, e-Invoicing, and return exports',
        'Complete command over multi-godown inventory, batch tracking, and manufacturing BOM', 'Zero-error bank reconciliations, receivable/payable tracking, and bill-wise settlements', 'Practical mastery of TDS deductions, payroll processing, and year-end data splitting',
        'Higher employability for Accounts Executive, Billing, and Tally Operator roles', 'Ability to generate accurate MIS, cash flow, and audit-ready financial statements', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batch schedules',
        'Industry-recognized TallyPrime Practical Training certificate upon completion'
    ];

    const whyChooseUs = [
        'Taught by certified Tally functional specialists and practicing Chartered Accountants', '90% practical lab-based training using real-world trading, service, and manufacturing scenarios',
        'Updated curriculum covering the latest TallyPrime releases, GST IMS, and Edit Log features', 'Small batch sizes ensuring personalized system guidance and 1-on-1 doubt resolution',
        'Complete practice kit with sample invoices, bank statements, and Tally shortcut guides', 'Dedicated corporate training modules tailored to your organization’s specific workflows',
        'Live demonstrations of Tally-to-GST-Portal JSON uploads and GSTR-2B reconciliation', 'Flexible learning modes across classroom labs in Hyderabad and interactive online sessions',
        'Ongoing alumni support group for real-time troubleshooting of on-the-job Tally queries', 'Practical system assessments and mock technical interviews for immediate job readiness'
    ];

    const deliverables = [
        'TallyPrime Keyboard Shortcuts & Setup Handbook', 'Real-World Trading & Manufacturing Voucher Case Kit', 'GST, e-Invoicing & GSTR-2B Reconciliation Workbook', 'Multi-Godown Inventory & BOM Practice Exercises',
        'TDS, Payroll, PF & ESI Configuration Guide', 'Automated BRS & Bill-Wise Settlement Templates', 'Year-End Closing, Data Split & Audit Trail Checklist', 'Industry-Recognized TallyPrime Training Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Graduates', 'Aspiring Tally Operators & Billing Executives', 'Junior Accountants Upskilling to TallyPrime', 'SME Business Owners & Retail Traders',
        'CA, CMA & Tax Consultancy Interns', 'Manufacturing & Inventory Store Managers', 'Wholesale, Distribution & FMCG Staff', 'E-Commerce & Supermarket Accounts Teams',
        'Real Estate & Construction Billing Staff', 'Pharma & Medical Distribution Accountants', 'Logistics, Transport & Supply Chain Staff', 'Corporate Finance & Back-Office Teams'
    ];

    return (
        <>
            <Helmet>
                <title>Best Tally Accounting Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Tally accounting training & TallyPrime courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Tally Accounting Training services, Best Tally Accounting Training services, Tally Accounting Training service in Hyderabad, Tally Accounting Training service in India, Tally Accounting Training service in USA, Tally Accounting Training service in Australia, Tally Accounting Training service in Dubai, Tally Accounting Training service in UAE, Tally Accounting Training service in KSA, Tally Accounting Training service in Canada, Tally Accounting Training service in UK, Practical TallyPrime Course Hyderabad, TallyPrime GST E-Invoice and E-Way Bill Training, Tally TDS Payroll and Inventory Management Course, Tally Bank Reconciliation and Balance Sheet Finalization, Job-Oriented Tally ERP 9 and TallyPrime Training, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/tally-accounting-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Tally Accounting Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Tally accounting training services, practical TallyPrime and Tally ERP 9 courses, live GST e-invoicing and e-way bill setup, TDS, payroll, inventory management, and balance sheet finalization across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/tally-accounting-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Tally Accounting Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Tally accounting training & TallyPrime courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Tally Accounting Training Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Become a job-ready TallyPrime professional through 100% hands-on lab training. Master accounting vouchers, GST e-Invoicing, advanced inventory, payroll, banking, and year-end finalization with real business data.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['TallyPrime', 'GST & e-Invoicing', 'Inventory & BOM', 'Payroll & TDS', 'BRS & Finalization'].map((tag, index) => (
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
                            Explore Tally Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/tally-training.jpeg"
                            alt="Practical TallyPrime Training, GST Billing and Inventory Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Hands-On TallyPrime Mastery Built for Real Workplace Demands</h2>
                                <p className="fs-5 text-light opacity-75">
                                    TallyPrime is the most widely used accounting software across Indian businesses. Our Tally Training in Hyderabad and nationwide moves far beyond basic data entry—equipping students, accountants, and corporate teams with complete operational command.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From configuring GST ledgers, generating e-Invoices, and reconciling GSTR-2B to managing multi-godown manufacturing stock, processing payroll, and finalizing audit-ready Balance Sheets, you learn every feature through live business case studies.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Tally Training Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Tally Kits & Learning Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    💻 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Tally Training?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career & Skill Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Tally Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Commerce students, aspiring billing executives, and SME accounting teams across Hyderabad join our practical TallyPrime lab batches and on-site corporate workshops for complete software mastery.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering interactive screen-share TallyPrime training, real-world voucher practice kits, and tailored corporate finance upskilling programs across major Indian cities.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This Tally Training Is Built For</h3>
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

export default TallyTraining;