import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const InfluencerMarketing = () => {
    const services = [
        { icon: '🔍', title: 'Creator Discovery & Audience Vetting', desc: 'Data-backed identification of niche, regional, and macro creators with verified audience demographics and zero fake-follower inflation.' },
        { icon: '🎬', title: 'Campaign Strategy & Creative Briefing', desc: 'Developing viral hooks, storytelling angles, and structured creative briefs that align with your brand while preserving each creator’s authentic voice.' },
        { icon: '🤝', title: 'Negotiation, Contracting & Compliance', desc: 'End-to-end rate negotiation, deliverable timelines, usage-rights licensing, exclusivity clauses, and ASCI disclosure compliance.' },
        { icon: '🎥', title: 'UGC Production for Paid Ads', desc: 'Sourcing high-converting User-Generated Content (UGC) reviews, unboxings, and tutorials engineered specifically for Meta and YouTube ad scaling.' },
        { icon: '📱', title: 'Instagram Reels & YouTube Integrations', desc: 'Managing dedicated product reviews, integrated mid-rolls, short-form Reels, YouTube Shorts, and LinkedIn B2B creator collaborations.' },
        { icon: '🚀', title: 'Creator Whitelisting & Paid Amplification', desc: 'Running Meta Partnership Ads and YouTube Spark-style promotions directly through creator handles to dramatically lower CPA and boost ROAS.' },
        { icon: '🎁', title: 'Product Seeding & Ambassador Programs', desc: 'Executing high-volume PR gifting campaigns, launch events, and long-term brand ambassador retainers that build sustained market buzz.' },
        { icon: '📊', title: 'Attribution, Promo Codes & ROI Tracking', desc: 'Granular performance tracking using custom UTM links, unique coupon codes, Earned Media Value (EMV), and direct conversion attribution.' },
    ];

    const benefits = [
        'Instant brand credibility powered by trusted voices in your target niche', 'Higher engagement and watch-time compared to traditional brand-led ads', 'Hyper-local market penetration through regional and vernacular creators',
        'Scalable library of authentic UGC assets ready for paid social and web pages', 'Lower Customer Acquisition Cost (CPA) via creator whitelisting and dark posting', 'Faster product launch velocity with coordinated multi-creator drops',
        'Zero bot-inflated budgets thanks to strict audience authenticity audits', 'Direct, trackable sales via unique promo codes and affiliate UTM links', 'Long-term organic discoverability across YouTube search and Instagram Reels',
        'Full operational relief—we handle outreach, shipping, approvals, and payouts'
    ];

    const whyChooseUs = [
        'Direct network of vetted nano, micro, macro, and celebrity creators across India', 'Data-first vetting tools auditing engagement rate, audience age, city, and bot score',
        'Performance-driven mindset focused on conversions, UGC quality, and ROAS—not just views', 'End-to-end execution covering outreach, contracts, product seeding, and content QA',
        'Strong regional creator bench covering Telugu, Hindi, Tamil, Kannada, and English markets', 'Pre-negotiated usage rights and whitelisting permissions built into creator agreements',
        'Strict adherence to ASCI influencer disclosure guidelines and brand-safety standards', 'Seamless integration with your Meta and Google Ads teams for paid amplification',
        'Consolidated single-invoice billing with transparent creator fee breakdowns', 'Dedicated campaign manager with live tracking sheets and post-campaign ROI decks'
    ];

    const deliverables = [
        'Vetted Creator Shortlist & Audience Authenticity Audit', 'Campaign Concept, Hooks & Creative Brief Deck', 'Creator Contracts, Usage Rights & ASCI Compliance Kit', 'Product Seeding & Deliverable Schedule Tracker',
        'Pre-Approved Reels, Shorts & Raw UGC Asset Library', 'Whitelisting & Meta Partnership Ad Configuration', 'Custom UTM Links & Promo Code Attribution Sheet', 'Post-Campaign Reach, Engagement, EMV & ROAS Report'
    ];

    const industries = [
        'Beauty, Skincare & Personal Care', 'Fashion, Apparel & D2C Lifestyle', 'Food, Beverage, Cafes & Hospitality', 'Consumer Electronics, Gadgets & Tech',
        'Health, Wellness, Fitness & Nutrition', 'Finance, FinTech & Trading Apps', 'Education, EdTech & Upskilling Platforms', 'Real Estate & Luxury Living',
        'Gaming, Mobile Apps & Entertainment', 'Travel, Tourism & Experiential Brands', 'Automotive, EVs & Mobility', 'B2B SaaS & LinkedIn Thought Leadership'
    ];


    return (
        <>
            <Helmet>
                <title>Best Influencer Marketing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best influencer marketing, creator & brand campaign services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Influencer Marketing services, Best Influencer Marketing services, Influencer Marketing service in Hyderabad, Influencer Marketing service in India, Influencer Marketing service in USA, Influencer Marketing service in Australia, Influencer Marketing service in Dubai, Influencer Marketing service in UAE, Influencer Marketing service in KSA, Influencer Marketing service in Canada, Influencer Marketing service in UK, Influencer Marketing Agency Hyderabad, Creator Partnerships and Brand Collaborations, Instagram and YouTube Influencer Campaigns, Micro and Macro Influencer Outreach, UGC Content Creation and Sponsorships, Influencer Campaign ROI Tracking, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/influencer-marketing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Influencer Marketing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end influencer marketing services, creator partnerships, Instagram and YouTube influencer campaigns, UGC content production, and campaign ROI tracking across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/influencer-marketing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Influencer Marketing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best influencer marketing, creator & brand campaign services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                    Influencer Marketing Services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Amplify brand trust and drive measurable conversions through authentic creator storytelling. We manage end-to-end influencer discovery, campaign execution, UGC production, and ROI tracking across Instagram, YouTube, and LinkedIn.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Creator Discovery', 'Reels & YouTube', 'UGC Campaigns', 'Whitelisting Ads', 'ROI Tracking'].map((tag, index) => (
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
                            Explore Influencer Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/influencer-marketing.jpg"
                            alt="Influencer Marketing and Creator Partnership Campaigns"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Turning Authentic Creator Advocacy Into Measurable Brand Growth</h2>
                                <p className="fs-5 text-light opacity-75">
                                    People trust people far more than traditional banner ads. Our Influencer Marketing Services in Hyderabad and across India connect your brand with vetted, high-affinity creators who spark genuine conversations and drive real purchase intent.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From regional Telugu and pan-India micro-influencer seeding to YouTube product integrations, B2B LinkedIn creators, and whitelisted UGC ad scaling, we handle every detail—from outreach and contracting to attribution and ROI reporting.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Influencer Marketing Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Influencer Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🤝 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Influencer Specialists?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Influencer Marketing in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Restaurants, D2C labels, real estate launches, and lifestyle brands across Hyderabad partner with our talent team to tap into top Telugu and English creators for hyper-local buzz and footfall.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India & Regional Creator Campaigns</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Executing multi-language creator campaigns, nationwide product seeding, and large-scale UGC production across Tier-1, Tier-2, and Tier-3 Indian markets.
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

export default InfluencerMarketing;