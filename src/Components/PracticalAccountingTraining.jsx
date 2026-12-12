import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const PracticalAccountingTraining = () => {
    const services = [
        { icon: '🧾', title: 'Live Voucher & Invoice Processing', desc: 'Hands-on practice recording real-world purchase bills, sales invoices, debit/credit notes, petty cash, and journal adjustments.' },
        { icon: '💻', title: 'TallyPrime & Zoho Books Practice', desc: 'End-to-end software execution covering company creation, ledger grouping, multi-godown inventory, cost centers, and automated BRS.' },
        { icon: '🏛️', title: 'Live GST Portal & ITC Reconciliation', desc: 'Practical walkthroughs of GSTR-1, GSTR-3B filing, GSTR-2B vs. books matching, RCM entries, e-Invoicing, and e-Way Bill generation.' },
        { icon: '📋', title: 'TDS, TCS & Income Tax Computation', desc: 'Step-by-step calculation, challan payment, quarterly TDS return filing (24Q/26Q), Form 16/16A downloads, and business ITR preparation.' },
        { icon: '👥', title: 'Payroll, PF, ESI & PT Processing', desc: 'Real-time salary structuring, attendance-linked payroll registers, statutory deductions, and monthly PF, ESI, and PT challan generation.' },
        { icon: '📑', title: 'Balance Sheet Finalization & Audits', desc: 'Closing books of accounts with depreciation schedules, prepaid/accrued provisions, ledger scrutiny, and statutory audit working papers.' },
        { icon: '📈', title: 'Accounting Excel & MIS Dashboards', desc: 'Building receivable/payable aging reports, cash flow forecasts, Pivot Tables, and automated reconciliation sheets in MS Excel.' },
        { icon: '🎯', title: 'Mock Assessments & Job Readiness', desc: 'Practical system tests, real-world accounting scenarios, resume optimization, and technical interview prep for immediate workplace readiness.' },
    ];

    const benefits = [
        '100% hands-on training using real business bills, bank statements, and tax portals', 'Confidence to manage complete company accounts independently from day one', 'Eliminate the gap between college theory and actual corporate accounting desks',
        'Direct exposure to live GST, TDS, Income Tax, and EPFO compliance workflows', 'Mastery of both TallyPrime and modern cloud accounting tools like Zoho Books', 'Ability to prepare accurate Trial Balances, P&L statements, and Balance Sheets',
        'Faster job placement and higher starting packages for commerce graduates', 'Sharper spreadsheet efficiency using practical Excel formulas and MIS templates', 'Up-to-date practical knowledge of the latest Indian tax and MCA audit rules',
        'Verified practical training certificate backed by practicing Chartered Accountants'
    ];

    const whyChooseUs = [
        'Mentored directly by practicing Chartered Accountants and senior accounting leads', '90% practical system-based execution with real-world industry case studies',
        'Live portal demonstrations for GST returns, TDS challans, e-Invoicing, and BRS', 'Small, interactive batch sizes ensuring 1-on-1 doubt clearing and code-free guidance',
        'Updated syllabus aligned with current GST Council, Income Tax, and Audit Trail norms', 'Ready-to-use accounting kit with Excel templates, SOPs, and closing checklists',
        'Tailored corporate workshops available for upskilling existing SME finance teams', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batch options',
        'Ongoing alumni support group for real-time troubleshooting at your workplace', 'Proven placement readiness through practical software tests and mock interviews'
    ];

    const deliverables = [
        'Real-World Bills, Vouchers & Bank Statement Case Kit', 'TallyPrime & Zoho Books Practical Exercise Workbook', 'Live GST, e-Invoicing & GSTR-2B Reconciliation Guide', 'TDS, Payroll, PF & ESI Statutory Computation Sheets',
        'Year-End Finalization & Audit Working Paper Templates', 'Advanced Excel MIS & Aging Analysis Spreadsheets', 'Practical System Test & Technical Interview Bank', 'Industry-Recognized Practical Accounting Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Freshers', 'Junior Accountants Seeking Senior Roles', 'CA, CMA & CS Articleship Trainees', 'SME Business Owners & Startup Founders',
        'Corporate Billing & Accounts Teams', 'Manufacturing & Trading Firm Staff', 'Retail, Supermarket & E-Commerce Teams', 'Real Estate & Construction Accounts Staff',
        'Hospital & Healthcare Billing Executives', 'IT, SaaS & Consulting Finance Teams', 'Logistics & Distribution Accounts Staff', 'Independent Bookkeepers & Tax Consultants'
    ];

    return (
        <>
            <Helmet>
                <title>Best Practical Accounting Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best practical accounting training & hands-on ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Practical Accounting Training services, Best Practical Accounting Training services, Practical Accounting Training service in Hyderabad, Practical Accounting Training service in India, Practical Accounting Training service in USA, Practical Accounting Training service in Australia, Practical Accounting Training service in Dubai, Practical Accounting Training service in UAE, Practical Accounting Training service in KSA, Practical Accounting Training service in Canada, Practical Accounting Training service in UK, Hands-On Accounting and Bookkeeping Course Hyderabad, Live TallyPrime SAP and QuickBooks Practical Training, Real-Time GST TDS and E-Invoice Filing Training, Balance Sheet Finalization and Bank Reconciliation Course, Practical ERP Accounting Workshops, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/practical-accounting-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Practical Accounting Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end practical accounting training services, hands-on bookkeeping courses, live TallyPrime, SAP, and QuickBooks practice, real-time GST and TDS filing, and balance sheet finalization across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/practical-accounting-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Practical Accounting Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best practical accounting training & hands-on ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Practical Accounting Training Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Go beyond textbook debits and credits. Learn real-world corporate accounting by working on live invoices, bank statements, TallyPrime, GST portals, TDS filings, and Balance Sheet finalization.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Live Vouchers', 'TallyPrime & Zoho', 'GST & TDS Portals', 'Finalization', 'Excel MIS'].map((tag, index) => (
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
                            Explore Practical Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/accounts-payable-outsourcing.jpg"
                            alt="Practical Accounting Training with Live Software and Tax Portals"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Real-World Accounting Experience Before Your First Day on the Job</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Employers today look for accountants who can handle live books, reconcile bank statements, and file error-free returns without hand-holding. Our Practical Accounting Training in Hyderabad and across India simulates a real corporate finance desk from day one.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Working directly with authentic business documents—purchase invoices, GST ledgers, payroll sheets, and bank feeds—you gain end-to-end command over TallyPrime, Zoho Books, statutory portals, and year-end financial finalization.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Practical Accounting Training Modules</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Practical Kits & Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🧾 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Learn With Our Finance Practitioners?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Practical Outcomes</h3>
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
                                <h3 className="h2 fw-bold mb-3">Practical Accounting Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Graduates, working bookkeepers, and corporate accounts teams across Hyderabad join our hands-on lab sessions and on-site workshops to master live TallyPrime, GST, TDS, and Balance Sheet finalization.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online Practical Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering interactive screen-share practical labs, real-world case kits, and customized corporate accounting upskilling across major Indian cities.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This Practical Training Is Built For</h3>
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

export default PracticalAccountingTraining;