import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const SearchEngineOptimization = () => {
    const services = [
        { icon: '⚙️', title: 'Technical SEO & Site Architecture', desc: 'Comprehensive crawlability audits, Core Web Vitals optimization, XML sitemaps, structured schema markup, and indexation fixes for peak search performance.' },
        { icon: '🔑', title: 'Keyword Research & Intent Mapping', desc: 'Competitor gap analysis and high-intent keyword clustering to target commercial, local, and informational queries that drive qualified leads.' },
        { icon: '✍️', title: 'On-Page SEO & Content Optimization', desc: 'Optimizing meta tags, heading hierarchies, internal linking structures, and E-E-A-T aligned landing pages to capture top SERP positions.' },
        { icon: '📍', title: 'Local SEO & Google Business Profile', desc: 'Dominating Google Maps and local pack rankings through GBP optimization, local citations, hyper-local landing pages, and review velocity.' },
        { icon: '🔗', title: 'White-Hat Link Building & Digital PR', desc: 'High-authority backlink acquisition through editorial placements, guest contributions, and digital PR to strengthen domain authority safely.' },
        { icon: '🛒', title: 'E-Commerce SEO (Shopify & WooCommerce)', desc: 'Scaling organic product discovery with faceted navigation fixes, product schema, category page optimization, and conversion-focused copy.' },
        { icon: '🤖', title: 'AI Search & GEO Optimization', desc: 'Structuring authoritative, entity-rich content designed to earn citations in Google AI Overviews and generative search engines.' },
        { icon: '📊', title: 'SEO Analytics & ROI Attribution', desc: 'Live Looker Studio dashboards integrating GA4 and Google Search Console to track organic traffic, keyword rankings, and lead conversions.' },
    ];

    const benefits = [
        'Sustainable, compounding organic traffic without perpetual ad spend', 'Higher visibility on Page 1 for high-intent commercial keywords', 'Improved website speed, usability, and Google Core Web Vitals scores',
        'Stronger local presence in Google Maps and "near me" searches', 'Higher-quality inbound leads with lower long-term acquisition costs', 'Enhanced brand credibility and trust through top organic rankings',
        'Future-proof visibility across traditional SERPs and AI search overviews', 'Clean, penalty-free backlink profile built via 100% white-hat methods', 'Clear attribution of organic search traffic directly to sales and inquiries',
        'Outranking local and national competitors across key service verticals'
    ];

    const whyChooseUs = [
        'Senior technical SEO specialists, content strategists, and digital PR experts', '100% white-hat, Google-compliant methodologies built for long-term stability',
        'Revenue-focused SEO targeting bottom-of-funnel leads, not just vanity traffic', 'Deep expertise across WordPress, Shopify, React/Next.js, and custom web apps',
        'Full transparency with live GA4, Search Console, and Looker Studio dashboards', 'Proactive adaptation to Google Core updates and AI-driven search shifts',
        'Dedicated SEO content writers crafting authoritative, E-E-A-T compliant copy', 'Granular technical audits covering crawl budget, JS rendering, and schema',
        'Clear monthly roadmaps with prioritized deliverables and measurable KPIs', 'Dedicated SEO account strategist with bi-weekly performance reviews'
    ];

    const deliverables = [
        'Comprehensive Technical SEO & Crawl Audit Report', 'Competitor Gap & Keyword Intent Mapping Sheet', 'On-Page Optimization & Internal Linking Blueprint', 'Schema Markup & Core Web Vitals Fix Log',
        'Google Business Profile & Local Citation Audit', 'Monthly SEO Content & Topic Cluster Roadmap', 'White-Hat Backlink & Digital PR Acquisition Report', 'Live GA4, GSC & Organic ROI Performance Dashboard'
    ];

    const industries = [
        'IT, SaaS & B2B Technology Companies', 'E-Commerce, D2C & Online Retailers', 'Healthcare, Hospitals & Clinics', 'Real Estate Developers & Property Portals',
        'Finance, FinTech & Advisory Firms', 'Education, EdTech & Coaching Institutes', 'Manufacturing & Industrial Exporters', 'Hospitality, Hotels & Travel Agencies',
        'Legal, Accounting & Consulting Firms', 'Home Services & Local Franchises', 'Automotive Dealerships & EV Brands', 'Logistics, Supply Chain & Warehousing'
    ];


    return (
        <>
            <Helmet>
                <title>Best Search Engine Optimization (SEO) Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best search engine optimization (SEO) & ranking services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Search Engine Optimization services, SEO services, Best Search Engine Optimization services, Best SEO services, Search Engine Optimization service in Hyderabad, SEO service in Hyderabad, Search Engine Optimization service in India, Search Engine Optimization service in USA, Search Engine Optimization service in Australia, Search Engine Optimization service in Dubai, Search Engine Optimization service in UAE, Search Engine Optimization service in KSA, Search Engine Optimization service in Canada, Search Engine Optimization service in UK, Technical SEO Audit Hyderabad, On-Page and Off-Page SEO Services, Local SEO and Google Business Profile Optimization, Keyword Research and Link Building, E-Commerce and B2B SEO Agency, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/search-engine-optimization" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Search Engine Optimization (SEO) Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end search engine optimization (SEO) services, technical SEO audits, on-page and off-page optimization, local SEO, and organic traffic growth across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/search-engine-optimization" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Search Engine Optimization (SEO) Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best search engine optimization (SEO) & ranking services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Search Engine Optimization (SEO) Services 
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Dominate organic search results and capture high-intent customers. We deliver technical SEO, authoritative content strategies, local search dominance, and white-hat link building built for compounding growth.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Technical SEO', 'Local SEO', 'On-Page & Content', 'Link Building', 'E-Commerce SEO'].map((tag, index) => (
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
                            Explore SEO Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/search-engine-optimization.jpg"
                            alt="Search Engine Optimization (SEO) and Organic Growth Strategy"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Turning Organic Search Into Your Most Profitable Acquisition Channel</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Ranking on Page 1 requires more than keywords—it demands technical excellence, authoritative content, and a fast user experience. Our Search Engine Optimization (SEO) Services in Hyderabad and across India help businesses win sustainable organic visibility and qualified inbound leads.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From resolving complex crawl and Core Web Vitals bottlenecks to building topic clusters, optimizing Google Business Profiles, and earning high-authority backlinks, our specialists engineer search strategies that deliver measurable, long-term ROI.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Search Engine Optimization (SEO) Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core SEO Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🔍 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our SEO Specialists?</h3>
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
                                <h3 className="h2 fw-bold mb-3">SEO Services in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Tech startups, healthcare clinics, real estate developers, and retail businesses across Hyderabad rely on our SEO architects for local pack dominance, technical optimization, and consistent organic lead generation.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India & National SEO Campaigns</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Helping multi-location enterprises, SaaS platforms, and e-commerce brands rank nationwide across competitive commercial keywords with scalable content and digital PR strategies.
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

export default SearchEngineOptimization;