import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const BusinessAutomations = () => {
    const services = [
        { icon: '⚙️', title: 'Workflow & Process Automation', desc: 'Eliminating repetitive manual tasks by connecting your apps and databases using n8n, Make, Zapier, and custom webhook pipelines.' },
        { icon: '🤖', title: 'AI Agents & Conversational Chatbots', desc: 'Deploying 24/7 AI assistants across websites, WhatsApp, and Instagram to qualify leads, answer FAQs, and book appointments automatically.' },
        { icon: '💼', title: 'CRM & Sales Pipeline Automation', desc: 'Automated lead capture, instant lead routing, follow-up sequences, and deal-stage triggers across HubSpot, Zoho, Salesforce, and LeadSquared.' },
        { icon: '💬', title: 'WhatsApp Business API Automation', desc: 'Automated order updates, payment reminders, broadcast campaigns, and interactive support flows built on official WhatsApp Business APIs.' },
        { icon: '📧', title: 'Marketing & Drip Campaign Automation', desc: 'Behavior-triggered email, SMS, and omnichannel nurture sequences that convert cold prospects and re-engage inactive customers.' },
        { icon: '🧾', title: 'Finance, Invoicing & ERP Sync', desc: 'Automating invoice generation, payment reconciliation, expense approvals, and real-time data syncing between CRMs, Tally, and accounting tools.' },
        { icon: '🔗', title: 'Custom API & Webhook Integrations', desc: 'Building secure, fault-tolerant REST API middleware and custom scripts to bridge legacy software with modern cloud platforms.' },
        { icon: '📊', title: 'Automated Reporting & Live Dashboards', desc: 'Scheduled data extraction from ads, sales, and operations into Google Sheets, BigQuery, or Looker Studio with automated Slack/email alerts.' },
    ];

    const benefits = [
        'Save hundreds of team hours every month by eliminating repetitive data entry', 'Respond to inbound leads in under 60 seconds with 24/7 automated workflows', 'Zero human copy-paste errors across CRM, invoicing, and inventory systems',
        'Higher lead-to-close conversion rates via consistent automated follow-ups', 'Seamless real-time data sync across marketing, sales, and finance tools', 'Lower operational overhead without expanding headcount as volume grows',
        'Instant customer notifications via WhatsApp, SMS, and email at every milestone', 'Real-time visibility into business KPIs without manual spreadsheet compilation', 'Enterprise-grade error handling, retry logic, and audit logs for reliability',
        'Scalable modular workflows that adapt quickly as your tech stack evolves'
    ];

    const whyChooseUs = [
        'Experienced automation architects skilled in n8n, Make, Zapier, Python, and Node.js', 'Deep expertise in official WhatsApp Business API, AI LLMs, and enterprise CRMs',
        'Business-first discovery focused on ROI, bottleneck removal, and measurable hours saved', 'Clean, documented, self-hosted or cloud-managed architectures with zero vendor lock-in',
        'Built-in error monitoring, fallback alerts, and rate-limit handling for mission-critical flows', 'Strict data privacy, encrypted API credentials, and role-based access governance',
        'Seamless integration with Indian business stacks including Tally, Razorpay, Zoho, and Interakt', 'Rapid prototyping and staged sandbox testing before deploying to live operations',
        'Full ownership of workflows, scripts, and documentation handed over to your team', 'Dedicated post-deployment monitoring, maintenance, and workflow scaling support'
    ];

    const deliverables = [
        'Business Process Audit & Automation Opportunity Map', 'End-to-End Workflow & API Architecture Blueprint', 'Custom n8n, Make, Zapier or Node.js Pipelines', 'AI Chatbot & WhatsApp Business API Flow Setup',
        'CRM Lead Routing & Automated Follow-Up Sequences', 'Error-Handling, Logging & Alert Notification System', 'Automated Executive Reporting & Dashboard Sync', 'Standard Operating Procedures (SOPs) & Team Handover'
    ];

    const industries = [
        'IT, SaaS & B2B Technology Firms', 'E-Commerce, D2C & Online Retailers', 'Real Estate Developers & Brokerages', 'Healthcare, Clinics & Diagnostic Centers',
        'Education, EdTech & Coaching Institutes', 'Finance, FinTech & Insurance Agencies', 'Logistics, Supply Chain & Fleet Operators', 'Manufacturing & Distribution Enterprises',
        'Hospitality, Travel & Booking Agencies', 'Marketing, Staffing & Recruitment Agencies', 'Legal, Accounting & Consulting Practices', 'Automotive Dealerships & Service Centers'
    ];


    return (
        <>

            <Helmet>
                <title>Best Automations Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best automations, workflow & business process services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Automations services, Best Automations services, Automations service in Hyderabad, Automations service in India, Automations service in USA, Automations service in Australia, Automations service in Dubai, Automations service in UAE, Automations service in KSA, Automations service in Canada, Automations service in UK, Business Process Automation Hyderabad, Workflow Automation Services, Accounting and Finance Automation, Robotic Process Automation RPA, CRM and Marketing Automation, API Integration and Custom Workflows, AI Business Automation, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/automations" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Automations Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end automations services, business process and workflow automation, accounting and CRM integration, RPA solutions, and AI-driven operational efficiency across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/automations" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Automations Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best automations, workflow & business process services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Automations services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Scale your operations without scaling manual effort. We engineer intelligent workflow automations, AI chatbots, WhatsApp APIs, and CRM integrations that keep your business running 24/7.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Workflow Automation', 'AI Chatbots', 'WhatsApp API', 'CRM & Sales Sync', 'n8n / Make / Zapier'].map((tag, index) => (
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
                            Explore Automation Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/automations.jpg"
                            alt="Business Process and AI Workflow Automation Solutions"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Eliminating Operational Bottlenecks with Intelligent Automation</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Manual data transfers, slow lead follow-ups, and disconnected software cost growing businesses thousands of hours every year. Our Business Automation Services in Hyderabad and across India connect your entire tech stack into a fast, self-running operational engine.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From AI-powered WhatsApp lead qualification and automated CRM pipelines to custom API webhooks, n8n/Make workflows, and automated finance reporting, we build reliable systems that let your team focus on high-value strategy.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Automation & Integration Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Automation Deliverables We Provide</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Automation Engineers?</h3>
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Key Strategic Benefits</h3>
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
                                <h3 className="h2 fw-bold mb-3">Automation Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Fast-growing startups, real estate firms, healthcare clinics, and enterprises across Hyderabad partner with our automation engineers to streamline sales pipelines, WhatsApp support, and back-office workflows.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Enterprise Automation</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Designing scalable cloud automations, AI agents, ERP-to-CRM connectors, and automated reporting systems for multi-location businesses across India.
                                </p>

                            </div>
                        </div>
                    </div>
                </section>

                {/* Industries Served */}
                <section className="py-5 bg-dark">
                    <div className="container py-4 text-center">
                        <h3 className="h2 fw-bold mb-4">Sectors We Serve</h3>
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

export default BusinessAutomations;