import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";

const AccountingOutsourcing = () => {
    const services = [
        { icon: '📊', title: 'Bookkeeping & General Ledger', desc: 'Maintain accurate financial records with systematic bookkeeping, ledger maintenance, journal entries, and account reconciliation.' },
        { icon: '💰', title: 'Accounts Payable & Receivable', desc: 'Efficient management of vendor payments, customer invoices, collections, aging reports, and cash flow monitoring.' },
        { icon: '📈', title: 'Financial Reporting', desc: 'Receive timely monthly, quarterly, and annual financial statements, profit & loss reports, balance sheets, and MIS reports.' },
        { icon: '🧾', title: 'GST & Tax Compliance', desc: 'Ensure timely GST return filing, TDS compliance, tax calculations, reconciliations, and statutory reporting.' },
        { icon: '👨‍💼', title: 'Payroll Processing', desc: 'Comprehensive payroll management including salary processing, PF, ESI, professional tax, and TDS deductions.' },
        { icon: '🏢', title: 'Bank & Account Reconciliation', desc: 'Accurate reconciliation of bank accounts, credit cards, vendor accounts, customer accounts, and transactions.' },
        { icon: '📑', title: 'Financial Statement Prep', desc: 'Prepare audit-ready financial statements in accordance with accounting standards and regulatory requirements.' },
        { icon: '☁️', title: 'Cloud Accounting Services', desc: 'Work with QuickBooks, Tally, Zoho Books, Xero, SAP, Oracle, Microsoft Dynamics, and other cloud platforms.' },
    ];

    const benefits = [
        'Reduce operational costs', 'Improve financial accuracy', 'Save valuable time',
        'Ensure statutory compliance', 'Minimize accounting errors', 'Access to accounting experts',
        'Improve cash flow visibility', 'Scale operations easily', 'Focus on core business growth',
        'Access real-time reports'
    ];

    const whyChooseUs = [
        'Experienced accounting professionals', 'Cost-effective accounting solutions',
        'Improved financial accuracy', 'Timely statutory compliance',
        'Secure handling of financial data', 'Scalable services for growing businesses',
        'Faster reporting and decision-making', 'Dedicated support team',
        'Customized accounting solutions', 'Transparent pricing with no hidden costs'
    ];

    const industries = [
        'Manufacturing', 'Healthcare', 'IT & Software', 'E-commerce', 'Retail',
        'Construction', 'Real Estate', 'Hospitality', 'Logistics & Transportation',
        'Education', 'Professional Services', 'Startups & SMEs', 'Financial Services', 'Non-Profit Organizations'
    ];

    return (
        <>
            <Helmet>
                <title>Best Accounting Outsourcing, Accounts &amp; Financial Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best accounts, financial & accounting outsourcing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Accounting outsourcing services, Best Accounting outsourcing services, Accounting outsourcing service in Hyderabad, Accounting outsourcing service in India, Accounting outsourcing service in USA, Accounting outsourcing service in Australia, Accounting outsourcing service in Dubai, Accounting outsourcing service in UAE, Accounting outsourcing service in KSA, Accounting outsourcing service in Canada, Accounting outsourcing service in UK, Accounts and financial Service, Accounts service, Accounts service in Hyderabad, Accounting Outsourcing Hyderabad, Outsourced Accounting Services, Bookkeeping Outsourcing, Accounts Payable Outsourcing, Accounts Receivable Outsourcing, Financial Reporting, Virtual Accounting Hyderabad, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/accounting-outsourcing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Accounting Outsourcing, Accounts & Financial Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Trusted accounts, financial, and accounting outsourcing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada by Lavin Advisors."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/accounting-outsourcing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Accounting Outsourcing, Accounts & Financial Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best accounts, financial & accounting outsourcing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Accounting outsourcing services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Simplify your business finances with expert accounts and accounting outsourcing services. Streamline operations, reduce costs, and ensure complete compliance across Hyderabad, India, USA, UK, UAE (Dubai), KSA, Australia, and Canada.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Bookkeeping', 'GST & Tax Compliance', 'Payroll', 'MIS Reporting', 'Cloud Accounting'].map((tag, index) => (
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
                            Explore Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="/images/3.png"
                            alt="Accounting and Finance Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Trusted Accounts &amp; Financial Outsourcing Solutions</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Managing your business finances accurately is essential for sustainable growth. Our Accounting Outsourcing Services in Hyderabad, across India, and for global businesses in the USA, UK, UAE, Dubai, KSA, Australia, and Canada help startups, SMEs, and enterprises streamline accounting operations while reducing overhead costs.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether you need daily bookkeeping, payroll processing, GST and international tax compliance, financial reporting, or complete accounts and financial services, our experienced professionals deliver secure, scalable solutions tailored to your business.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Accounting Outsourcing Services</h2>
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

                {/* Why Choose Us & Benefits Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Services?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Benefits</h3>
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

                {/* Hyderabad & Global Coverage */}
                <section className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Accounts &amp; Accounting Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Hyderabad is one of India&apos;s premier business and technology hubs. Businesses across Hyderabad and India trust our outsourced accounting team to manage daily bookkeeping, payroll, taxation, and financial reporting efficiently.
                                </p>
                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Serving India, USA, UK, UAE, KSA, Australia &amp; Canada</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Supporting global clients across India, the USA, UK, UAE (Dubai), Saudi Arabia (KSA), Australia, and Canada with dedicated virtual accountants, multi-currency bookkeeping, and compliant financial reporting.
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

export default AccountingOutsourcing;