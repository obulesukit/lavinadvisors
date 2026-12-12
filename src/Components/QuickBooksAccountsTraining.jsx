import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const QuickBooksAccountsTraining = () => {
    const services = [
        { icon: '☁️', title: 'QuickBooks Online Setup & Chart of Accounts', desc: 'Hands-on mastery of company setup, Chart of Accounts customization, user permissions, products/services lists, and opening balances.' },
        { icon: '🧾', title: 'Invoicing & Accounts Receivable (AR)', desc: 'Managing estimates, recurring invoices, customer statements, credit memos, payment links, and aging receivable collections.' },
        { icon: '📋', title: 'Vendor Bills & Accounts Payable (AP)', desc: 'Recording purchase orders, vendor bills, expense receipts, billable expenses, vendor credits, and scheduled batch payments.' },
        { icon: '🏦', title: 'Bank Feeds, Rules & Smart Reconciliation', desc: 'Connecting live bank and credit card feeds, building automated categorization rules, matching deposits, and monthly bank reconciliations.' },
        { icon: '🌍', title: 'Sales Tax, VAT & Multi-Currency', desc: 'Configuring US Sales Tax, UK VAT, and international tax agencies alongside multi-currency transactions and exchange gain/loss adjustments.' },
        { icon: '📦', title: 'Inventory, Projects & Class Tracking', desc: 'Tracking FIFO inventory quantities, cost of goods sold (COGS), project profitability, and department/location-wise class reporting.' },
        { icon: '👥', title: 'Payroll & 1099 Contractor Tracking', desc: 'Setting up employee payroll runs, time tracking, contractor profiles, 1099-NEC mapping, and statutory payroll liability reports.' },
        { icon: '🎓', title: 'Financial Reporting & ProAdvisor Prep', desc: 'Customizing Profit & Loss, Balance Sheet, and Cash Flow reports alongside mock tests for QuickBooks Online ProAdvisor Certification.' },
    ];

    const benefits = [
        '100% hands-on practice on live QuickBooks Online environments with real business data', 'Unlock high-paying US, UK, Canada, and Australia remote bookkeeping and KPO roles', 'Master automated bank feeds, categorization rules, and error-free monthly reconciliations',
        'Confidence to manage complete AR, AP, multi-currency, and project accounting', 'Ability to clean up messy historical books and prepare audit-ready financial statements', 'Practical command over US Sales Tax, UK VAT, and 1099 contractor workflows',
        'Faster month-end closing using recurring transactions and automated workflows', 'Structured readiness to clear the official QuickBooks Online ProAdvisor exam', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batch schedules',
        'Industry-recognized QuickBooks Accounts Practical Training certificate'
    ];

    const whyChooseUs = [
        'Taught by Certified QuickBooks ProAdvisors and practicing Chartered Accountants', '90% practical system-based execution using authentic US, UK, and global business case studies',
        'End-to-end coverage from daily bank feed matching to year-end financial finalization', 'Dedicated QuickBooks Online practice sandbox access for uninterrupted hands-on labs',
        'Small interactive batch sizes ensuring 1-on-1 doubt resolution and workflow reviews', 'Comprehensive practice kit with sample bank statements, invoices, and closing checklists',
        'Tailored corporate training programs built for KPO, BPO, and outsourced accounting teams', 'Flexible learning modes across classroom labs in Hyderabad and instructor-led online sessions',
        'Ongoing alumni support group for real-time troubleshooting of international client books', 'Practical bookkeeping tests, resume optimization, and mock interviews for global roles'
    ];

    const deliverables = [
        'Live QuickBooks Online Practice Sandbox Access', 'Chart of Accounts & Global Bookkeeping Handbook', 'Real-World US/UK Invoices & Bank Statement Case Kit', 'Bank Feed Rules & Monthly Reconciliation Workbook',
        'Sales Tax, VAT & 1099 Contractor Compliance Guide', 'Project, Class & Multi-Currency Tracking Templates', 'Month-End Close & ProAdvisor Exam Prep Question Bank', 'Industry-Recognized QuickBooks Training Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Graduates', 'US & UK KPO / Outsourced Accounting Teams', 'Aspiring Remote & Freelance Bookkeepers', 'Junior & Senior Accounts Executives',
        'CA, CPA & ACCA Students & Interns', 'E-Commerce & Shopify Store Accountants', 'IT, SaaS & Consulting Agency Finance Staff', 'Real Estate & Property Management Teams',
        'Healthcare & Dental Practice Bookkeepers', 'Hospitality & Service Business Accountants', 'SME Business Owners & Startup Founders', 'Job Seekers Targeting Global Cloud Accounting'
    ];


    return (
        <>
            <Helmet>
                <title>Best QuickBooks Accounts Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best QuickBooks accounts training & bookkeeping courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="QuickBooks Accounts Training services, Best QuickBooks Accounts Training services, QuickBooks Accounts Training service in Hyderabad, QuickBooks Accounts Training service in India, QuickBooks Accounts Training service in USA, QuickBooks Accounts Training service in Australia, QuickBooks Accounts Training service in Dubai, QuickBooks Accounts Training service in UAE, QuickBooks Accounts Training service in KSA, QuickBooks Accounts Training service in Canada, QuickBooks Accounts Training service in UK, Practical QuickBooks Online and Desktop Course Hyderabad, QuickBooks Invoicing Bank Feeds and Reconciliation Training, QuickBooks Accounts Payable Receivable and Payroll Course, QuickBooks Multi-Currency VAT and GST Compliance Training, Job-Oriented QuickBooks Cloud Bookkeeping Course, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/quickbooks-accounts-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best QuickBooks Accounts Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end QuickBooks accounts training services, practical QuickBooks Online and Desktop courses, invoicing, automated bank feeds and reconciliation, payroll, multi-currency bookkeeping, and tax compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/quickbooks-accounts-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best QuickBooks Accounts Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best QuickBooks accounts training & bookkeeping courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    QuickBooks Accounts Training Services
                                </h1>

                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Build a global accounting career with 100% hands-on QuickBooks Online training. Master Chart of Accounts, automated bank feeds, AR/AP, multi-currency, Sales Tax/VAT, and financial reporting for US, UK, and international businesses.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['QuickBooks Online', 'Bank Feeds & BRS', 'US / UK Bookkeeping', 'Multi-Currency', 'ProAdvisor Prep'].map((tag, index) => (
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
                            Explore QuickBooks Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/quickbooks-accounts-training.jpeg"
                            alt="QuickBooks Accounts Practical Cloud Bookkeeping Training"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Hands-On QuickBooks Mastery for Global Cloud Bookkeeping & KPO Careers</h2>
                                <p className="fs-5 text-light opacity-75">
                                    QuickBooks is the leading cloud accounting platform for millions of businesses across the US, UK, Canada, and Australia. Our QuickBooks Accounts Training in Hyderabad and across India equips accountants, graduates, and KPO teams with complete practical command over international bookkeeping.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From setting up clean Charts of Accounts and automating bank feed reconciliations to managing AR/AP, multi-currency transactions, Sales Tax/VAT, and month-end financial reporting, every session is built on real global client workflows.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our QuickBooks Training Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core QuickBooks Kits & Learning Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    ☁️ {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our QuickBooks Training?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career & Global Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">QuickBooks Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Commerce graduates, aspiring global bookkeepers, and KPO finance teams across Hyderabad join our practical classroom labs and corporate workshops to master QuickBooks Online and international accounting workflows.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering interactive live online QuickBooks Online training with cloud practice sandboxes, US/UK client case studies, and customized KPO upskilling across India.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This QuickBooks Training Is Built For</h3>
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

export default QuickBooksAccountsTraining;