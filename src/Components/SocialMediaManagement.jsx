import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const SocialMediaManagement = () => {
    const services = [
        { icon: '🗓️', title: 'Editorial Calendars & Daily Scheduling', desc: 'End-to-end content planning, peak-time publishing, and consistent posting cadence across Instagram, LinkedIn, Facebook, X, and YouTube.' },
        { icon: '🎨', title: 'Brand-Consistent Visuals & Copywriting', desc: 'On-brand feed aesthetics, carousels, stories, short-form Reels, and persuasive captions tailored to each platform’s native format.' },
        { icon: '💬', title: 'Community & Inbox Management', desc: 'Timely responses to comments, direct messages, and customer inquiries using structured brand-voice playbooks and escalation workflows.' },
        { icon: '🛠️', title: 'Profile Optimization & Page Governance', desc: 'Complete bio structuring, highlight curation, link-in-bio setup, verification support, and role-based account security management.' },
        { icon: '👂', title: 'Social Listening & Brand Monitoring', desc: 'Real-time tracking of brand mentions, industry conversations, competitor activity, and audience sentiment across social channels.' },
        { icon: '🛡️', title: 'Reputation & Crisis Management', desc: 'Proactive review handling, spam moderation, and rapid-response protocols to protect brand credibility during sensitive situations.' },
        { icon: '🤝', title: 'Creator & Community Collaborations', desc: 'Coordinating user-generated content (UGC), co-authored posts, giveaways, and interactive polls to keep audiences actively engaged.' },
        { icon: '📊', title: 'Monthly Account Health & Engagement Reports', desc: 'Actionable monthly insights covering follower growth, engagement rate, reach, response times, and top-performing content pillars.' },
    ];

    const benefits = [
        'Uninterrupted, consistent brand presence without taxing your internal team', 'Faster response times to customer DMs, comments, and service queries', 'Cohesive visual identity and unified brand voice across every social channel',
        'Stronger organic audience retention through active community nurturing', 'Zero missed publishing windows with pre-approved monthly content calendars', 'Proactive protection against negative PR, spam, and off-brand interactions',
        'Clear insights into audience behavior, peak posting hours, and top formats', 'Higher profile discoverability via social SEO keywords, hashtags, and alt text', 'Seamless alignment between seasonal promotions, product launches, and daily posts',
        'Scalable multi-platform management built for growing and multi-branch brands'
    ];

    const whyChooseUs = [
        'Dedicated social media managers, graphic designers, and copywriters on your account', 'Structured monthly approval workflows—nothing goes live without your sign-off',
        'Platform-native management across Instagram, LinkedIn, Facebook, YouTube, and X', 'Rapid community response SLAs with customized FAQ and tone-of-voice guides',
        'Enterprise scheduling, social listening, and unified inbox tools included', 'Proactive trend monitoring to keep your daily feed fresh and culturally relevant',
        'Strict account security hygiene with role-based permissions and 2FA governance', 'Consistent grid planning and highlight curation for a polished first impression',
        'Transparent monthly engagement reports tied to real audience growth metrics', 'Dedicated account point-of-contact with bi-weekly content syncs and reviews'
    ];

    const deliverables = [
        'Social Profile Audit & Brand Voice Playbook', 'Monthly Editorial Calendar & Posting Schedule', 'Custom Feed Graphics, Stories & Short-Form Reels', 'Hashtag, Social SEO & Caption Architecture',
        'Community Moderation & DM Response Matrix', 'Social Listening & Competitor Watch Summary', 'Crisis Escalation & Account Security Protocol', 'Monthly Engagement, Reach & Growth Scorecard'
    ];

    const industries = [
        'Hospitality, Restaurants & Cafes', 'E-Commerce, D2C & Retail Brands', 'Healthcare, Hospitals & Clinics', 'Real Estate & Luxury Developers',
        'IT, SaaS & Corporate Enterprises', 'Education, Colleges & EdTech Platforms', 'Beauty, Wellness & Lifestyle Labels', 'Finance, FinTech & Advisory Firms',
        'Automotive Dealerships & EV Showrooms', 'Fitness Studios, Gyms & Sports Brands', 'Travel, Tourism & Event Companies', 'Manufacturing & B2B Industrial Brands'
    ];


    return (
        <>
            <Helmet>
                <title>Best Social Media Management (SMM) Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best social media management (SMM), content & brand services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Social Media Management services, SMM services, Best Social Media Management services, Best SMM services, Social Media Management service in Hyderabad, SMM service in Hyderabad, Social Media Management service in India, Social Media Management service in USA, Social Media Management service in Australia, Social Media Management service in Dubai, Social Media Management service in UAE, Social Media Management service in KSA, Social Media Management service in Canada, Social Media Management service in UK, Social Media Account Management Hyderabad, Content Calendar and Post Scheduling, Community Management and Audience Engagement, LinkedIn and Instagram Profile Management, Social Media Analytics and Reporting, Corporate Brand Reputation Management, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/social-media-management" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Social Media Management (SMM) Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end social media management (SMM) services, content calendar planning, post scheduling, community engagement, and performance reporting across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/social-media-management" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Social Media Management (SMM) Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best social media management (SMM), content & brand services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Social Media Management (SMM) Services
                                </h1>
                                
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Keep your brand active, polished, and responsive every single day. We handle end-to-end content scheduling, creative production, community care, and profile governance across all your social platforms.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Content Calendars', 'Daily Scheduling', 'Community Care', 'Profile Governance', 'Social Listening'].map((tag, index) => (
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
                            Explore SMM Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/social-media-management.jpg"
                            alt="Social Media Management (SMM) and Community Operations"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Consistent Brand Execution & Active Community Care Across Every Channel</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Managing multiple social channels daily demands creative discipline, timely audience engagement, and constant platform awareness. Our Social Media Management (SMM) Services in Hyderabad and nationwide take the operational burden off your team while elevating your digital presence.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From structured monthly editorial calendars and platform-tailored visual storytelling to active DM moderation, reputation safeguarding, and monthly analytics scorecards, we ensure your social profiles work tirelessly as an always-on brand asset.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Social Media Management (SMM) Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core SMM Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    🗓️ {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Social Media Managers?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Social Media Management in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Restaurants, clinics, corporate enterprises, and lifestyle brands across Hyderabad depend on our social media managers for consistent daily publishing, responsive inbox care, and cohesive brand storytelling.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India Multi-Channel Management</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Managing centralized and multi-location social media accounts for national brands across India with localized content calendars, unified brand governance, and dedicated community support.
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

export default SocialMediaManagement;