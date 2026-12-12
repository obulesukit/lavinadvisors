import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const GoogleAndMetaAds = () => {
    const services = [
        { icon: '🔍', title: 'Google Search & Intent Campaigns', desc: 'High-converting search ads targeting bottom-of-funnel keywords with tight match types, negative keyword lists, and compelling ad extensions.' },
        { icon: '📱', title: 'Meta Ads (Instagram & Facebook)', desc: 'Full-funnel social ad campaigns engineered for lead generation, brand awareness, and direct e-commerce sales across Feeds, Stories, and Reels.' },
        { icon: '🚀', title: 'Performance Max & Google Shopping', desc: 'AI-driven Performance Max campaigns and optimized Google Merchant Center product feeds built to maximize e-commerce ROAS.' },
        { icon: '🎬', title: 'YouTube & Display Advertising', desc: 'High-impact video ads and responsive display campaigns designed to capture attention, build demand, and retarget warm prospects.' },
        { icon: '🔄', title: 'Omnichannel Retargeting Funnels', desc: 'Sequential retargeting across Google Display, YouTube, Instagram, and Facebook to recover abandoned carts and convert undecided visitors.' },
        { icon: '🎯', title: 'Conversion Tracking & CAPI Setup', desc: 'Server-side Meta Conversions API (CAPI), Google Tag Manager, Enhanced Conversions, and GA4 attribution for accurate ROI measurement.' },
        { icon: '🧪', title: 'Ad Creative Testing & Copywriting', desc: 'Data-backed A/B testing of hooks, static graphics, UGC videos, and ad copy to eliminate creative fatigue and lower CPA.' },
        { icon: '🖥️', title: 'Landing Page CRO & Funnel Audits', desc: 'Optimizing post-click landing page speed, messaging, forms, and CTAs to turn paid clicks into qualified leads and paying customers.' },
    ];

    const benefits = [
        'Immediate, scalable visibility in front of high-intent buyers on Google and Meta', 'Higher Return on Ad Spend (ROAS) through disciplined bid and budget management', 'Lower Cost Per Lead (CPL) via continuous A/B testing of audiences and creatives',
        '100% accurate conversion tracking with server-side CAPI and Enhanced Conversions', 'Zero wasted ad spend through granular negative keyword and placement exclusions', 'Full-funnel coverage combining Google search intent with Meta demand generation',
        'Faster revenue acceleration for new product launches, offers, and seasonal sales', 'Predictable lead pipeline integrated directly with your CRM and sales team', 'Complete ownership and transparency of your Google Ads and Meta Business Manager',
        'Real-time Looker Studio reporting tying every rupee spent directly to business ROI'
    ];

    const whyChooseUs = [
        'Certified Google Ads & Meta Blueprint performance marketing specialists', 'Profit-first media buying focused on qualified leads, MER, and net ROAS',
        'In-house performance designers and copywriters producing high-converting ad creatives', 'Deep technical mastery of Google Tag Manager, GA4, Meta Pixel, and server-side CAPI',
        'Daily account monitoring, bid pacing, and proactive search-term hygiene', 'Proven frameworks for scaling both B2B lead generation and D2C e-commerce accounts',
        'Transparent fee structure—you pay ad platforms directly with 100% account ownership', 'Structured weekly creative testing sprints to beat ad fatigue and rising CPMs',
        'Seamless CRM integration (HubSpot, Zoho, Salesforce, WhatsApp) for instant lead routing', 'Dedicated performance strategist with weekly check-ins and live ROI dashboards'
    ];

    const deliverables = [
        'Google & Meta Ad Account Audit & Media Plan', 'Keyword, Audience & Funnel Architecture Blueprint', 'GTM, GA4, Meta Pixel & Conversions API Setup', 'High-Converting Ad Copy & Creative Testing Matrix',
        'Google Merchant Center & Dynamic Catalog Feed Setup', 'Negative Keyword & Placement Exclusion Playbook', 'Landing Page Conversion Rate Optimization Checklist', 'Live Looker Studio ROAS, CPL & Attribution Dashboard'
    ];

    const industries = [
        'E-Commerce, D2C & Retail Brands', 'Real Estate Developers & Luxury Projects', 'Healthcare, Clinics & Aesthetic Centers', 'IT, SaaS & B2B Enterprise Software',
        'Education, EdTech & Coaching Institutes', 'Finance, FinTech & Insurance Advisors', 'Hospitality, Resorts & Travel Agencies', 'Automotive Dealerships & EV Showrooms',
        'Home Services, Interiors & Solar', 'Legal, Consulting & Professional Services', 'Fitness Studios, Gyms & Wellness Brands', 'Manufacturing & B2B Industrial Suppliers'
    ];


    return (
        <>

            <Helmet>
                <title>Best Google &amp; Meta Ads Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best Google and Meta Ads, PPC & paid campaign services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Google and Meta Ads services, Best Google and Meta Ads services, Google and Meta Ads service in Hyderabad, Google and Meta Ads service in India, Google and Meta Ads service in USA, Google and Meta Ads service in Australia, Google and Meta Ads service in Dubai, Google and Meta Ads service in UAE, Google and Meta Ads service in KSA, Google and Meta Ads service in Canada, Google and Meta Ads service in UK, PPC Management Services Hyderabad, Google Search and Performance Max Campaigns, Facebook and Instagram Ads Management, Paid Lead Generation and ROAS Optimization, Retargeting and Conversion Tracking Setup, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/google-and-meta-ads" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Google & Meta Ads Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end Google and Meta Ads services, PPC campaign management, Google Search and Performance Max ads, Facebook and Instagram ad campaigns, and ROAS optimization across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/google-and-meta-ads" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Google & Meta Ads Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best Google and Meta Ads, PPC & paid campaign services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Google and Meta Ads services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Scale qualified leads and e-commerce revenue with precision-engineered paid media. We combine high-intent Google Search and Shopping campaigns with scroll-stopping Meta Ads to maximize your ROAS.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Google Search & PMax', 'Meta & Instagram Ads', 'Google Shopping', 'Retargeting Funnels', 'CAPI & Attribution'].map((tag, index) => (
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
                            Explore Paid Media Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/google-and-meta-ads.jpg"
                            alt="Google and Meta Ads Performance Marketing Campaigns"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Turning Paid Ad Spend Into Predictable, Scalable Revenue</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Profitable paid advertising requires more than boosting posts or bidding on broad keywords. Our Google and Meta Ads Services in Hyderabad and across India unite sharp media buying, conversion-focused creatives, and server-side tracking to deliver measurable growth.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether you are capturing urgent buyer demand on Google Search, scaling D2C sales through Performance Max and Instagram Reels, or building full-funnel B2B lead pipelines, we optimize every campaign for real bottom-line ROI.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Google & Meta Ads Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Paid Media Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    📈 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Paid Media Specialists?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Google & Meta Ads in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Real estate developers, healthcare clinics, SaaS startups, and D2C brands across Hyderabad partner with our performance marketers to generate high-intent local leads and scale profitable paid acquisition.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Performance Marketing</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Scaling e-commerce storefronts, multi-city franchises, and national enterprises across India with geo-targeted search campaigns, regional ad creatives, and full-funnel Meta retargeting.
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

export default GoogleAndMetaAds;