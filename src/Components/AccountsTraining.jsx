import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const AccountsTraining = () => {
    const services = [
        { icon: '📊', title: 'Practical Accounting & Bookkeeping', desc: 'Hands-on mastery of day-to-day voucher entries, ledger scrutiny, trial balance preparation, and finalization of P&L and Balance Sheets.' },
        { icon: '💻', title: 'TallyPrime & Cloud Software Mastery', desc: 'End-to-end practical training on TallyPrime, Zoho Books, and QuickBooks covering inventory, multi-godown tracking, and bank reconciliation.' },
        { icon: '🧾', title: 'GST Return Filing & Compliance', desc: 'Live portal practice covering GST registration, GSTR-1, GSTR-3B, GSTR-2B ITC reconciliation, e-Invoicing, and e-Way Bill generation.' },
        { icon: '🏛️', title: 'Income Tax, TDS & Payroll Compliance', desc: 'Practical computation and filing of ITRs, TDS returns (24Q/26Q), Form 16 generation, PF, ESI, and Professional Tax compliance.' },
        { icon: '📈', title: 'Advanced Excel & MIS Reporting', desc: 'Mastering Pivot Tables, XLOOKUP, macros, aging analysis, cash flow statements, and automated financial dashboards for management.' },
        { icon: '🔍', title: 'Audit Readiness & Year-End Closing', desc: 'Real-world exposure to statutory audit schedules, depreciation calculations, provisions, BRS, and MCA Audit Trail compliance.' },
        { icon: '🏢', title: 'Corporate Finance Team Upskilling', desc: 'Customized on-site and virtual training programs for in-house accounting teams to eliminate compliance errors and accelerate closing.' },
        { icon: '🎓', title: 'Career Mentorship & Placement Prep', desc: 'Resume structuring, practical accounting assessments, and mock technical interviews tailored for Accounts Executive and Senior Accountant roles.' },
    ];

    const benefits = [
        '100% practical, hands-on training using real-world business vouchers and invoices', 'Confidence to independently handle end-to-end accounts up to finalization', 'Live portal exposure to GST, Income Tax, TDS, and MCA filing workflows',
        'Faster career progression from junior bookkeeper to senior accountant roles', 'Reduced compliance penalties and reconciliation errors for corporate teams', 'Proficiency in both TallyPrime and modern cloud accounting platforms',
        'Stronger analytical skills through Advanced Excel and MIS dashboard reporting', 'Up-to-date curriculum aligned with the latest Indian tax amendments', 'Flexible weekday, weekend, and customized corporate batch schedules',
        'Industry-recognized completion certificate backed by practicing finance experts'
    ];

    const whyChooseUs = [
        'Trained directly by practicing Chartered Accountants and senior finance managers', 'Zero-theory-fluff approach focused 90% on live software and real business case studies',
        'Updated curriculum reflecting the latest GST Council, TDS, and Income Tax changes', 'Small batch sizes ensuring personalized mentorship and individual doubt resolution',
        'Hands-on practice with real-world GST, TDS, and e-Invoicing simulation portals', 'Comprehensive study kits including Excel templates, SOPs, and compliance checklists',
        'Dedicated corporate training modules tailored to your company’s specific ERP and industry', 'Flexible learning modes across classroom sessions in Hyderabad and live online batches',
        'Post-training support community for ongoing on-the-job accounting queries', 'Proven track record of placing graduates and upskilling SME finance departments'
    ];

    const deliverables = [
        'Practical Voucher & Live Case Study Workbook', 'TallyPrime & Cloud Accounting Practice Modules', 'GST, TDS & ITR Live Filing Checklists', 'Advanced Excel MIS & Reconciliation Templates',
        'Year-End Finalization & Audit Schedule Kit', 'Payroll, PF & ESI Statutory Computation Guide', 'Mock Interview & Technical Assessment Bank', 'Industry-Recognized Accounts Training Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Graduates', 'Aspiring Accounts Executives & Bookkeepers', 'SME Business Owners & Entrepreneurs', 'Corporate Finance & Billing Teams',
        'Manufacturing & Trading Unit Accountants', 'CA & Tax Consultancy Interns', 'E-Commerce & Retail Operations Staff', 'Real Estate & Construction Accounts Teams',
        'Healthcare & Hospital Billing Departments', 'IT, SaaS & Service Industry Finance Staff', 'Logistics & Supply Chain Accounts Teams', 'Freelance Bookkeepers & Tax Practitioners'
    ];


    return (
        <>
            <Helmet>
                <title>Best Accounts Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best accounts training, practical bookkeeping & ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Accounts Training services, Best Accounts Training services, Accounts Training service in Hyderabad, Accounts Training service in India, Accounts Training service in USA, Accounts Training service in Australia, Accounts Training service in Dubai, Accounts Training service in UAE, Accounts Training service in KSA, Accounts Training service in Canada, Accounts Training service in UK, Practical Accounts Training Hyderabad, Accounting and Bookkeeping Courses, TallyPrime SAP and QuickBooks Training, GST TDS and Payroll Compliance Training, Balance Sheet and Financial Reporting Course, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/accounts-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Accounts Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end accounts training services, practical bookkeeping courses, hands-on TallyPrime, SAP, and QuickBooks training, GST and TDS filing practice, and financial statement preparation across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/accounts-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Accounts Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best accounts training, practical bookkeeping & ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Accounts Training services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Bridge the gap between textbook theory and real-world corporate accounting. Master TallyPrime, GST filing, TDS, payroll, and MIS reporting through hands-on training led by practicing finance experts.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['TallyPrime & Zoho', 'GST & e-Invoicing', 'TDS & Income Tax', 'Advanced Excel', 'Live Projects'].map((tag, index) => (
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
                            Explore Training Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                             src="./img/accounting-outsourcing.jpg"
                            alt="Practical Accounts Training, TallyPrime and GST Compliance Workshop"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Building Job-Ready Accountants & High-Accuracy Corporate Finance Teams</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Modern businesses need accountants who can hit the ground running from day one. Our Practical Accounts Training in Hyderabad and across India equips graduates, working professionals, and corporate teams with hands-on mastery of real-world bookkeeping, software, and statutory compliance.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From recording complex GST invoices in TallyPrime and reconciling GSTR-2B to filing TDS returns, preparing payroll, and finalizing balance sheets in Excel, every module is designed around actual industry workflows.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Accounts Training Modules</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Training Resources & Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🎓 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Accounts Training?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career & Business Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Accounts Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Commerce graduates, working accountants, and corporate finance teams across Hyderabad attend our practical classroom workshops and on-site corporate training sessions for TallyPrime, GST, and taxation mastery.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering interactive instructor-led online training and customized enterprise finance upskilling programs for individuals and multi-branch companies across India.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This Training Is Built For</h3>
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

export default AccountsTraining;