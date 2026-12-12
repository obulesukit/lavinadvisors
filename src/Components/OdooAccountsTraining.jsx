import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const OdooAccountsTraining = () => {
    const services = [
        { icon: '⚙️', title: 'Odoo Accounting Setup & Localization', desc: 'Hands-on configuration of Indian Localization (l10n_in), Chart of Accounts, fiscal positions, journals, tax groups, and multi-company structures.' },
        { icon: '🧾', title: 'Invoicing, Vendor Bills & AI OCR', desc: 'Managing customer invoices, recurring billing, credit notes, vendor bills, and AI-powered document digitization for faster bookkeeping.' },
        { icon: '🏛️', title: 'Indian GST, e-Invoicing & TDS in Odoo', desc: 'Practical setup of HSN/SAC codes, automated CGST/SGST/IGST rules, direct IRP e-Invoicing, e-Way Bills, TDS deductions, and GSTR-1/3B/2B reports.' },
        { icon: '🏦', title: 'Bank Sync & Smart Reconciliation', desc: 'Importing bank feeds, configuring automated reconciliation models, batch payments, payment follow-ups, and real-time Bank Reconciliation.' },
        { icon: '📊', title: 'Analytic Accounting & Budget Controls', desc: 'Setting up analytic accounts, distribution models, project/department cost tracking, and budget vs. actual variance analysis.' },
        { icon: '🏢', title: 'Assets, Depreciation & Deferred Entries', desc: 'Automating fixed asset depreciation schedules, deferred revenue/expense recognition, multi-currency revaluations, and lock dates.' },
        { icon: '🔗', title: 'ERP Module Integration (Sales, Purchase & Stock)', desc: 'Mastering automated accounting entries triggered by Sales Orders, Purchase Orders, Inventory Valuation (AVCO/FIFO), and POS sessions.' },
        { icon: '🎓', title: 'Corporate Upskilling & Consultant Prep', desc: 'Tailored workshops for enterprise finance teams alongside real-time Odoo Accounting case studies, assessments, and job-readiness mentoring.' },
    ];

    const benefits = [
        '100% hands-on training on live Odoo Accounting environments with real business data', 'Master end-to-end Indian GST, e-Invoicing, and TDS workflows inside Odoo ERP', 'Confidence to manage multi-company and multi-currency financial operations',
        'Automate repetitive bank reconciliations using Odoo’s smart reconciliation models', 'Deep understanding of real-time integration across Sales, Purchase, Inventory, and Finance', 'Build dynamic Profit & Loss, Balance Sheet, Cash Flow, and Executive MIS reports',
        'High-demand ERP skill sought by fast-growing SMEs, startups, and Odoo implementation partners', 'Eliminate manual journal errors with automated asset depreciation and deferred entries', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batch schedules',
        'Industry-recognized Odoo Accounts Practical Training certificate upon completion'
    ];

    const whyChooseUs = [
        'Taught by experienced Odoo Functional Consultants and practicing Chartered Accountants', '90% practical system-based execution using real-world trading, service, and manufacturing scenarios',
        'Complete coverage of Odoo Indian Localization (l10n_in), GST portals, and statutory compliance', 'Dedicated live Odoo practice database access for uninterrupted daily hands-on exercises',
        'Small interactive batch sizes ensuring 1-on-1 configuration debugging and personalized mentorship', 'Comprehensive practice kit with sample invoices, bank statements, and Odoo SOP checklists',
        'Customized corporate training modules tailored to your organization’s live Odoo deployment', 'Flexible learning modes across classroom labs in Hyderabad and instructor-led online sessions',
        'Ongoing alumni support group for real-time troubleshooting of workplace Odoo queries', 'Practical system tests and mock interviews for Odoo Functional & Accounts Executive roles'
    ];

    const deliverables = [
        'Live Odoo Accounting Practice Database Access', 'Indian Localization (l10n_in) & Chart of Accounts Guide', 'GST, e-Invoicing & TDS Configuration Workbook', 'Bank Reconciliation Models & Payment Batch Playbook',
        'Analytic Accounting & Budget Tracking Templates', 'Sales, Purchase & Inventory Valuation Integration Kit', 'Year-End Closing, Lock Dates & Audit Trail Checklist', 'Industry-Recognized Odoo Accounts Training Certificate'
    ];

    const industries = [
        'B.Com, M.Com & MBA Finance Graduates', 'Working Accountants Adopting Cloud ERP', 'Aspiring Odoo Functional Consultants', 'SME Business Owners & Startup Founders',
        'E-Commerce & Omnichannel Finance Teams', 'Manufacturing & Distribution Accounts Staff', 'IT, SaaS & Service Industry Finance Teams', 'CA, CMA & ERP Implementation Interns',
        'Retail & POS Multi-Store Accounting Staff', 'Export-Import & Multi-Currency Finance Teams', 'Corporate Finance & Shared Services Staff', 'Job Seekers Targeting Modern ERP Roles'
    ];

    return (
        <>
            <Helmet>
                <title>Best Odoo Accounts Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Odoo accounts training & Odoo ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Odoo Accounts Training services, Best Odoo Accounts Training services, Odoo Accounts Training service in Hyderabad, Odoo Accounts Training service in India, Odoo Accounts Training service in USA, Odoo Accounts Training service in Australia, Odoo Accounts Training service in Dubai, Odoo Accounts Training service in UAE, Odoo Accounts Training service in KSA, Odoo Accounts Training service in Canada, Odoo Accounts Training service in UK, Practical Odoo ERP Accounting Course Hyderabad, Odoo Invoicing Bank Reconciliation and Chart of Accounts Training, Odoo Inventory Purchase and Sales Module Accounting, Odoo Multi-Currency and Tax Localization Training, Job-Oriented Odoo Finance and Bookkeeping Course, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/odoo-accounts-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Odoo Accounts Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Odoo accounts training services, practical Odoo ERP accounting courses, invoicing, automated bank reconciliation, chart of accounts setup, multi-currency handling, and tax compliance across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/odoo-accounts-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Odoo Accounts Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Odoo accounts training & Odoo ERP courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Odoo Accounts Training Services
                                </h1>
                                
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Master modern cloud ERP accounting on Odoo through 100% hands-on training. Learn Indian GST localization, automated bank reconciliation, analytic accounting, inventory valuation, and multi-company financial reporting.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Odoo Accounting', 'GST & e-Invoicing', 'Smart Reconciliation', 'Analytic Budgets', 'ERP Integration'].map((tag, index) => (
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
                            Explore Odoo Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/odoo-accounts-training.jpeg"
                            alt="Odoo Accounts Practical ERP Training and Cloud Financial Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Hands-On Odoo Accounting Mastery for Modern Cloud-First Businesses</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Odoo is one of the fastest-growing open-source ERPs worldwide, unifying sales, inventory, manufacturing, and finance on a single platform. Our Odoo Accounts Training in Hyderabad and across India equips accountants, graduates, and finance teams with complete practical command over Odoo Accounting.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From setting up Indian GST localization and automating bank reconciliations to managing analytic cost centers, fixed asset schedules, and real-time ERP journal postings, every session is built around live business workflows.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Odoo Accounts Training Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Odoo Kits & Learning Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    ⚙️ {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Odoo Accounts Training?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Odoo Accounts Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Finance graduates, ERP executives, and growing corporate teams across Hyderabad attend our hands-on Odoo Accounting labs and on-site enterprise workshops to master cloud ERP finance and Indian GST compliance.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering instructor-led live online Odoo Accounts training with cloud practice databases, real-world ERP case studies, and customized corporate finance upskilling across India.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This Odoo Training Is Built For</h3>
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

export default OdooAccountsTraining;