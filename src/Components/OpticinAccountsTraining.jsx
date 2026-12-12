import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const OpticinAccountsTraining = () => {
    const services = [
        { icon: '💻', title: 'Opticin Accounts Setup & Configuration', desc: 'Hands-on mastery of company setup, Chart of Accounts, branch/store mapping, user permissions, and daily accounting navigation.' },
        { icon: '🧾', title: 'Billing, Vouchers & Daily Bookkeeping', desc: 'Practical execution of sales invoices, purchase bills, receipts, payments, debit/credit notes, and petty cash management.' },
        { icon: '🏛️', title: 'GST, e-Invoicing & Return Preparation', desc: 'Configuring HSN/SAC codes, GST tax slabs, e-Invoicing (IRN), e-Way Bills, and generating GSTR-1, GSTR-3B, and GSTR-2B reconciliations.' },
        { icon: '🏦', title: 'Banking, BRS & Vendor Settlements', desc: 'Managing multi-bank accounts, payment advices, cheque tracking, customer credit collections, and automated Bank Reconciliation Statements.' },
        { icon: '📦', title: 'Inventory & Store-to-Finance Sync', desc: 'Understanding how stock purchases, GRNs, SKU/batch transfers, retail billing, and returns automatically post to financial ledgers and COGS.' },
        { icon: '📋', title: 'TDS, TCS & Statutory Compliance', desc: 'Configuring TDS sections, automated vendor deductions, challan generation, quarterly TDS return prep, and audit trail enforcement.' },
        { icon: '📊', title: 'MIS Reports & Balance Sheet Finalization', desc: 'Generating branch-wise profitability, Trial Balances, Profit & Loss statements, Balance Sheets, cash flows, and aging reports.' },
        { icon: '🎓', title: 'Corporate Upskilling & Job Readiness', desc: 'Customized workshops for in-house finance teams alongside practical system assessments, resume prep, and mock interviews.' },
    ];

    const benefits = [
        '100% hands-on training using real-world Opticin Accounts workflows and live bills', 'Confidence to independently manage end-to-end accounts up to finalization', 'Seamless command over store billing, inventory sync, and ledger postings',
        'Zero-error GST billing, e-Invoicing, and GSTR-2B Input Tax Credit matching', 'Faster period-end closing and accurate Bank Reconciliation Statements (BRS)', 'Complete visibility into Accounts Payable, Accounts Receivable, and vendor aging',
        'Specialized accounting software proficiency valued by growing retail and SME employers', 'Ability to produce branch-wise P&L, cash flow, and executive MIS reports', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batches',
        'Industry-recognized Opticin Accounts Practical Training certificate'
    ];

    const whyChooseUs = [
        'Taught by experienced ERP accounting specialists and practicing Chartered Accountants', '90% practical system-based execution using authentic business vouchers and case studies',
        'End-to-end coverage from daily billing and voucher entry to year-end finalization', 'Small interactive batch sizes ensuring 1-on-1 system guidance and doubt resolution',
        'Updated curriculum aligned with the latest GST Council, e-Invoicing, and TDS rules', 'Complete practice kit including sample invoices, BRS sheets, and workflow SOPs',
        'Tailored corporate training programs built for upskilling existing finance and billing teams', 'Flexible learning modes across classroom labs in Hyderabad and live online sessions',
        'Ongoing alumni support group for real-time troubleshooting of workplace queries', 'Practical software tests and mock interviews for immediate career readiness'
    ];

    const deliverables = [
        'Opticin Accounts Setup & Navigation Handbook', 'Real-World Billing & Voucher Entry Case Kit', 'Inventory-to-Finance Integration Workbook', 'GST, e-Invoicing & GSTR-2B Reconciliation Guide',
        'TDS Configuration & Vendor Settlement Templates', 'Automated BRS & Aging Analysis Practice Sheets', 'Year-End Closing & Multi-Branch Audit Checklist', 'Industry-Recognized Opticin Accounts Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Graduates', 'Retail & Multi-Store Accounts Executives', 'Billing & Front-Desk Finance Staff', 'Junior & Senior Accountants',
        'Wholesale & Distribution Accounts Teams', 'Optical, Healthcare & Specialty Retail Staff', 'CA, CMA & Tax Consultancy Interns', 'SME Business Owners & Finance Managers',
        'Inventory & Warehouse Reconciliation Staff', 'Multi-Branch Franchise Accounts Teams', 'ERP End-Users & Finance Super-Users', 'Job Seekers Targeting Practical Accounting Roles'
    ];

     
    return (
        <>
      <Helmet>
        <title>Opticin Accounts Training in Hyderabad | Practical Accounting Course – Lavin Advisors</title>

        <meta
          name="description"
          content="Build job-ready accounting skills with Lavin Advisors' Opticin Accounts training in Hyderabad. Hands-on practical training covering billing, inventory tracking, GST & TDS compliance, vendor reconciliation, and daily financial reporting."
        />

        <meta
          name="keywords"
          content="Opticin Accounts Training Hyderabad, Opticin Accounting Course, Practical Accounting Training Hyderabad, Retail and Optical Accounting Course, Billing and Inventory Accounting Training, GST Compliance Training, Job-Oriented Accounts Training Hyderabad, Lavin Advisors"
        />

        <meta name="author" content="Lavin Advisors" />
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="IN-TG" />
        <meta name="geo.placename" content="Hyderabad" />

        <link rel="canonical" href="https://lavinadvisors.in/opticin-accounts-training" />

        {/* Open Graph / Social Sharing */}
        <meta property="og:title" content="Opticin Accounts Training in Hyderabad | Lavin Advisors" />
        <meta
          property="og:description"
          content="Practical, job-oriented Opticin Accounts training in Hyderabad covering real-time billing, inventory management, GST/TDS compliance, and financial reporting."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lavinadvisors.in/opticin-accounts-training" />
        <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Opticin Accounts Training in Hyderabad | Lavin Advisors" />
        <meta
          name="twitter:description"
          content="Master real-time billing, inventory accounting, and GST compliance with practical Opticin Accounts training in Hyderabad by Lavin Advisors."
        />
      </Helmet>
        <div className="bg-dark text-white font-sans">
            {/* Hero Section */}
            <section className="about-us-section position-relative w-100 min-vh-100 d-flex flex-column justify-content-between p-4 p-md-5">
                <div className="container my-auto">
                    <div className="row align-items-center py-5">
                        <div className="col-lg-8 col-md-10">
                            <h1 className="about-title display-3 fw-bold mb-0">
                                Opticin Accounts
                            </h1>
                            <h1 className="about-subtitle display-3 fw-bold mb-4 text-warning">
                                Practical Software Training
                            </h1>
                            <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                Master end-to-end accounting on Opticin through 100% hands-on training. Learn daily voucher processing, inventory-to-finance sync, GST e-Invoicing, TDS, BRS, and multi-branch financial finalization.
                            </p>
                            <div className="d-flex flex-wrap gap-2">
                                {['Opticin Accounts', 'Billing & Inventory', 'GST & e-Invoicing', 'AP / AR & BRS', 'MIS Finalization'].map((tag, index) => (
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
                        Explore Opticin Modules
                    </a>
                </div>
            </section>

            {/* Banner Section */}
            <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                    <img
                        src="./images/3.png"
                        alt="Opticin Accounts Practical Software Training and Financial Management"
                        className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                    />
                </div>
            </section>

            {/* Overview / About Section */}
            <section className="py-5 bg-dark">
                <div className="container py-4">
                    <div className="row justify-content-center">
                        <div className="col-lg-10 text-center">
                            <h2 className="display-6 fw-bold mb-4">Hands-On Opticin Accounts Mastery for Accurate Billing & Financial Control</h2>
                            <p className="fs-5 text-light opacity-75">
                                Businesses using Opticin need skilled accounting professionals who can seamlessly manage billing, stock movements, and statutory compliance without errors. Our Opticin Accounts Training in Hyderabad and across India delivers practical, desk-ready mastery.
                            </p>
                            <p className="fs-6 text-secondary mt-3">
                                From setting up ledgers, recording sales and purchase vouchers, and reconciling bank statements to managing GST/TDS compliance and finalizing Balance Sheets, every module is built around real workplace scenarios.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section id="services" className="py-5 bg-black">
                <div className="container py-4">
                    <div className="text-center mb-5">
                        <h2 className="display-5 fw-bold text-white">Our Opticin Accounts Training Curriculum</h2>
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
                    <h3 className="h2 fw-bold mb-4 text-warning">Core Opticin Kits & Learning Deliverables</h3>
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
                            <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Opticin Accounts Training?</h3>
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
                            <h3 className="h2 fw-bold mb-3">Opticin Accounts Training in Hyderabad</h3>
                            <p className="text-secondary fs-6 mb-4">
                                Commerce graduates, retail billing executives, and SME finance teams across Hyderabad join our practical lab sessions and on-site workshops to master Opticin Accounts, GST compliance, and financial reporting.
                            </p>
                             
                        </div>

                        <div className="col-lg-6">
                            <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                            <p className="text-secondary fs-6 mb-4">
                                Delivering instructor-led live online Opticin Accounts training, real-world billing case studies, and customized corporate finance upskilling across major Indian cities.
                            </p>
                             
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Train / Sectors Served */}
            <section className="py-5 bg-dark">
                <div className="container py-4 text-center">
                    <h3 className="h2 fw-bold mb-4">Who This Opticin Training Is Built For</h3>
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

export default OpticinAccountsTraining;