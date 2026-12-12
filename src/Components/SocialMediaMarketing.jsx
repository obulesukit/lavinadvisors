import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const SocialMediaMarketing = () => {
    const services = [
        { icon: '🎯', title: 'Social Media Strategy & Audits', desc: 'Audience persona research, competitor benchmarking, channel selection, and tailored content roadmaps aligned with your business goals.' },
        { icon: '🎬', title: 'Content Creation & Reels Production', desc: 'Scroll-stopping short-form videos, Instagram Reels, carousels, motion graphics, and persuasive copy crafted for maximum reach.' },
        { icon: '📣', title: 'Paid Social Advertising (Meta & LinkedIn)', desc: 'Full-funnel ad campaigns across Instagram, Facebook, LinkedIn, and YouTube designed for high-intent lead generation and ROAS.' },
        { icon: '💬', title: 'Community Management & Engagement', desc: 'Proactive comment moderation, DM workflows, reputation monitoring, and authentic audience interaction that builds brand loyalty.' },
        { icon: '🤝', title: 'Influencer & Creator Partnerships', desc: 'End-to-end creator sourcing, campaign briefing, contract management, and performance tracking for niche and macro influencers.' },
        { icon: '💼', title: 'LinkedIn B2B Growth & Executive Branding', desc: 'Thought-leadership content, company page optimization, and founder positioning to attract enterprise decision-makers.' },
        { icon: '🛍️', title: 'Social Commerce & Shop Integration', desc: 'Setting up Instagram Shops, Facebook Catalogs, and shoppable posts integrated directly with your e-commerce store.' },
        { icon: '📈', title: 'Analytics, Attribution & ROI Reporting', desc: 'Transparent monthly dashboards tracking reach, engagement rate, CPL, ROAS, and conversion attribution across every platform.' },
    ];

    const benefits = [
        'Consistent, recognizable brand presence across all key social platforms', 'Lower customer acquisition costs through hyper-targeted paid social ads', 'Higher organic reach powered by algorithm-friendly Reels and short-form video',
        'Direct lead generation and pipeline growth from Meta and LinkedIn funnels', 'Stronger customer trust through active community engagement and social proof', 'Data-backed creative testing that continuously improves ad performance',
        'Faster market feedback via polls, comments, and real-time social listening', 'Scalable influencer collaborations that expand reach into new demographics', 'Seamless retargeting of website visitors to recover abandoned carts and leads',
        'Clear visibility into campaign ROI with monthly executive performance reports'
    ];

    const whyChooseUs = [
        'Dedicated strategists, copywriters, video editors, and media buyers in one team', 'Proven expertise across Instagram, LinkedIn, Facebook, YouTube, and X',
        'Performance-first mindset focused on qualified leads and revenue, not vanity metrics', 'In-house short-form video and graphic design studio for rapid turnaround',
        'Structured monthly content calendars with clear approval workflows before publishing', 'Advanced Meta Pixel, Conversions API (CAPI), and LinkedIn Insight Tag tracking',
        'Continuous A/B testing of hooks, ad creatives, audiences, and landing pages', 'Agile trend-jacking to keep your brand culturally relevant and top-of-mind',
        'Transparent ad spend management with direct access to your ad accounts', 'Dedicated account manager with bi-weekly strategy reviews and live dashboards'
    ];

    const deliverables = [
        'Comprehensive Social Media Audit & Strategy Deck', 'Monthly Content Calendar & Publishing Schedule', 'Custom Graphics, Carousels & Short-Form Reels', 'Paid Ad Funnel Architecture & Audience Targeting Plan',
        'Meta Pixel & Conversions API Tracking Setup', 'Influencer Outreach & Campaign Execution Brief', 'Community Management & DM Response Playbook', 'Monthly Analytics, ROAS & Growth Performance Report'
    ];

    const industries = [
        'E-Commerce, D2C & Fashion Brands', 'Hospitality, Restaurants & Cafes', 'Real Estate & Luxury Developers', 'Healthcare, Clinics & Wellness Centers',
        'IT, SaaS & B2B Technology Firms', 'Education, EdTech & Coaching Institutes', 'Beauty, Skincare & Lifestyle Labels', 'Finance, FinTech & Wealth Advisors',
        'Retail Chains & Supermarkets', 'Automotive Dealerships & EV Brands', 'Travel, Tourism & Event Agencies', 'Fitness Studios & Sports Brands'
    ];


    return (
        <>
            <Helmet>
                <title>Best Social Media Marketing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best social media marketing, brand growth & paid ad services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Social Media Marketing services, Best Social Media Marketing services, Social Media Marketing service in Hyderabad, Social Media Marketing service in India, Social Media Marketing service in USA, Social Media Marketing service in Australia, Social Media Marketing service in Dubai, Social Media Marketing service in UAE, Social Media Marketing service in KSA, Social Media Marketing service in Canada, Social Media Marketing service in UK, Social Media Management Hyderabad, Instagram and LinkedIn Marketing, Meta and Facebook Ads Management, Content Creation and Brand Strategy, B2B Lead Generation Social Media, Paid Social Media Campaigns, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/social-media-marketing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Social Media Marketing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end social media marketing services, strategic content creation, Instagram and LinkedIn growth, Meta paid ad campaigns, and B2B lead generation across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/social-media-marketing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Social Media Marketing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best social media marketing, brand growth & paid ad services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                     Social Media Marketing services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Turn followers into loyal customers with data-driven social media marketing. We combine thumb-stopping creative, strategic storytelling, and high-ROAS paid campaigns to scale your brand.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Content Strategy', 'Reels & Video', 'Meta & LinkedIn Ads', 'Influencer Marketing', 'Community Growth'].map((tag, index) => (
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
                            Explore Social Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/social-media-marketing.jpg"
                            alt="Social Media Marketing Strategy and Paid Campaign Management"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Building Magnetic Brands & Measurable Revenue Across Social Channels</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Attention is today&apos;s most valuable currency. Our Social Media Marketing Services in Hyderabad and across India help ambitious brands cut through the noise with cohesive visual storytelling, community-first engagement, and precision-targeted ad campaigns.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    Whether you are launching a D2C product on Instagram, generating B2B enterprise leads on LinkedIn, or scaling omnichannel paid social funnels, our creative and performance teams manage every touchpoint from concept to conversion.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Social Media Marketing Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Social Media Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    📣 {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Social Media Experts?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Social Media Marketing in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Consumer brands, hospitality venues, tech startups, and B2B enterprises across Hyderabad partner with our social media strategists for viral content production, paid lead generation, and community growth.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Social Media Campaigns</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Scaling regional and national brands across major Indian markets with multilingual creatives, hyper-local paid targeting, creator collaborations, and full-funnel social advertising.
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

export default SocialMediaMarketing;