import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const WebDesignAndDevelopment = () => {
    const services = [
        { icon: '🎨', title: 'UI/UX & Custom Website Design', desc: 'User-centric wireframing, interactive Figma prototypes, and brand-aligned visual interfaces engineered for high engagement and conversions.' },
        { icon: '💻', title: 'Full-Stack Web Development', desc: 'Scalable, clean-code front-end and back-end development using React, Next.js, Node.js, Python, and modern cloud architectures.' },
        { icon: '🛒', title: 'E-Commerce & Online Storefronts', desc: 'High-converting online stores built on Shopify, WooCommerce, or custom frameworks with secure payment gateways and inventory sync.' },
        { icon: '⚡', title: 'Web Applications & SaaS Platforms', desc: 'Bespoke customer portals, interactive dashboards, booking engines, and multi-tenant SaaS products built for speed and reliability.' },
        { icon: '📝', title: 'CMS & Corporate Website Development', desc: 'Flexible, easy-to-manage websites powered by WordPress, Strapi, or headless CMS platforms tailored for marketing teams.' },
        { icon: '📱', title: 'Responsive & Mobile-First Engineering', desc: 'Pixel-perfect layouts that adapt seamlessly across desktops, tablets, and smartphones with fast load times on every network.' },
        { icon: '🔍', title: 'SEO Architecture & Performance Tuning', desc: 'Technical SEO setup, semantic HTML, schema markup, and Core Web Vitals optimization to boost search rankings and page speed.' },
        { icon: '🛡️', title: 'Maintenance, Security & Cloud Hosting', desc: 'Ongoing site monitoring, SSL hardening, automated backups, cloud deployment (AWS/Vercel), and dedicated technical support.' },
    ];

    const benefits = [
        'Mobile-first, responsive experiences across all devices and screen sizes', 'Higher conversion rates driven by intuitive UI/UX design flows', 'Lightning-fast page loads passing Google Core Web Vitals benchmarks',
        'SEO-ready technical architecture built to rank from day one', 'Scalable codebase engineered to grow alongside your business', 'Seamless integration with CRMs, ERPs, payment gateways, and third-party APIs',
        'Enterprise-grade security with SSL, firewall rules, and regular patching', 'Easy content updates via intuitive CMS dashboards without developer reliance', 'Consistent brand identity reinforced across every digital touchpoint',
        'Lower long-term maintenance costs through clean, modular development standards'
    ];

    const whyChooseUs = [
        'Senior UI/UX designers and full-stack engineers working under one roof', 'Deep proficiency in React, Next.js, TypeScript, Node.js, WordPress, and Shopify',
        'Conversion-focused design approach backed by real user behavior insights', 'Strict adherence to WCAG accessibility guidelines and clean coding standards',
        'Transparent agile sprints with live staging links for real-time feedback', 'Built-in technical SEO, schema markup, and analytics tracking from launch',
        'Comprehensive cross-browser and multi-device QA testing before go-live', 'Seamless API integrations with payment gateways, WhatsApp, Zoho, and HubSpot',
        'Clear project milestones, fixed timelines, and zero hidden deployment costs', 'Dedicated post-launch support, SLA maintenance, and team training'
    ];

    const deliverables = [
        'UI/UX Wireframes & Interactive Figma Prototypes', 'Responsive Front-End & Back-End Source Code', 'Technical SEO & Core Web Vitals Audit Report', 'Cross-Browser & Mobile QA Testing Matrix',
        'CMS Admin Guide & Team Training Documentation', 'API Integration & Database Architecture Blueprint', 'SSL, Security Hardening & Automated Backup Setup', 'Cloud Hosting, Domain & CI/CD Deployment Log'
    ];

    const industries = [
        'IT, SaaS & Technology Startups', 'E-Commerce, D2C & Retail Brands', 'Healthcare, Clinics & Diagnostics', 'Real Estate, Construction & Architecture',
        'Finance, FinTech & Advisory Firms', 'Education, EdTech & Coaching Institutes', 'Manufacturing & B2B Industrial Units', 'Hospitality, Travel & Restaurants',
        'Logistics, Mobility & Supply Chain', 'Media, Entertainment & Creative Agencies', 'Legal, Consulting & Professional Services', 'Automotive Dealerships & EV Networks'
    ];


    return (
        <>
            <Helmet>
                <title>Best Web Design &amp; Development Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best web design & development, custom website & web app services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Web Design and Development services, Best Web Design and Development services, Web Design and Development service in Hyderabad, Web Design and Development service in India, Web Design and Development service in USA, Web Design and Development service in Australia, Web Design and Development service in Dubai, Web Design and Development service in UAE, Web Design and Development service in KSA, Web Design and Development service in Canada, Web Design and Development service in UK, Web Design Services Hyderabad, Custom Website Development, Full Stack Web Application Development, Responsive UI UX Design, SEO Friendly Website Design, E-Commerce Web Development, Corporate Website Redesign, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/web-design-and-development" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Web Design & Development Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end web design and development services, responsive UI/UX design, custom full-stack web applications, e-commerce platforms, and SEO-ready corporate websites across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/web-design-and-development" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Web Design & Development Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best web design & development, custom website & web app services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Web Design and Development services
                                </h1>
                                
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Build fast, visually compelling, and conversion-driven digital experiences. We craft custom websites, scalable web applications, and high-performing e-commerce platforms tailored to your brand.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['UI/UX Design', 'React & Next.js', 'E-Commerce', 'Custom Web Apps', 'SEO-Optimized'].map((tag, index) => (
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
                            Explore Web Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/web-design-and-development.jpg"
                            alt="Custom Web Design and Full-Stack Development Solutions"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Engineering Digital Platforms That Engage Users & Accelerate Growth</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Your website is the centerpiece of your digital presence. Our Web Design and Development Services in Hyderabad and across India combine refined visual design with modern full-stack engineering to turn visitors into loyal customers.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From bespoke corporate websites and high-speed React applications to full-featured e-commerce stores, headless CMS platforms, and API integrations, we deliver secure, scalable, and search-engine-friendly web solutions built for measurable business impact.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Web Design & Development Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Web Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    💻 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Web Developers?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Web Design Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Startups, corporate enterprises, D2C brands, and growing businesses across Hyderabad partner with our web engineering team for bespoke UI/UX design, custom web portals, and high-converting digital storefronts.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Web Development Support</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Delivering scalable websites, cloud-hosted web applications, e-commerce platforms, and ongoing technical maintenance for clients across major Indian commercial and technology hubs.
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

export default WebDesignAndDevelopment;