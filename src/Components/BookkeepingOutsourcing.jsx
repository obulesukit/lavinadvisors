import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const BookkeepingOutsourcing = () => {
    const services = [
        { icon: '📖', title: 'General Ledger Maintenance', desc: 'Accurate logging of all daily financial transactions, journal entries, and ledger maintenance to keep books up to date.' },
        { icon: '🏦', title: 'Bank & Credit Card Reconciliation', desc: 'Regular matching of bank, credit card, and payment gateway statements with ledger entries to catch discrepancies fast.' },
        { icon: '🧾', title: 'Sales & Expense Categorization', desc: 'Systematic sorting and recording of sales, overhead expenses, bills, and receipts under correct chart of accounts.' },
        { icon: '⚖️', title: 'Trial Balance Preparation', desc: 'Periodic balancing of debits and credits to ensure accuracy before compiling formal financial statements.' },
        { icon: '📋', title: 'Fixed Asset & Inventory Tracking', desc: 'Tracking asset depreciation schedules, capital expenditures, and inventory valuation adjustments.' },
        { icon: '📊', title: 'Monthly Financial Summaries', desc: 'Generating clear, concise profit & loss snapshots, balance previews, and cash flow updates for business owners.' },
        { icon: '📑', title: 'Year-End Close Support', desc: 'Clean, audit-ready closing of annual books to streamline tax filings and accountant reviews.' },
        { icon: '☁️', title: 'Cloud Software Management', desc: 'Expert bookkeeping using QuickBooks Online, Xero, Tally Prime, Zoho Books, Wave, and SAP.' },
    ];

    const benefits = [
        'Maintain 100% accurate financial records', 'Eliminate backlogged bookkeeping', 'Save up to 60% compared to in-house staff',
        'Streamline year-end tax prep', 'Catch transaction errors & duplicate charges', 'Gain real-time visibility into profit & loss',
        'Ensure clean, audit-ready books', 'Scale bookkeeping support on demand', 'Prevent fraud through dual-check processes',
        'Free up time to grow your business'
    ];

    const whyChooseUs = [
        'Dedicated certified bookkeepers', 'Tailored chart of accounts setups',
        'Strict data security and confidentiality', 'Faster turnaround on monthly closes',
        'Scalable packages for startups & enterprises', 'Daily, weekly, or monthly updating options',
        'Seamless integration with modern accounting apps', 'Dedicated account managers',
        'No hidden software setup fees', 'Transparent, fixed monthly pricing'
    ];

    const industries = [
        'Manufacturing', 'Healthcare', 'IT & Tech Startups', 'E-commerce & Retail', 'Construction & Real Estate',
        'Hospitality & Restaurants', 'Logistics & Supply Chain', 'Education', 'Professional Consultancies',
        'Law Firms', 'Creative Agencies', 'Non-Profit Organizations'
    ];


    return (
        <>
            <Helmet>
                <title>Best Bookkeeping Outsourcing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best bookkeeping outsourcing & virtual bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Bookkeeping outsourcing services, Best Bookkeeping outsourcing services, Bookkeeping outsourcing service in Hyderabad, Bookkeeping outsourcing service in India, Bookkeeping outsourcing service in USA, Bookkeeping outsourcing service in Australia, Bookkeeping outsourcing service in Dubai, Bookkeeping outsourcing service in UAE, Bookkeeping outsourcing service in KSA, Bookkeeping outsourcing service in Canada, Bookkeeping outsourcing service in UK, Outsourced Bookkeeping Services, Virtual Bookkeeping Services Hyderabad, General Ledger Maintenance, Daily Transaction Recording, Trial Balance Preparation, Cloud Bookkeeping Services, QuickBooks Tally Xero Bookkeeping, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/bookkeeping-outsourcing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Bookkeeping Outsourcing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Maintain clean, audit-ready ledgers with daily transaction recording, bank reconciliation, and trial balance preparation from Lavin Advisors' bookkeeping outsourcing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/bookkeeping-outsourcing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Bookkeeping Outsourcing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best bookkeeping outsourcing & virtual bookkeeping services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Bookkeeping Outsourcing Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Keep your financial records accurate, organized, and audit-ready with professional Bookkeeping outsourcing. Streamline transaction logging, stay on top of bank reconciliations, and save valuable time.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['General Ledger', 'Bank Reconciliation', 'Expense Categorization', 'Trial Balance', 'Cloud Bookkeeping'].map((tag, index) => (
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
                            Explore Bookkeeping Services
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Bookkeeping and Financial Ledger Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Accurate Books. Zero Hassle. Total Financial Control.</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Clean financial records are the foundation of every thriving business. Our Bookkeeping Outsourcing Services in Hyderabad and across India help businesses replace tedious manual data entry with accurate, systematic ledger management.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From daily sales entries and receipt categorization to multi-account reconciliations and trial balance prep, our dedicated bookkeepers keep your books flawless so you always know where your business stands.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Bookkeeping Services</h2>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Bookkeeping?</h3>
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

                {/* Hyderabad & Pan-India Coverage */}
                <section className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="row g-5">
                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Bookkeeping Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Growing businesses in Hyderabad's commercial hubs need efficient financial record-keeping to scale smoothly. From tech startups in HITEC City to enterprises in Gachibowli, businesses trust our outsourced bookkeeping teams for reliable, secure ledger maintenance.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Serving Clients Across India</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Whether you run a single-location startup or operate branches across multiple Indian cities, our cloud-enabled bookkeeping specialists deliver consistent, timely, and compliant financial record maintenance anywhere in India.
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

export default BookkeepingOutsourcing;