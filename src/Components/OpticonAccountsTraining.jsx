import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";

const OpticonAccountsTraining = () => {
    const services = [
        { icon: '🏢', title: 'Company Setup & Chart of Accounts', desc: 'Hands-on configuration of company profiles, financial years, ledgers, account groups, cost centers, and opening balances in Opticon.' },
        { icon: '🧾', title: 'GST Billing, Invoicing & Vouchers', desc: 'Practical entry of B2B/B2C sales invoices, purchase bills, debit/credit notes, receipts, payments, contra, and journal vouchers.' },
        { icon: '📦', title: 'Inventory, Stock & Batch Management', desc: 'Complete control over item masters, HSN codes, unit conversions, multi-warehouse stock transfers, batch tracking, and stock valuation.' },
        { icon: '💳', title: 'Accounts Receivable & Payable Tracking', desc: 'Bill-by-bill customer and vendor ledger reconciliation, credit limit monitoring, aging analysis, and automated payment follow-up workflows.' },
        { icon: '🏦', title: 'Banking & Bank Reconciliation (BRS)', desc: 'Managing cashbooks, multi-bank transactions, cheque printing, PDC tracking, and accurate bank statement reconciliation.' },
        { icon: '📊', title: 'GST Reports, e-Way Bill & Return Prep', desc: 'Generating accurate GSTR-1, GSTR-2B ITC matching summaries, GSTR-3B tax liability reports, HSN summaries, and e-Way Bill data directly from Opticon.' },
        { icon: '📈', title: 'MIS Reports & Final Accounts', desc: 'Preparing Trial Balance, Trading & Profit & Loss Account, Balance Sheet, party-wise profitability, and daily management MIS dashboards.' },
        { icon: '🎯', title: 'Live Business Projects & Job Readiness', desc: 'Working on real retail, wholesale, and distribution datasets with software tests, resume building, and interview preparation.' },
    ];

    const benefits = [
        'Gain 100% practical command over Opticon accounting, billing, and inventory modules', 'Handle end-to-end daily vouchers, GST invoicing, and party reconciliations independently', 'Master stock valuation, multi-godown tracking, and retail/distribution workflows',
        'Generate accurate GSTR-1, GSTR-3B, and ITC reconciliation reports without manual errors', 'Qualify for Accounts Executive, Billing Operator, and ERP Accountant roles', 'Higher employability across retail chains, distributors, pharmacies, and SMEs',
        'Confidence to finalize Trial Balance, P&L, and Balance Sheet reports in Opticon', 'Ideal for B.Com, M.Com, BBA, MBA students, freshers, and working accountants',
        'Flexible weekday, weekend, Hyderabad classroom lab, and live online batches', 'Industry-recognized certification backed by practical assessments and placement support'
    ];

    const whyChooseUs = [
        'Curriculum designed by practicing Chartered Accountants and experienced ERP specialists', '90% hands-on lab training using real-time retail, trading, and distribution workflows',
        'Step-by-step mastery from company creation and GST setup to year-end finalization', 'Live practice with authentic purchase bills, sales registers, and bank statements',
        'Small batch sizes ensuring personalized 1-on-1 guidance and instant doubt resolution', 'Updated training aligned with the latest GST Council rules, HSN norms, and e-Invoicing',
        'Pre-placement grooming with practical Opticon software tests and mock interviews', 'Structured practice datasets, notes, and recorded sessions for easy revision',
        'Accessible classroom training in Hyderabad and interactive live online batches across India', 'Dedicated placement cell connecting certified candidates with SMEs, retail businesses, and CA firms'
    ];

    const deliverables = [
        'Opticon Company Setup & Ledger Configuration Workbook', 'Retail, Wholesale & Distribution Sample Bills Dataset', 'GST Billing, HSN Setup & Return Reporting Manual', 'Inventory, Batch & Warehouse Management Practice Kit',
        'Bank Reconciliation (BRS) & Aging Analysis Templates', 'Trial Balance & Final Accounts Checklist in Opticon', 'Accounts & ERP Software Interview Question Bank', 'Opticon Accounts Training Completion Certificate'
    ];

    const industries = [
        'B.Com, M.Com & BBA Fresh Graduates', 'Retail & Supermarket Accounts Executives', 'Wholesale & FMCG Distribution Accountants', 'Pharmacy & Healthcare Billing Staff',
        'Optical & Lifestyle Store Back-Office Teams', 'SME & Startup Bookkeepers', 'CA & Tax Consultancy Interns', 'Junior Accountants Upgrading ERP Skills',
        'Inventory & Warehouse Accounts Coordinators', 'Career-Restart Candidates & Homemakers', 'Non-Commerce Graduates Entering Accounting', 'Freelance Accounting & GST Practitioners'
    ];

    return (
        <>
            <Helmet>
                <title>Best Opticon Accounts Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Opticon accounts training & Opticon ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Opticon Accounts Training services, Best Opticon Accounts Training services, Opticon Accounts Training service in Hyderabad, Opticon Accounts Training service in India, Opticon Accounts Training service in USA, Opticon Accounts Training service in Australia, Opticon Accounts Training service in Dubai, Opticon Accounts Training service in UAE, Opticon Accounts Training service in KSA, Opticon Accounts Training service in Canada, Opticon Accounts Training service in UK, Practical Opticon ERP Accounting Course Hyderabad, Opticon Billing Inventory and Stock Management Training, Opticon GST E-Invoicing and Return Filing Course, Opticon Ledger Reconciliation and Financial Reporting, Job-Oriented Opticon Software Bookkeeping Training, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/opticon-accounts-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Opticon Accounts Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Opticon accounts training services, practical Opticon ERP accounting courses, billing and inventory management, GST e-invoicing and return filing, and financial statement preparation across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/opticon-accounts-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Opticon Accounts Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Opticon accounts training & Opticon ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Opticon Accounts Training Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5 text-justify">
                                    Build job-ready expertise in Opticon accounting, GST billing, and inventory management through 100% practical, hands-on training. Learn end-to-end voucher entry, party reconciliation, tax reporting, and Balance Sheet finalization on real business datasets.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Opticon ERP & Billing', 'GST & e-Way Bill', 'Inventory & Batch Control', 'Live Company Data', 'Placement Assistance'].map((tag, index) => (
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
                            Explore Opticon Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/opticon-accounts-training.jpeg"
                            alt="Opticon Accounts Training with Practical GST Billing and Inventory Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Complete Practical Mastery of Opticon Accounting &amp; Billing</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Retail outlets, wholesale distributors, healthcare stores, and growing SMEs rely on Opticon for fast GST invoicing, stock tracking, and day-to-day accounting. Our Opticon Accounts Training in Hyderabad and across India equips you with the exact operational skills employers look for.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From configuring ledgers and tax masters to managing multi-godown inventory, reconciling bank statements, extracting GST return summaries, and finalizing financial statements, you practice every workflow step-by-step under expert mentorship.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Opticon Accounts Training Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Training Kits &amp; Practical Deliverables</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Opticon Training?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career &amp; Skill Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Opticon Accounts Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Students, job seekers, and retail/distribution accounting professionals across Hyderabad join our classroom labs for hands-on Opticon software practice, GST compliance training, and direct placement assistance.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India &amp; Global Live Online Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Attend instructor-led live online Opticon Accounts Training from anywhere in India or abroad with cloud software access, real-world business assignments, recorded sessions, and career support.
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

export default OpticonAccountsTraining;