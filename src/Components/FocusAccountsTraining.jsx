import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const FocusAccountsTraining = () => {
    const services = [
        { icon: '💻', title: 'Focus ERP Setup & Master Configuration', desc: 'Hands-on mastery of Focus 8, Focus 9, and Focus X company creation, Chart of Accounts, cost centers, user security roles, and voucher customization.' },
        { icon: '🧾', title: 'Vouchers, AP/AR & Multi-Branch Accounting', desc: 'Practical execution of sales invoices, purchase bills, receipts, payments, debit/credit notes, PDC management, and inter-branch postings.' },
        { icon: '🏛️', title: 'GST, e-Invoicing & GCC VAT Compliance', desc: 'Configuring Indian GST slabs, HSN/SAC codes, direct e-Invoicing (IRN), e-Way Bills, GSTR-1/3B/2B exports, and Middle East VAT workflows.' },
        { icon: '🏦', title: 'Banking, BRS & Payment Settlements', desc: 'Managing multi-bank ledgers, cheque printing, bill-wise adjustments, customer credit limits, and automated Bank Reconciliation Statements (BRS).' },
        { icon: '📦', title: 'Inventory, Warehouse & Manufacturing BOM', desc: 'Tracking multi-warehouse stock, batch/expiry controls, FIFO/Weighted Average valuation, purchase orders, GRNs, and Bill of Materials (BOM).' },
        { icon: '📋', title: 'TDS, TCS & Fixed Asset Management', desc: 'Configuring TDS sections, automated vendor deductions, quarterly return reports, fixed asset depreciation schedules, and audit trail logs.' },
        { icon: '📊', title: 'Multi-Currency & MIS Financial Reporting', desc: 'Handling foreign exchange gain/loss, consolidated Trial Balances, Profit & Loss statements, Balance Sheets, cash flows, and aging analysis.' },
        { icon: '🎓', title: 'Corporate Upskilling & Placement Prep', desc: 'Tailored on-site workshops for enterprise finance teams alongside practical Focus ERP system tests, resume prep, and mock interviews.' },
    ];

    const benefits = [
        '100% hands-on practice on live Focus ERP environments with real business bills', 'Confidence to independently manage end-to-end accounts up to Balance Sheet finalization', 'High-demand ERP skill sought across India and Gulf (UAE, Saudi, Oman) markets',
        'Complete command over multi-branch, multi-warehouse, and multi-currency accounting', 'Zero-error GST billing, e-Invoicing, e-Way Bills, and GSTR-2B ITC matching', 'Seamless understanding of how procurement, sales, and inventory post to finance',
        'Faster month-end closing with automated BRS and bill-wise vendor/customer settlements', 'Ability to generate custom MIS, profitability, and aging reports for management', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batch schedules',
        'Industry-recognized Focus Accounts Practical Training certificate upon completion'
    ];

    const whyChooseUs = [
        'Taught by experienced Focus ERP functional trainers and practicing Chartered Accountants', '90% practical system-based execution using authentic trading, retail, and manufacturing case studies',
        'End-to-end coverage across Focus 8, Focus 9, and Focus X accounting and inventory modules', 'Dedicated live practice environment for uninterrupted daily voucher and reporting exercises',
        'Small interactive batch sizes ensuring 1-on-1 configuration debugging and doubt clearing', 'Updated curriculum aligned with the latest Indian GST, e-Invoicing, TDS, and GCC VAT norms',
        'Comprehensive practice kit with sample invoices, BRS statements, and workflow SOPs', 'Customized corporate training programs tailored for existing enterprise finance teams',
        'Flexible learning modes across classroom labs in Hyderabad and instructor-led online batches', 'Practical software assessments and mock interviews for immediate India and Gulf job readiness'
    ];

    const deliverables = [
        'Focus ERP Setup, Masters & Navigation Handbook', 'Real-World Trading & Manufacturing Voucher Case Kit', 'Inventory, Warehouse & BOM Integration Workbook', 'GST, e-Invoicing & GCC VAT Configuration Guide',
        'TDS Deductions & Bill-Wise Settlement Templates', 'Automated BRS & Multi-Currency Practice Sheets', 'Year-End Closing, Audit Trail & MIS Report Checklist', 'Industry-Recognized Focus Accounts Training Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Graduates', 'Aspiring Gulf / Middle East Accountants', 'Junior & Senior Accounts Executives', 'Trading, Wholesale & Distribution Teams',
        'Manufacturing & Engineering Finance Staff', 'Retail, Supermarket & FMCG Chains', 'Construction & Contracting Accounts Teams', 'CA, CMA & Tax Consultancy Interns',
        'SME Business Owners & Finance Managers', 'Warehouse & Inventory Reconciliation Staff', 'Multi-Branch Enterprise Finance Teams', 'Job Seekers Targeting Focus ERP Roles'
    ];


    return (
        <>
            <Helmet>
                <title>Best Focus Accounts Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Focus accounts training & Focus ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Focus Accounts Training services, Best Focus Accounts Training services, Focus Accounts Training service in Hyderabad, Focus Accounts Training service in India, Focus Accounts Training service in USA, Focus Accounts Training service in Australia, Focus Accounts Training service in Dubai, Focus Accounts Training service in UAE, Focus Accounts Training service in KSA, Focus Accounts Training service in Canada, Focus Accounts Training service in UK, Practical Focus ERP Accounting Course Hyderabad, Focus 9 and Focus 8 Software Training, Focus Billing Inventory and Warehouse Accounting, Focus GST VAT and E-Invoicing Training, Focus Ledger Reconciliation and Financial Reporting, Job-Oriented Focus ERP Bookkeeping Course, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/focus-accounts-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Focus Accounts Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Focus accounts training services, practical Focus ERP accounting courses, Focus 9 and Focus 8 billing and inventory management, GST and VAT compliance, and financial reporting across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/focus-accounts-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Focus Accounts Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Focus accounts training & Focus ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                     Focus Accounts Training Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Master enterprise accounting on Focus ERP through 100% hands-on lab training. Learn multi-branch bookkeeping, inventory-to-finance sync, GST e-Invoicing, GCC VAT, BRS, and Balance Sheet finalization.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Focus 9 & Focus X', 'GST & GCC VAT', 'Inventory & BOM', 'Multi-Currency', 'MIS Finalization'].map((tag, index) => (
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
                            Explore Focus Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/focus-accounts-training.jpeg"
                            alt="Focus ERP Accounts Practical Software Training and Financial Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Hands-On Focus ERP Mastery for High-Growth Indian & Gulf Enterprises</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Focus ERP is widely adopted by trading, manufacturing, and distribution enterprises across India and the Middle East. Our Focus Accounts Training in Hyderabad and nationwide equips graduates, accountants, and corporate teams with complete practical command over the platform.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From configuring Charts of Accounts and recording multi-branch vouchers to managing GST/VAT compliance, warehouse inventory integration, automated bank reconciliations, and year-end finalization, every session is built around real workplace workflows.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Focus Accounts Training Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Focus Kits & Learning Deliverables</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Focus Accounts Training?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career & Enterprise Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Focus Accounts Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Commerce graduates, aspiring Gulf accountants, and enterprise finance teams across Hyderabad attend our hands-on Focus ERP classroom labs and on-site workshops to master Focus 9 and Focus X accounting.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India & Gulf Live Online Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering interactive live online Focus ERP accounting training, real-world multi-branch case studies, and customized corporate finance upskilling across India and Middle East markets.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This Focus Training Is Built For</h3>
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

export default FocusAccountsTraining;