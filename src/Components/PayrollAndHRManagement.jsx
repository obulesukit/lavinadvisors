import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const PayrollAndHRManagement = () => {
    const services = [
        { icon: '💰', title: 'End-to-End Payroll Processing', desc: 'Accurate monthly salary calculations, gross-to-net processing, reimbursements, and automated payslip generation.' },
        { icon: '📜', title: 'Statutory HR Compliance', desc: 'Managing PF, ESI, Professional Tax (PT), Labour Welfare Fund (LWF), and TDS compliance with timely filings.' },
        { icon: '👥', title: 'Employee Lifecycle Management', desc: 'Seamless onboarding, documentation, probation tracking, exit interviews, and full & final (F&F) settlements.' },
        { icon: '⏰', title: 'Attendance & Leave Management', desc: 'Integrating biometric and remote attendance systems, leave balance tracking, shift management, and overtime calculations.' },
        { icon: '📑', title: 'Income Tax & Form 16 Management', desc: 'Employee tax declaration verification, investment proof processing, TDS deductions, and annual Form 16 issuing.' },
        { icon: '🛠️', title: 'HR Policy & Employee Handbook Framework', desc: 'Drafting compliant HR policies, code of conduct, remote work guidelines, POSH compliance, and company handbooks.' },
        { icon: '🖥️', title: 'Employee Self-Service (ESS) Portal Support', desc: 'Configuring cloud-based ESS portals for instant access to payslips, leave requests, tax projections, and reimbursement claims.' },
        { icon: '📊', title: 'HR Analytics & Executive Reporting', desc: 'Generating headcount reports, attrition analytics, payroll cost allocations, and CTC variance analysis for leadership.' },
    ];

    const benefits = [
        'Ensure 100% error-free and on-time monthly payroll dispatch', 'Stay completely compliant with statutory labour and tax laws', 'Eliminate internal administrative overheads & software costs',
        'Enhance employee trust with transparent payslips & ESS portals', 'Mitigate risks of penalties, interest & labour regulatory audits', 'Protect sensitive employee salary data with enterprise security',
        'Streamline complex leave, shift, and attendance workflows', 'Simplify annual employee income tax & Form 16 processing', 'Seamless full & final settlement execution for departing staff',
        'Scalable HR architecture tailored to fast-growing teams'
    ];

    const whyChooseUs = [
        'Experienced HR & Payroll Specialists backed by Compliance Experts', 'Proven track record handling multi-location & multi-shift workforces',
        'Strict data privacy, encryption, and salary confidentiality protocols', 'Seamless integration with leading HRMS & ERP platforms',
        'Dedicated payroll account manager for quick query resolution', 'Comprehensive audit-ready payroll reports and statutory schedules',
        'Transparent & flexible per-employee-per-month (PEPM) pricing', 'Updated in real-time with changing central & state labour laws',
        'End-to-end POSH & Labour Regulation advisory support', 'Zero-downtime transition & quick employee data onboarding'
    ];

    const reportTypes = [
        'Monthly Payroll Register & Summary', 'Statutory PF, ESI & PT Return Schedules', 'Employee Tax Deduction (TDS) Computation File', 'Full & Final (F&F) Settlement Statements',
        'Leave Balance & Attendance Audit Deck', 'Annual Form 16 Part A & B Package', 'HR Cost Center Allocation & Analytics', 'POSH Compliance & Labour Audit File'
    ];

    const industries = [
        'IT, SaaS & Software Companies', 'E-commerce & Digital Platforms', 'Healthcare & Hospital Networks', 'Manufacturing & Industrial Units',
        'Retail Chains & Consumer Brands', 'Logistics, Supply Chain & Warehousing', 'Hospitality & Restaurant Chains', 'Financial Services, Banking & NBFCs',
        'Education & EdTech Institutions', 'Real Estate & Infrastructure', 'Startups & High-Growth Scale-ups', 'Professional & Corporate Services'
    ];


    return (
        <>
            <Helmet>
                <title>Best Payroll Management Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best payroll management & payroll outsourcing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Payroll Management services, Best Payroll Management services, Payroll Management service in Hyderabad, Payroll Management service in India, Payroll Management service in USA, Payroll Management service in Australia, Payroll Management service in Dubai, Payroll Management service in UAE, Payroll Management service in KSA, Payroll Management service in Canada, Payroll Management service in UK, Outsourced Payroll Services, Payroll Processing Services Hyderabad, PF ESI PT Statutory Compliance, Salary Disbursement and TDS Filing, HR and Payroll Outsourcing, Payslip Generation Services, Global Payroll Management, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/payroll-management" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Payroll Management Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="Ensure timely salary disbursements, automated TDS deductions, payslip generation, and 100% PF, ESIC, and PT statutory compliance with Lavin Advisors' payroll management services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/payroll-management" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Payroll Management Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best payroll management & payroll outsourcing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta name="twitter:image" content="https://lavinadvisors.in/images/logo.png" />
            </Helmet>

            <div className="bg-dark text-white font-sans">
                {/* Hero Section */}
                <section className="about-us-section position-relative w-100 min-vh-100 d-flex flex-column justify-content-between p-4 p-md-5">
                    <div className="container my-auto">
                        <div className="row align-items-center py-5">
                            <div className="col-lg-8 col-md-10">
                                <h1 className="about-title display-3 fw-bold mb-0">
                                    Payroll Management Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Simplify workforce management, ensure 100% statutory labour compliance, and deliver accurate on-time payroll. We provide complete end-to-end Payroll and HR solutions for growing businesses.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Payroll Processing', 'PF / ESI Compliance', 'Tax & Form 16', 'Lifecycle Management', 'HR Policies'].map((tag, index) => (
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
                            Explore Payroll & HR Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./images/3.png"
                            alt="Payroll and HR Management Services"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Empowering Businesses with Seamless HR & Payroll Governance</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Managing workforce operations while navigating complex Indian statutory laws—such as PF, ESI, Professional Tax, TDS, and Labour Welfare Funds—can consume valuable time and resources. Our Payroll & HR Management Services in Hyderabad and across India take the administrative burden off your shoulders.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From processing monthly pay slips and handling employee tax claims to maintaining HR policy handbooks, attendance integrations, and executing full & final settlements, we ensure your workforce operations run smoothly and remain 100% compliant.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Payroll & HR Management Solutions</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core HR & Payroll Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {reportTypes.map((report, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    💼 {report}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Payroll & HR Team?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Payroll & HR Management in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Technology firms, corporate houses, and healthcare providers in Hyderabad rely on structured HR and payroll operations to retain talent and maintain strict statutory compliance. We partner with management across major business centers to drive payroll operational excellence.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Workforce Management</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    From multi-state retail operators to nationwide logistics hubs, our HR and payroll experts assist companies across India in navigating state-specific labour laws, local professional tax rules, and corporate payroll management.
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

export default PayrollAndHRManagement;