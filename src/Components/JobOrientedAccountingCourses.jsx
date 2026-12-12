import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const JobOrientedAccountingCourses = () => {
    const services = [
        { icon: '📊', title: 'Practical Business Accounting', desc: 'End-to-end hands-on mastery of journal entries, ledger scrutiny, depreciation, stock valuation, BRS, and Balance Sheet finalization.' },
        { icon: '💻', title: 'Multi-Software Mastery (Tally, SAP & Cloud)', desc: 'Practical execution across TallyPrime, SAP FICO, Zoho Books, and QuickBooks so you are ready for both SME and MNC accounting desks.' },
        { icon: '🧾', title: 'GST, e-Invoicing & Return Filing', desc: 'Live portal practice covering GST registration, GSTR-1, GSTR-3B, GSTR-2B ITC reconciliation, RCM, e-Invoicing, and e-Way Bills.' },
        { icon: '🏛️', title: 'Income Tax, TDS & Statutory Payroll', desc: 'Hands-on computation and filing of ITRs, quarterly TDS returns (24Q/26Q), Form 16 generation, salary sheets, PF, ESI, and PT.' },
        { icon: '📈', title: 'Advanced Excel & MIS Reporting', desc: 'Mastering XLOOKUP, Pivot Tables, aging schedules, cash flow statements, and automated management dashboards for daily office workflows.' },
        { icon: '🔍', title: 'Live Business Projects & Case Studies', desc: 'Working on authentic company bills, bank statements, and year-end audit schedules to build real workplace experience before your first job.' },
        { icon: '🗣️', title: 'Business Communication & Email Etiquette', desc: 'Developing professional email drafting, client communication, workplace behavior, and presentation skills expected in corporate environments.' },
        { icon: '🎯', title: 'Placement Assistance & Mock Interviews', desc: 'Dedicated resume building, practical software assessments, Tally/GST/Excel interview prep, and direct placement support with hiring partners.' },
    ];

    const benefits = [
        'Bridge the gap between college theory and real-world corporate accounting jobs', 'Master multiple in-demand tools—TallyPrime, SAP FICO, QuickBooks, and Excel', '100% hands-on practice with live GST, TDS, and Income Tax portal workflows',
        'Qualify for Accounts Executive, Junior Accountant, GST, and Payroll roles', 'Higher starting salary potential backed by practical project experience', 'Confidence to handle end-to-end books independently up to finalization',
        'Dedicated resume building, technical assessments, and mock interview drills', 'Suitable for B.Com, BBA, MBA, freshers, and career-restart candidates', 'Flexible weekday, weekend, classroom (Hyderabad), and live online batches',
        'Industry-recognized certification paired with active job placement assistance'
    ];

    const whyChooseUs = [
        'Curriculum designed by practicing Chartered Accountants and hiring finance managers', '90% practical lab-based training focused on workplace tasks employers actually test',
        'Exposure to multiple accounting platforms rather than limiting you to one tool', 'Live business case studies spanning trading, manufacturing, retail, and IT services',
        'Small interactive batches ensuring personalized 1-on-1 mentorship and doubt clearing', 'Always-updated syllabus reflecting the latest GST Council, TDS, and MCA rules',
        'Comprehensive pre-placement grooming including resume workshops and mock interviews', 'Recorded session access and structured practice kits for easy revision anytime',
        'Flexible classroom labs in Hyderabad and instructor-led live online batches', 'Dedicated placement cell connecting trained candidates with SMEs, CA firms, and MNCs'
    ];

    const deliverables = [
        'Real-World Vouchers, Bills & Bank Statement Project Kit', 'TallyPrime, Zoho Books & QuickBooks Practice Workbook', 'Live GST, e-Invoicing & GSTR-2B Reconciliation Manual', 'Income Tax, TDS, PF & ESI Statutory Filing Guide',
        'Advanced Excel MIS & Financial Reporting Templates', 'Accounts, Tally, GST & Excel Interview Question Bank', 'ATS-Friendly Accounting Resume & Mock Interview Review', 'Industry-Recognized Job Oriented Accounting Certificate'
    ];

    const industries = [
        'B.Com, M.Com & BBA Fresh Graduates', 'MBA Finance Students & Job Seekers', 'Non-Commerce Graduates Entering Accounts', 'Junior Accountants Seeking Higher Packages',
        'Career-Restart Candidates & Homemakers', 'CA, CMA & Tax Consultancy Interns', 'SME & Startup Billing Executives', 'MNC & KPO Finance Aspirants',
        'Retail, E-Commerce & Trading Job Seekers', 'Manufacturing & Logistics Accounts Aspirants', 'Payroll & HR-Accounts Career Switchers', 'Freelance Bookkeepers & Tax Assistants'
    ];


    return (
        <>
            <Helmet>
                <title>Best Job Oriented Accounting Training Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Job Oriented accounting training & placement courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Job Oriented Accounting Training services, Best Job Oriented Accounting Training services, Job Oriented Accounting Training service in Hyderabad, Job Oriented Accounting Training service in India, Job Oriented Accounting Training service in USA, Job Oriented Accounting Training service in Australia, Job Oriented Accounting Training service in Dubai, Job Oriented Accounting Training service in UAE, Job Oriented Accounting Training service in KSA, Job Oriented Accounting Training service in Canada, Job Oriented Accounting Training service in UK, Practical Accounting Courses Hyderabad, Placement Oriented Accounting and Finance Training, Hands-on TallyPrime SAP and QuickBooks Training, Live GST TDS and Payroll Filing Course, Real-World Bookkeeping Projects and Career Readiness, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/job-oriented-accounting-training" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Job Oriented Accounting Training Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Job Oriented accounting training services, hands-on TallyPrime, SAP, and QuickBooks courses, live GST and tax filing practice, real-world bookkeeping projects, and placement readiness across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/job-oriented-accounting-training" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Job Oriented Accounting Training Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Job Oriented accounting training & placement courses in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Job Oriented Accounting Training services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Launch a rewarding career in finance and accounting with 100% practical, placement-focused training. Master TallyPrime, GST, TDS, Payroll, Advanced Excel, and live business accounting from day one.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['TallyPrime & SAP', 'GST & Income Tax', 'Advanced Excel', 'Live Projects', 'Placement Support'].map((tag, index) => (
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
                            Explore Career Courses
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="img/img/job-oriented-accounting-courses.jpeg"
                            alt="Job Oriented Accounting Courses with Practical Training and Placement Support"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">From Classroom Fundamentals to Day-One Workplace Readiness</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Many graduates struggle to land their first accounting job because academic degrees rarely cover live software or statutory portals. Our Job Oriented Accounting Courses in Hyderabad and across India focus entirely on the practical skills employers hire for.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Combining hands-on Financial Accounting, TallyPrime, GST return filing, Income Tax, Payroll, and Advanced Excel with live business projects, resume workshops, and mock interviews, we prepare you to step confidently into high-demand finance roles.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Job Oriented Course Curriculum</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Career Kits & Learning Deliverables</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Choose Our Job Oriented Courses?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Career & Placement Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Job Oriented Accounting Courses in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Fresh graduates, job seekers, and aspiring accountants across Hyderabad join our practical classroom labs for hands-on training in TallyPrime, GST, TDS, Excel, and direct placement assistance.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Live Online Placement Batches</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering instructor-led live online Job Oriented accounting programs with real-world case studies, recorded revision access, and nationwide placement support across India.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Who We Train / Sectors Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Who These Courses Are Built For</h3>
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

export default JobOrientedAccountingCourses;