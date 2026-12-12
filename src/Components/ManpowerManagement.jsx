import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const ManpowerManagement = () => {
    const services = [
        { icon: '👷‍♂️', title: 'Contract & Flexi Staffing', desc: 'Deploying skilled, semi-skilled, and general contract labor tailored for peak production cycles and seasonal demands.' },
        { icon: '📋', title: 'CLRA & Statutory Labor Compliance', desc: 'Managing Contract Labour (R&A) Act compliance, principal employer obligations, license renewals, and statutory registers.' },
        { icon: '🔍', title: 'Recruitment & Permanent Placement', desc: 'End-to-end talent acquisition, candidate screening, technical evaluation, and onboarding for core operational roles.' },
        { icon: '📅', title: 'Shift & Roster Management', desc: 'Optimizing workforce schedules, overtime tracking, attendance integration, and shift rotation to maintain continuous operations.' },
        { icon: '🛡️', title: 'On-Site Workplace & Safety Training', desc: 'Conducting safety briefings, industrial compliance training, shop-floor SOP enforcement, and EHS alignment.' },
        { icon: '🏢', title: 'Vendor & Subcontractor Audits', desc: 'Auditing third-party staffing agencies for wage compliance, PF/ESI payouts, attendance accuracy, and legal standing.' },
        { icon: '📊', title: 'Workforce Productivity & Analytics', desc: 'Monitoring key performance metrics, absenteeism rates, output per shift, and manpower utilization ratios for leadership.' },
        { icon: '🤝', title: 'Industrial Relations & Dispute Resolution', desc: 'Fostering harmonious shop-floor management, mitigating labor grievances, and maintaining smooth operational continuity.' },
    ];

    const benefits = [
        'Scale workforce up or down based on operational demand', 'Reduce overhead costs associated with full-time hires', 'Ensure 100% compliance with CLRA and Factories Act',
        'Eliminate operational downtime from labor shortages', 'Improve shop-floor efficiency and output per worker', 'Mitigate legal risks & principal employer liability',
        'Streamline attendance, overtime, and wage disbursements', 'Enhance workplace safety and EHS audit readiness', 'Gain real-time visibility into daily workforce deployment',
        'Structured grievance handling for higher retention'
    ];

    const whyChooseUs = [
        'Proven track record in managing large-scale industrial & corporate workforces', 'Pan-India sourcing network for skilled, semi-skilled, and technical personnel',
        'Strict adherence to Central and State Minimum Wage Acts & Labour Laws', 'Digital attendance and daily deployment tracking systems',
        'Dedicated on-site manpower managers and supervisors', 'Comprehensive background verification and screening processes',
        'Transparent billing models with itemized statutory breakdowns', 'Rapid turnaround time for emergency and bulk staffing requests',
        'End-to-end management of wages, PF, ESI, and insurance payouts', 'Proactive industrial relations and employee welfare management'
    ];

    const reportTypes = [
        'Daily Deployment & Attendance Summary', 'CLRA Statutory Compliance Register', 'Workforce Productivity & Efficiency Audit', 'Vendor & Subcontractor Audit Deck',
        'Shift Overtime & Utilization Report', 'EHS & Workplace Safety Compliance Log', 'Contractor Wage & PF/ESI Audit Schedule', 'Industrial Relations Risk Evaluation'
    ];

    const industries = [
        'Manufacturing & Heavy Engineering', 'Logistics, Warehousing & Distribution', 'Construction, Infrastructure & Real Estate', 'FMCG, Food & Beverage Processing',
        'Automobile & Component Units', 'Pharmaceuticals & Medical Manufacturing', 'E-Commerce & Fulfillment Centers', 'Facility Management & Hospitality',
        'Textile, Garments & Mills', 'Renewable Energy & Power Plants', 'Electronics & Hardware Assembly', 'Mining & Materials Handling'
    ];

    return (
        <>
            <Helmet>
                <title>Best Manpower Management Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best manpower management & finance staffing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Manpower Management services, Best Manpower Management services, Manpower Management service in Hyderabad, Manpower Management service in India, Manpower Management service in USA, Manpower Management service in Australia, Manpower Management service in Dubai, Manpower Management service in UAE, Manpower Management service in KSA, Manpower Management service in Canada, Manpower Management service in UK, Outsourced Manpower Services, Accounting Staffing Solutions Hyderabad, Dedicated Finance Professionals, Back-Office Staffing Outsourcing, Workforce Management Services, Contract Accounting Staff, Virtual Finance Team, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/manpower-management" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Manpower Management Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Deploy trained accounting personnel, finance controllers, and dedicated back-office teams to scale your operations seamlessly with Lavin Advisors' manpower management services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/manpower-management" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Manpower Management Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best manpower management & finance staffing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Manpower Management Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Optimize operational capacity, ensure full labor compliance, and deploy agile staffing solutions. We deliver comprehensive Manpower Management Services for industries and corporate enterprises.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Contract Staffing', 'CLRA Compliance', 'Shift Scheduling', 'Workforce Productivity', 'Industrial Relations'].map((tag, index) => (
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
                            Explore Manpower Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Manpower Management and Industrial Staffing Services"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Agile Staffing, Peak Efficiency & Uncompromised Compliance</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Managing workforce demand, shift rosters, and complex labor regulations can be a bottleneck for industrial and corporate growth. Our Manpower Management Services in Hyderabad and across India provide structured, reliable, and compliant workforce solutions designed to keep operations running seamlessly.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From flexi-contract staffing and permanent recruitment to managing Contract Labour (R&A) Act compliance, shift optimization, and third-party vendor audits, we ensure high shop-floor productivity while completely safeguarding your principal employer obligations.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Manpower Management Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Workforce Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    👷‍♂️ {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Manpower Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Business Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Manpower Management in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Industrial parks, tech corridors, logistics hubs, and manufacturing zones across Hyderabad rely on our structured workforce management to meet operational targets and maintain industrial harmony.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Industrial Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From large manufacturing plants to multi-state warehousing networks across India, our manpower specialists deliver scalable staffing solutions with complete local statutory compliance.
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

export default ManpowerManagement;