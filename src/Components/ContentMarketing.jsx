import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";
const ContentMarketing = () => {
    const services = [
        { icon: '🗺️', title: 'Content Strategy & Editorial Roadmaps', desc: 'Audience persona mapping, content gap audits, topic cluster planning, and quarterly editorial calendars aligned with your sales funnel.' },
        { icon: '✍️', title: 'SEO Blogs & Long-Form Articles', desc: 'Research-backed, E-E-A-T compliant blog posts, pillar guides, and comparison articles engineered to rank on Google and capture organic demand.' },
        { icon: '🖥️', title: 'Website & Landing Page Copywriting', desc: 'Persuasive, conversion-focused messaging for homepages, service pages, and campaign landing pages designed to turn visitors into leads.' },
        { icon: '📘', title: 'Whitepapers, E-Books & Case Studies', desc: 'Authoritative B2B lead magnets, customer success stories, and industry reports that build credibility and accelerate enterprise sales.' },
        { icon: '📧', title: 'Email Newsletters & Nurture Sequences', desc: 'High-open-rate newsletters, onboarding flows, and automated drip copy that keep prospects engaged from first touch to conversion.' },
        { icon: '🎬', title: 'Video Scripts & Visual Storytelling', desc: 'Engaging scripts for brand explainers, YouTube videos, Instagram Reels, infographics, and interactive carousels that simplify complex ideas.' },
        { icon: '💼', title: 'Thought Leadership & Executive Ghostwriting', desc: 'Positioning founders and C-suite leaders as industry authorities through sharp LinkedIn articles, op-eds, and PR-ready commentary.' },
        { icon: '🔄', title: 'Content Distribution & Repurposing', desc: 'Maximizing ROI by transforming every pillar piece into multi-channel assets across social media, email, podcasts, and sales decks.' },
    ];

    const benefits = [
        'Compounding organic traffic driven by evergreen, search-optimized content', 'Stronger brand authority and buyer trust across every stage of the funnel', 'Higher lead quality as prospects self-educate before speaking with sales',
        'Lower long-term customer acquisition costs compared to paid ads alone', 'Consistent, unmistakable brand voice across web, email, and social channels', 'Higher landing page conversion rates through sharp, benefit-led copywriting',
        'Improved sales enablement with case studies, decks, and objection-busting guides', 'Greater shareability and natural backlink acquisition from authoritative pieces', 'Multi-channel reach by systematically repurposing core content assets',
        'Clear attribution tying content engagement directly to pipeline and revenue'
    ];

    const whyChooseUs = [
        'Senior content strategists, niche subject-matter writers, and conversion copywriters', '100% original, human-edited, research-backed content with strict editorial QA',
        'SEO-first writing process integrating search intent, semantic keywords, and internal linking', 'Deep experience crafting both high-velocity D2C copy and technical B2B thought leadership',
        'Custom brand voice and style guidelines ensuring every asset sounds authentically yours', 'Full-funnel approach covering awareness blogs, middle-funnel guides, and bottom-funnel case studies',
        'Collaborative editorial calendar with transparent review, revision, and publishing workflows', 'Built-in visual direction for infographics, blog graphics, and social repurposing kits',
        'Performance-tracked content tied to GA4 engagement, rankings, and lead conversions', 'Dedicated managing editor with monthly content performance reviews and topic refreshes'
    ];

    const deliverables = [
        'Content Audit, Persona & Topic Cluster Strategy', 'Brand Voice, Tone & Editorial Style Guide', 'Quarterly Editorial Calendar & Publishing Plan', 'SEO-Optimized Pillar Pages & Long-Form Blogs',
        'Conversion Copy for Website & Landing Pages', 'B2B Case Studies, Whitepapers & Lead Magnets', 'Email Nurture Sequences & Repurposing Kits', 'Monthly Content Traffic, Ranking & ROI Report'
    ];

    const industries = [
        'IT, SaaS & B2B Technology Companies', 'Finance, FinTech & Wealth Management', 'Healthcare, MedTech & Wellness Brands', 'E-Commerce, D2C & Lifestyle Labels',
        'Real Estate Developers & PropTech', 'Education, EdTech & Upskilling Platforms', 'Legal, Consulting & Professional Services', 'Manufacturing & B2B Industrial Units',
        'Hospitality, Travel & Luxury Brands', 'Marketing, HR & Recruitment Firms', 'Automotive & Clean Energy / EV Brands', 'Logistics, Supply Chain & Enterprise Retail'
    ];


    return (
        <>

            <Helmet>
                <title>Best Content Marketing Services in Hyderabad &amp; Global | Lavin Advisors</title>

                <meta
                    name="description"
                    content="Lavin Advisors offers the best content marketing, SEO writing & brand strategy services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />

                <meta
                    name="keywords"
                    content="Content Marketing services, Best Content Marketing services, Content Marketing service in Hyderabad, Content Marketing service in India, Content Marketing service in USA, Content Marketing service in Australia, Content Marketing service in Dubai, Content Marketing service in UAE, Content Marketing service in KSA, Content Marketing service in Canada, Content Marketing service in UK, Content Marketing Agency Hyderabad, SEO Blog Writing and Copywriting, B2B Content Strategy and Lead Generation, Website Content and Whitepaper Creation, Case Studies and Video Script Writing, Brand Storytelling and Editorial Planning, Lavin Advisors"
                />

                <meta name="author" content="Lavin Advisors" />
                <meta name="robots" content="index, follow" />
                <meta name="geo.region" content="IN-TG" />
                <meta name="geo.placename" content="Hyderabad" />

                <link rel="canonical" href="https://lavinadvisors.in/content-marketing" />

                {/* Open Graph / Social Sharing */}
                <meta property="og:title" content="Best Content Marketing Services | Lavin Advisors" />
                <meta
                    property="og:description"
                    content="End-to-end content marketing services, SEO blog writing, B2B whitepapers and case studies, website copywriting, and strategic brand storytelling across Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://lavinadvisors.in/content-marketing" />
                <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Best Content Marketing Services | Lavin Advisors" />
                <meta
                    name="twitter:description"
                    content="Lavin Advisors offers the best content marketing, SEO writing & brand strategy services in Hyderabad, India, USA, UK, UAE, Dubai, KSA, Australia & Canada."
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
                                   Content Marketing services
                                </h1>
                                 
                                <p className="about-description text-light opacity-75 mb-4 col-lg-9 fs-5">
                                    Attract, educate, and convert your ideal audience with high-impact content. We combine SEO-driven editorial strategy, persuasive copywriting, and thought leadership to turn your brand into a trusted industry voice.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    {['Content Strategy', 'SEO Copywriting', 'B2B Case Studies', 'Thought Leadership', 'Email & Funnels'].map((tag, index) => (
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
                            Explore Content Solutions
                        </a>
                    </div>
                </section>

                {/* Banner Section */}
                <section className="banner-section w-100 bg-black py-5 px-3 d-flex justify-content-center align-items-center">
                    <div className="banner-card position-relative w-100 max-w-4xl rounded-5 overflow-hidden shadow-lg border border-secondary group" style={{ maxHeight: '400px' }}>
                        <img
                            src="./img/content-marketing.jpg"
                            alt="Content Marketing Strategy and Editorial Storytelling"
                            className="w-100 h-100 object-fit-cover transition-transform duration-700 ease-out"
                        />
                    </div>
                </section>

                {/* Overview / About Section */}
                <section className="py-5 bg-dark">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-10 text-center">
                                <h2 className="display-6 fw-bold mb-4">Turning Authoritative Content Into a Compounding Growth Engine</h2>
                                <p className="fs-5 text-light opacity-75">
                                    Modern buyers research extensively before making a decision. Our Content Marketing Services in Hyderabad and across India help businesses earn trust early, rank for high-value search queries, and guide prospects smoothly toward conversion.
                                </p>
                                <p className="fs-6 text-secondary mt-3">
                                    From SEO pillar blogs and conversion-focused website copy to B2B whitepapers, executive LinkedIn ghostwriting, and multi-channel repurposing, we craft strategic content assets that build lasting brand equity and measurable pipeline.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section id="services" className="py-5 bg-black">
                    <div className="container py-4">
                        <div className="text-center mb-5">
                            <h2 className="display-5 fw-bold text-white">Our Content Marketing Services</h2>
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
                        <h3 className="h2 fw-bold mb-4 text-warning">Core Content Deliverables We Provide</h3>
                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            {deliverables.map((item, index) => (
                                <div key={index} className="px-4 py-3 border border-secondary rounded-4 text-light fs-6 fw-semibold">
                                    ✍️ {item}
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
                                <h3 className="h2 fw-bold mb-4 text-warning">Why Trust Our Content Strategists?</h3>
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
                                <h3 className="h2 fw-bold mb-3">Content Marketing in Hyderabad</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    SaaS startups, IT enterprises, healthcare providers, and D2C brands across Hyderabad partner with our editorial team for high-ranking SEO content, persuasive web copy, and B2B thought leadership.
                                </p>

                            </div>

                            <div className="col-lg-6">
                                <h3 className="h2 fw-bold mb-3">Pan-India & Global Content Execution</h3>
                                <p className="text-secondary fs-6 mb-4">
                                    Producing scalable editorial engines, multilingual brand campaigns, technical whitepapers, and conversion copy for ambitious companies across India and global markets.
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

export default ContentMarketing;