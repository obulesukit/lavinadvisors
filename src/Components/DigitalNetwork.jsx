import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    title: "WEB DESIGN AND DEVELOPMENT",
    description:
      "Custom websites, e-commerce platforms, and scalable web applications built for speed, responsiveness, and conversion.",
    image: "/img/web-design-and-development.jpg",
    link: "/web-design-and-development",
  },
  {
    title: "SOCIAL MEDIA MARKETING (SMM)",
    description:
      "Data-driven campaigns designed to grow your audience, boost engagement, and turn followers into loyal customers.",
    image: "/img/social-media-marketing.jpg",
    link: "/social-media-marketing",
  },
  {
    title: "SEARCH ENGINE OPTIMIZATION (SEO)",
    description:
      "Technical SEO, on-page optimization, and authority building strategies that push your brand to the top of search results.",
    image: "/img/search-engine-optimization.jpg",
    link: "/search-engine-optimization",
  },
  {
    title: "SOCIAL MEDIA MANAGEMENT (SMM)",
    description:
      "End-to-end content calendars, community management, and consistent brand storytelling across all your channels.",
    image: "/img/social-media-management.jpg",
    link: "/social-media-management",
  },
  {
    title: "GOOGLE AND META ADS",
    description:
      "High-converting paid search and social ad campaigns with precision targeting, A/B testing, and transparent ROI tracking.",
    image: "/img/google-and-meta-ads.jpg",
    link: "/google-and-meta-ads",
  },
  {
    title: "AUTOMATIONS",
    description:
      "Smart CRM workflows, lead capture pipelines, and automated customer follow-ups that save hours every week.",
    image: "/img/automations.jpg",
    link: "/automations",
  },
  {
    title: "CONTENT MARKETING",
    description:
      "Compelling blogs, video scripts, case studies, and brand assets crafted to educate your audience and build authority.",
    image: "/img/content-marketing.jpg",
    link: "/content-marketing",
  },
  {
    title: "EMAIL MARKETING",
    description:
      "Automated drip sequences, newsletters, and segmented campaigns that nurture leads and maximize customer lifetime value.",
    image: "/img/email-marketing.jpg",
    link: "/email-marketing",
  },
  {
    title: "INFLUENCER MARKETING",
    description:
      "Strategic partnerships with vetted creators who authentically showcase your products to highly engaged niche audiences.",
    image: "/img/influencer-marketing.jpg",
    link: "/influencer-marketing",
  },
];

const INITIAL_COUNT = 5;
const LOAD_STEP = 4;

const DigitalNetwork = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const loaderRef = useRef(null);

  const visibleServices = SERVICES.slice(0, visibleCount);
  const hasMore = visibleCount < SERVICES.length;

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + LOAD_STEP, SERVICES.length));
        }
      },
      { rootMargin: "150px" }
    );

    const target = loaderRef.current;
    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
    };
  }, [hasMore, visibleCount]);

  return (
    <section className="dn-section">
      <div className="dn-container">
        <header className="dn-header">
          <h2
            className="dn-heading text-center"
            style={{
              fontSize: "36px",
              background: "#f38605",
              color: "#ffffff",
              borderRadius: "50px",
              padding: "10px 32px",
              width: "fit-content",
              margin: "0 auto",
            }}
          >
            Digital Marketing
          </h2>
        </header>

        <div className="dn-list">
          {visibleServices.map((service, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={service.title}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`dn-item ${isActive ? "active" : ""}`}
              >
                <div className="dn-grid">
                  {/* Title, Description & CTA */}
                  <div className="dn-content-col">
                    <h3 className="dn-title">{service.title}</h3>

                    <div className="dn-expand">
                      <div className="dn-expand-inner">
                        <p className="dn-description">{service.description}</p>
                        <a href={service.link} className="dn-btn">
                          <span>See Our Services</span>
                          <span className="dn-btn-icon">
                            <ArrowUpRight size={14} />
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right-Side Expanding Image */}
                  <div className="dn-image-col">
                    <div className="dn-image-wrap">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="dn-image"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll Sentinel & Manual Fallback */}
        {hasMore && (
          <div ref={loaderRef} className="text-center mt-4 pt-2">
            <button
              type="button"
              onClick={() => setVisibleCount(SERVICES.length)}
              className="dn-btn"
            >
              <span>Show More Services ({SERVICES.length - visibleCount} more)</span>
              <span className="dn-btn-icon">
                <ArrowUpRight size={14} />
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DigitalNetwork;