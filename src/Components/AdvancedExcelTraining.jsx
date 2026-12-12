import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const AdvancedExcelTraining = () => {
    const services = [
        { icon: '🧮', title: 'Advanced Formulas & Dynamic Arrays', desc: 'Mastering XLOOKUP, INDEX-MATCH, SUMIFS, nested IFs, FILTER, UNIQUE, LET, and LAMBDA functions for complex data logic.' },
        { icon: '📊', title: 'Pivot Tables & Interactive Dashboards', desc: 'Building executive-ready MIS dashboards using Pivot Tables, slicers, timelines, conditional formatting, and dynamic chart controls.' },
        { icon: '🧹', title: 'Power Query & Automated Data Cleaning', desc: 'Connecting multiple CSVs, folders, and databases to clean, merge, unpivot, and refresh messy datasets with a single click.' },
        { icon: '🔗', title: 'Power Pivot & DAX Data Modeling', desc: 'Handling millions of rows seamlessly by building relational data models and writing DAX measures for advanced business intelligence.' },
        { icon: '⚡', title: 'VBA Macros & Workflow Automation', desc: 'Recording, editing, and writing custom VBA scripts to automate repetitive formatting, email dispatches, and daily reporting tasks.' },
        { icon: '💼', title: 'Financial Modeling & MIS Reporting', desc: 'Designing 3-statement financial models, aging schedules, variance analysis, sensitivity tables (Goal Seek/Solver), and cash flow trackers.' },
        { icon: '📈', title: 'Executive Data Visualization', desc: 'Creating clean, persuasive waterfall charts, combo graphs, sparklines, KPI scorecards, and print-ready management reports.' },
        { icon: '🏢', title: 'Corporate Upskilling & Placement Prep', desc: 'Tailored on-site and virtual workshops for enterprise teams alongside timed practical Excel tests and MIS interview preparation.' },
    ];

    const benefits = [
        'Cut hours of manual spreadsheet work down to minutes with automation', 'Build dynamic, boardroom-ready MIS dashboards from raw business data', 'Eliminate formula errors and broken links using modern dynamic arrays',
        'Clean and combine multi-file datasets effortlessly using Power Query', 'Analyze millions of rows without crashing Excel via Power Pivot models', 'Master keyboard-first navigation to work 3x faster on daily spreadsheets',
        'Automate repetitive monthly reports with custom VBA macros and scripts', 'Stand out in MIS, Finance, Operations, and Business Analyst interviews', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batches',
        'Industry-recognized Advanced Excel & MIS Certification upon completion'
    ];

    const whyChooseUs = [
        'Taught by senior MIS architects, data analysts, and corporate finance trainers', '90% hands-on lab execution using real-world sales, HR, and financial datasets',
        'Updated curriculum covering Microsoft 365 dynamic arrays, XLOOKUP, and Power Query', 'Small interactive batch sizes ensuring 1-on-1 formula debugging and mentorship',
        'Ready-to-use library of automated MIS dashboards, macro templates, and shortcut sheets', 'Real-world industry case studies spanning finance, e-commerce, supply chain, and HR',
        'Customized corporate training modules built around your team’s actual Excel workbooks', 'Flexible learning modes across classroom labs in Hyderabad and live online sessions',
        'Post-training alumni community for real-time help with workplace formula challenges', 'Practical timed Excel assessments and mock interviews for immediate job readiness'
    ];

    const deliverables = [
        'Master Formula & Keyboard Shortcuts Cheat Sheet', 'Real-World Finance, Sales & HR Practice Datasets', 'Interactive MIS & KPI Dashboard Template Library', 'Power Query ETL & Data Cleaning Exercise Workbook',
        'Power Pivot & Essential DAX Measures Guide', 'Reusable VBA Macro & Report Automation Scripts', 'Timed Practical Excel Test & Interview Question Bank', 'Industry-Recognized Advanced Excel Training Certificate'
    ];

    const industries = [
        'Finance, Accounts & Audit Professionals', 'MIS Executives & Operations Managers', 'Aspiring Data & Business Analysts', 'HR, Payroll & Compensation Specialists',
        'Sales, Marketing & CRM Analysts', 'Supply Chain, Logistics & Inventory Staff', 'B.Com, MBA & Engineering Graduates', 'Corporate Teams & Department Heads',
        'Real Estate & Project Cost Planners', 'E-Commerce & Retail Merchandising Teams', 'Healthcare & Hospital Admin Executives', 'Entrepreneurs & Independent Consultants'
    ];


    return (
        <>
            <Helmet>
                <title>Best Advanced Excel Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Advanced Excel training & MIS reporting courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Advanced Excel Training services, Best Advanced Excel Training services, Advanced Excel Training service in Hyderabad, Advanced Excel Training service in India, Advanced Excel Training service in USA, Advanced Excel Training service in Australia, Advanced Excel Training service in Dubai, Advanced Excel Training service in UAE, Advanced Excel Training service in KSA, Advanced Excel Training service in Canada, Advanced Excel Training service in UK, Corporate Advanced Excel Course Hyderabad, Excel Financial Modeling and Valuation Training, MIS Reporting Pivot Tables and Dashboards Course, Power Query Power Pivot and VBA Macros Training, XLOOKUP VLOOKUP and Accounting Excel Formulas, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/advanced-excel-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Advanced Excel Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Advanced Excel training services, practical MIS reporting and dynamic dashboards, financial modeling, XLOOKUP, Pivot Tables, Power Query, and VBA macros workshops across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/advanced-excel-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Advanced Excel Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Advanced Excel training & MIS reporting courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Advanced Excel Training Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Turn raw spreadsheets into automated business intelligence. Master XLOOKUP, dynamic arrays, Pivot dashboards, Power Query, Power Pivot, and VBA macros through 100% hands-on, real-world training.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['XLOOKUP & Formulas', 'Pivot Dashboards', 'Power Query', 'VBA & Macros', 'MIS Reporting'].map((tag, index) => (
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
                            Explore Excel Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/advanced-excel-training.jpeg"
                            alt="Advanced Excel Training, MIS Dashboards and Data Automation"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Transforming Everyday Spreadsheets Into Automated Decision Engines</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Excel remains the universal language of business across finance, operations, HR, and analytics. Our Advanced Excel Training in Hyderabad and across India equips professionals and corporate teams to move far beyond basic spreadsheets into high-speed data automation.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From writing error-proof dynamic formulas and cleaning massive datasets with Power Query to designing interactive executive dashboards and automating repetitive tasks with VBA macros, every session is built around practical workplace scenarios.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Advanced Excel Training Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Excel Kits & Learning Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    📊 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Advanced Excel Training?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career & Productivity Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Advanced Excel Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Finance executives, analysts, graduates, and corporate teams across Hyderabad attend our hands-on Excel labs and on-site enterprise workshops to master MIS dashboards, Power Query, and VBA automation.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering interactive screen-share Advanced Excel training, real-world business datasets, and customized corporate upskilling programs across major Indian cities.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This Excel Training Is Built For</h3>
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

export default AdvancedExcelTraining;