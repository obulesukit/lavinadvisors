import React from "react";
 

const BENEFITS_DATA = [
  {
    id: 1,
    title: "Grow your business",
    description:
      "We believe in challenges and so we have made challenges.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Cost savings ideas",
    description:
      "We believe in challenges and so we have made challenges.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.4 2.8c.8-.8 2-.8 2.8 0L21 7.6c.8.8.8 2 0 2.8L11.4 20" />
        <path d="M6 11l7 7" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Boost performance",
    description:
      "We believe in challenges and so we have made challenges.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="20" x2="12" y2="6" />
        <line x1="17" y1="20" x2="17" y2="12" />
        <line x1="7" y1="20" x2="7" y2="14" />
        <line x1="4" y1="20" x2="20" y2="20" />
      </svg>
    ),
  },
];

const Benefits = () => {
  return (
    <section className="benefits-wrapper">
      <div className="benefits-card">
        {/* Decorative Top-Right Sparkles */}
        <div className="benefits-sparkles" aria-hidden="true">
          <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
            {/* Large Star */}
            <path
              d="M52 28C52 54 38 68 12 68C38 68 52 82 52 108C52 82 66 68 92 68C66 68 52 54 52 28Z"
              fill="rgba(255, 255, 255, 0.08)"
            />
            {/* Medium Star */}
            <path
              d="M112 4C112 18 104 26 90 26C104 26 112 34 112 48C112 34 120 26 134 26C120 26 112 18 112 4Z"
              fill="rgba(255, 255, 255, 0.07)"
            />
            {/* Small Star */}
            <path
              d="M112 88C112 96 107 101 99 101C107 101 112 106 112 114C112 106 117 101 125 101C117 101 112 96 112 88Z"
              fill="rgba(255, 255, 255, 0.06)"
            />
          </svg>
        </div>

        {/* Header */}
        <header className="benefits-header">
          <p className="benefits-subtitle text-center">Benefits</p>
          <h2 className="benefits-heading text-center">
            Delivering more
            <br />
            Than Just Solutions
          </h2>
        </header>

        {/* 3-Column Grid */}
        <div className="benefits-grid">
          {BENEFITS_DATA.map((item) => (
            <div key={item.id} className="benefit-item">
              <div className="benefit-icon-box">
                <div className="benefit-icon">{item.icon}</div>
              </div>

              <h3 className="benefit-title">{item.title}</h3>
              <p className="benefit-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;