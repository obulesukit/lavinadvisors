import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const SapTraining = () => {
    const services = [
        { icon: '💼', title: 'SAP FICO (Finance & Controlling)', desc: 'End-to-end mastery of General Ledger, Accounts Payable/Receivable, Asset Accounting, Bank Accounting, Cost Center, and Profit Center Controlling on S/4HANA.' },
        { icon: '📦', title: 'SAP MM (Materials Management)', desc: 'Hands-on training in Procure-to-Pay (P2P), vendor master data, purchase orders, inventory management, invoice verification, and MRP.' },
        { icon: '🛒', title: 'SAP SD (Sales & Distribution)', desc: 'Complete Order-to-Cash (O2C) execution covering pricing procedures, credit management, shipping, billing, and integration with FI and MM.' },
        { icon: '💻', title: 'SAP ABAP & S/4HANA Technical', desc: 'Practical programming in ABAP Workbench, Data Dictionary, ALV Reports, SmartForms, BAPIs, IDocs, OData services, and CDS Views.' },
        { icon: '👥', title: 'SAP HCM & SuccessFactors', desc: 'Managing organizational structures, personnel administration, time management, Indian payroll schemas, and cloud HR workflows.' },
        { icon: '🏭', title: 'SAP PP (Production Planning)', desc: 'Mastering Bills of Materials (BOM), work centers, routings, demand management, shop-floor execution, and manufacturing order settlement.' },
        { icon: '🌐', title: 'SAP S/4HANA Fiori & Migration', desc: 'Navigating the modern SAP Fiori Launchpad, Universal Journal (ACDOCA), Business Partner (BP) configuration, and ECC-to-S/4HANA transitions.' },
        { icon: '🎓', title: 'Certification Prep & Placement Support', desc: 'Real-time implementation project scenarios, resume building, mock consultant interviews, and SAP Global Certification exam preparation.' },
    ];

    const benefits = [
        '24/7 hands-on access to live SAP S/4HANA practice servers during training', 'Master real-world end-to-end business cycles (P2P, O2C, R2R) on live systems', 'High-demand global career path with strong salary growth in MNCs and IT firms',
        'Practical exposure to both SAP End-User operations and Functional Configuration', 'Deep understanding of cross-module integration across FI, MM, SD, and PP', 'Hands-on experience with SAP Fiori apps, Universal Journal, and modern S/4HANA UX',
        'Real-time implementation, support ticket, and rollout project case studies', 'Structured preparation for official SAP Global Certification exams', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batches',
        'Industry-recognized SAP Practical Training completion certificate'
    ];

    const whyChooseUs = [
        'Taught by working SAP S/4HANA Functional and Technical Consultants with 10+ years of experience', '90% practical server-based execution covering real-time configuration and end-user transactions',
        'Dedicated 24/7 SAP S/4HANA IDES server access for uninterrupted daily practice', 'Real-time implementation blueprint, business process documentation, and ticketing workflows',
        'Small interactive batches ensuring personalized configuration debugging and 1-on-1 mentorship', 'Updated curriculum aligned with the latest SAP S/4HANA and Fiori enterprise standards',
        'Customized corporate SAP upskilling programs tailored to your organization’s live modules', 'Flexible learning modes across classroom labs in Hyderabad and instructor-led online batches',
        'Dedicated career mentorship including SAP-focused resume writing and mock technical interviews', 'Active alumni community for ongoing workplace support and real-time ticket troubleshooting'
    ];

    const deliverables = [
        '24/7 Live SAP S/4HANA Server Access Credentials', 'Module-Wise Configuration & T-Code Reference Manual', 'End-to-End Business Process Blueprints (R2R, P2P, O2C)', 'Real-Time Implementation & Support Ticket Case Kit',
        'SAP Fiori Launchpad & Universal Journal Guide', 'Integration Scenarios Workbook (FI-MM, FI-SD, MM-PP)', 'SAP Certification Practice Exam & Interview Bank', 'Industry-Recognized SAP Practical Training Certificate'
    ];

    const industries = [
        'B.Com, M.Com, MBA & CA/CMA Graduates', 'B.Tech, MCA & IT Software Professionals', 'Working Accountants Moving to SAP FICO', 'Procurement & Supply Chain Executives (MM)',
        'Sales, Logistics & Billing Professionals (SD)', 'HR & Payroll Administrators (HCM)', 'Manufacturing & Production Engineers (PP)', 'IT Support & ERP Migration Teams',
        'Corporate End-Users & Super-Users', 'ERP Functional & Technical Consultants', 'MNC Shared Services & KPO Finance Staff', 'Career Switchers Entering Enterprise ERP'
    ];


    return (
        <>
            <Helmet>
                <title>Best SAP Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best SAP training, SAP FICO & S/4HANA courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="SAP Training services, Best SAP Training services, SAP Training service in Hyderabad, SAP Training service in India, SAP Training service in USA, SAP Training service in Australia, SAP Training service in Dubai, SAP Training service in UAE, SAP Training service in KSA, SAP Training service in Canada, SAP Training service in UK, Practical SAP FICO Training Hyderabad, SAP S/4HANA Finance and Controlling Course, SAP Accounts Payable Receivable and General Ledger Training, SAP Asset Accounting and GST Configuration Course, Corporate and Job-Oriented SAP ERP Training, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/sap-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best SAP Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end SAP training services, practical SAP FICO and SAP S/4HANA Finance courses, General Ledger, Accounts Payable/Receivable, Asset Accounting, and corporate SAP ERP workshops across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/sap-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best SAP Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best SAP training, SAP FICO & S/4HANA courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                     SAP Training Services 
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Launch or accelerate your enterprise ERP career with hands-on SAP S/4HANA training. Master SAP FICO, MM, SD, ABAP, and HCM on live practice servers guided by experienced SAP consultants.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['SAP S/4HANA', 'SAP FICO', 'SAP MM & SD', 'SAP ABAP', 'Live Server Access'].map((tag, index) => (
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
                            Explore SAP Modules
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/sap-training.jpeg"
                            alt="SAP S/4HANA Functional and Technical ERP Training"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Mastering Enterprise ERP Workflows on Live SAP S/4HANA Systems</h2>
                                <p className="fs-5 text-light opacity-75">
                                    SAP powers the core operations of the world’s leading Fortune 500 enterprises and rapidly growing Indian corporations. Our SAP Training in Hyderabad and across India bridges the gap between domain knowledge and hands-on S/4HANA execution.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether you are a finance graduate targeting SAP FICO, a supply chain professional mastering MM/SD, or a developer specializing in ABAP and Fiori, our consultant-led batches deliver real-time configuration, integration, and project support readiness.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our SAP Training Modules</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core SAP Kits & Learning Deliverables</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    💼 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our SAP Training?</h3>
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
                                <h3 className="h2 fw-bold mb-3">SAP Training in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Finance graduates, IT professionals, and corporate ERP teams across Hyderabad join our consultant-led classroom labs and on-site enterprise workshops for SAP S/4HANA FICO, MM, SD, and ABAP mastery.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online & Corporate Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering interactive live online SAP S/4HANA training with 24/7 cloud server access, real-time project case studies, and corporate end-user upskilling across India.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who This SAP Training Is Built For</h3>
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

export default SapTraining;