import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const EmailMarketing = () => {
    const services = [
        { icon: '🗺️', title: 'Email Strategy & Lifecycle Mapping', desc: 'Comprehensive customer journey audits, list growth blueprints, and retention roadmaps aligned with your sales and revenue goals.' },
        { icon: '🔄', title: 'Automated Drip & Lifecycle Flows', desc: 'Revenue-generating automated sequences including welcome series, abandoned cart recovery, post-purchase onboarding, and win-back flows.' },
        { icon: '🎨', title: 'Custom Responsive Email Design', desc: 'Brand-aligned, mobile-first, and dark-mode compatible HTML/MJML templates tested across Gmail, Outlook, and Apple Mail.' },
        { icon: '🎯', title: 'List Segmentation & Personalization', desc: 'Dynamic behavioral, demographic, and purchase-history segmentation to deliver hyper-relevant offers that maximize click-through rates.' },
        { icon: '🛡️', title: 'Deliverability & Domain Warmup', desc: 'Technical SPF, DKIM, and DMARC authentication, IP/domain warming, and proactive list hygiene to keep your emails out of spam folders.' },
        { icon: '📰', title: 'Newsletters & Promotional Campaigns', desc: 'Persuasive editorial newsletters, product launches, and seasonal sales campaigns crafted to drive repeat engagement and direct conversions.' },
        { icon: '🧪', title: 'A/B Testing & Conversion Optimization', desc: 'Systematic split-testing of subject lines, preview text, send times, layouts, and CTAs to continuously lift open and conversion rates.' },
        { icon: '📊', title: 'Revenue Attribution & Analytics', desc: 'End-to-end tracking across Klaviyo, HubSpot, Mailchimp, and Brevo tying every automated flow and broadcast directly to revenue.' },
    ];

    const benefits = [
        'Highest ROI digital channel with direct, owned access to your audience', 'Automated 24/7 revenue recovery from abandoned carts and browse drop-offs', 'Higher Customer Lifetime Value (CLTV) through post-purchase and VIP nurturing',
        'Stronger inbox placement and sender reputation via SPF, DKIM, and DMARC', 'Hyper-relevant messaging driven by real-time user behavior and purchase history', 'Zero reliance on unpredictable social media algorithms or rising paid ad CPMs',
        'Mobile-responsive, dark-mode friendly templates that render cleanly everywhere', 'Data-backed improvements in open rates, click-through rates, and conversions', 'Seamless two-way sync with Shopify, WooCommerce, HubSpot, and Zoho CRM',
        'Clear visibility into email-attributed revenue and subscriber list health'
    ];

    const whyChooseUs = [
        'Certified lifecycle strategists, conversion copywriters, and HTML/MJML developers', 'Deep platform mastery across Klaviyo, HubSpot, Mailchimp, Brevo, and ActiveCampaign',
        'Deliverability-first engineering ensuring emails land in the Primary inbox, not Spam', 'Revenue-focused approach prioritizing repeat purchases and pipeline over vanity opens',
        'Custom-designed, brand-consistent templates QA-tested across 50+ email clients', 'Strict compliance with GDPR, CAN-SPAM, and India DPDP data privacy regulations',
        'Proactive list hygiene, sunset flows, and bounce management to protect domain health', 'Continuous A/B testing of subject lines, send times, offers, and CTA placements',
        'Seamless integration with SMS, WhatsApp, and CRM workflows for omnichannel retention', 'Transparent monthly reporting tying every campaign and flow directly to net ROI'
    ];

    const deliverables = [
        'Email Account, List Hygiene & Deliverability Audit', 'Customer Lifecycle & Automated Flow Architecture', 'SPF, DKIM, DMARC & Domain Warmup Configuration', 'Custom Mobile & Dark-Mode Responsive Templates',
        'Welcome, Abandoned Cart & Win-Back Sequences', 'Behavioral Segmentation & Personalization Matrix', 'Monthly Campaign Calendar & A/B Testing Plan', 'Monthly Open Rate, CTR & Revenue Attribution Report'
    ];

    const industries = [
        'E-Commerce, D2C & Retail Brands', 'IT, SaaS & Subscription Platforms', 'Education, EdTech & Online Courses', 'Healthcare, Clinics & Wellness Brands',
        'Finance, FinTech & Wealth Advisors', 'Real Estate Developers & Brokerages', 'Hospitality, Hotels & Travel Portals', 'Beauty, Skincare & Fashion Labels',
        'B2B Consulting & Professional Services', 'Media, Publishing & Event Organizers', 'Fitness Studios & Nutrition Brands', 'Automotive Dealerships & After-Sales Services'
    ];


    return (
        <>
            <Helmet>
                <title>Best Email Marketing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best email marketing, drip campaign & lead nurturing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Email Marketing services, Best Email Marketing services, Email Marketing service in Hyderabad, Email Marketing service in India, Email Marketing service in USA, Email Marketing service in Australia, Email Marketing service in Dubai, Email Marketing service in UAE, Email Marketing service in KSA, Email Marketing service in Canada, Email Marketing service in UK, Email Marketing Agency Hyderabad, Automated Drip Campaigns and Workflows, B2B Lead Nurturing and Newsletter Design, Email Deliverability and List Segmentation, CRM Email Automation Mailchimp HubSpot, Cold Email Outreach and Conversion Optimization, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/email-marketing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Email Marketing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end email marketing services, automated drip campaigns, B2B lead nurturing, newsletter design, list segmentation, and CRM email workflows across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/email-marketing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Email Marketing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best email marketing, drip campaign & lead nurturing services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                     Email Marketing Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Turn subscribers into repeat buyers with high-converting email marketing. We engineer automated lifecycle flows, personalized campaigns, and bulletproof deliverability to maximize customer lifetime value.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Lifecycle Flows', 'Klaviyo & HubSpot', 'Deliverability', 'List Segmentation', 'Retention ROI'].map((tag, index) => (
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
                            Explore Email Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/email-marketing.jpg"
                            alt="Email Marketing Automation and Customer Retention Strategy"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Driving Predictable Repeat Revenue Through Owned-Audience Marketing</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Acquiring a customer is only half the battle—retaining and nurturing them is where real profit compounds. Our Email Marketing Services in Hyderabad and across India transform your subscriber list into a high-margin, automated revenue channel.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From technical domain authentication and abandoned cart recovery to segmented B2B nurture sequences and bespoke HTML newsletters, our lifecycle specialists design every email to land in the primary inbox and inspire action.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Email Marketing Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Email Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    📧 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Email Marketing Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Email Marketing in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    D2C brands, SaaS startups, healthcare networks, and B2B enterprises across Hyderabad partner with our retention specialists for automated drip campaigns, CRM email sync, and high-converting newsletters.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India & Global Retention Campaigns</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Scaling e-commerce stores, subscription platforms, and enterprise sales pipelines across India and international markets with data-driven lifecycle automation and inbox-ready email engineering.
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

export default EmailMarketing;