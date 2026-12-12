import React, { useState, useEffect, useRef } from "react";

const ACADEMY_COURSES = [
  // Training & Placements
  {
    id: 1,
    category: "Training & Placements",
    title: "Accounts Training",
    description:
      "Master foundational and advanced accounting principles with hands-on ledger and financial statement practice.",
    tags: ["FUNDAMENTALS", "LEDGER", "PLACEMENT"],
    accent: "#a855f7",
    icon: "📊",
  },
  {
    id: 2,
    category: "Training & Placements",
    title: "Practical Accounting Training",
    description:
      "Work on real-world company vouchers, reconciliations, and live day-to-day business accounting workflows.",
    tags: ["LIVE PROJECTS", "VOUCHERS", "HANDS-ON"],
    accent: "#3b82f6",
    icon: "🧾",
  },
  {
    id: 3,
    category: "Training & Placements",
    title: "GST Training",
    description:
      "Complete practical training on GST registration, e-invoicing, ITC reconciliation, and GSTR-1/3B/9 filing.",
    tags: ["GSTR FILING", "ITC", "COMPLIANCE"],
    accent: "#ec4899",
    icon: "📑",
  },
  {
    id: 4,
    category: "Training & Placements",
    title: "Tally Accounts Training",
    description:
      "Become job-ready in TallyPrime with inventory management, payroll, TDS, and automated GST reporting.",
    tags: ["TALLYPRIME", "INVENTORY", "TDS"],
    accent: "#10b981",
    icon: "💻",
  },
  {
    id: 5,
    category: "Training & Placements",
    title: "Advanced Excel Training",
    description:
      "Build dynamic financial models using PivotTables, XLOOKUP, Power Query, macros, and MIS dashboards.",
    tags: ["PIVOT TABLES", "MIS", "FORMULAS"],
    accent: "#22c55e",
    icon: "📈",
  },
  {
    id: 6,
    category: "Training & Placements",
    title: "SAP Training",
    description:
      "End-to-end SAP FICO training covering general ledger, accounts payable/receivable, and asset accounting.",
    tags: ["SAP FICO", "ERP", "ENTERPRISE"],
    accent: "#0ea5e9",
    icon: "🌐",
  },
  {
    id: 7,
    category: "Training & Placements",
    title: "Genisys Accounts Training",
    description:
      "Specialized retail ERP accounting training for store reconciliation, POS integration, and inventory audits.",
    tags: ["RETAIL ERP", "POS", "RECONCILIATION"],
    accent: "#f59e0b",
    icon: "🏪",
  },
  {
    id: 8,
    category: "Training & Placements",
    title: "Odoo Accounts Training",
    description:
      "Learn cloud-based Odoo accounting, automated invoicing, bank feeds, and multi-company financial reporting.",
    tags: ["ODOO ERP", "CLOUD", "INVOICING"],
    accent: "#8b5cf6",
    icon: "⚙️",
  },
  {
    id: 9,
    category: "Training & Placements",
    title: "Opticon Accounts Training",
    description:
      "Focused billing, stock control, and accounting workflows tailored for optical and retail business operations.",
    tags: ["BILLING", "STOCK CONTROL", "RETAIL"],
    accent: "#06b6d4",
    icon: "👓",
  },
  {
    id: 10,
    category: "Training & Placements",
    title: "QuickBooks Accounts Training",
    description:
      "Manage international and SME bookkeeping, cloud payroll, bank feeds, and tax-ready reports in QuickBooks.",
    tags: ["QUICKBOOKS", "GLOBAL", "BOOKKEEPING"],
    accent: "#14b8a6",
    icon: "📘",
  },
  {
    id: 11,
    category: "Training & Placements",
    title: "Focus Accounts Training",
    description:
      "Hands-on Focus ERP accounting covering multi-branch financial control, billing, and statutory reports.",
    tags: ["FOCUS ERP", "MULTI-BRANCH", "FINANCE"],
    accent: "#f97316",
    icon: "🎯",
  },
  {
    id: 12,
    category: "Training & Placements",
    title: "Fusil Accounts Training",
    description:
      "Practical training on Fusil accounting software for streamlined invoicing, ledger tracking, and tax reports.",
    tags: ["FUSIL", "LEDGER", "REPORTING"],
    accent: "#ef4444",
    icon: "🧮",
  },

  // Accounting Career Guidance
  {
    id: 13,
    category: "Accounting Career Guidance",
    title: "Finance Professional Development",
    description:
      "Accelerate your finance career with interview prep, resume building, and executive communication skills.",
    tags: ["CAREER GROWTH", "MENTORSHIP", "SOFT SKILLS"],
    accent: "#6366f1",
    icon: "🚀",
  },
  {
    id: 14,
    category: "Accounting Career Guidance",
    title: "Corporate Accounting Training",
    description:
      "Customized upskilling programs for corporate finance teams on compliance, ERP workflows, and reporting.",
    tags: ["CORPORATE", "UPSKILLING", "COMPLIANCE"],
    accent: "#eab308",
    icon: "🏢",
  },
  {
    id: 15,
    category: "Accounting Career Guidance",
    title: "Job Oriented Accounting Courses",
    description:
      "Structured career tracks combining practical software mastery with dedicated placement assistance.",
    tags: ["JOB READY", "PLACEMENT", "CERTIFIED"],
    accent: "#34d399",
    icon: "🎓",
  },
];

const CATEGORIES = [
  "All",
  "Training & Placements",
  "Accounting Career Guidance",
];

const Academy = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const sectionRef = useRef(null);

  const filteredCourses =
    selectedCategory === "All"
      ? ACADEMY_COURSES
      : ACADEMY_COURSES.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const elements = root.querySelectorAll(".academy-animate");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedCategory]);

  return (
    <section className="academy-section" ref={sectionRef}>
      <div className="academy-container">
        {/* Header */}
        <header className="academy-header academy-animate">
          <h2
            className="acc-heading"
            style={{
              fontSize: "36px",
              background: "#f38605",
              borderRadius: "50px",
              padding: "10px 32px",
              width: "fit-content",
              margin: "0 auto",
            }}
          >
            Academy
          </h2>

          {/* Category Filter Tabs */}
          <div className="academy-tabs">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`academy-tab ${
                  selectedCategory === category ? "active" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </header>

        {/* 3-Column Feature Card Grid */}
        <div className="academy-grid">
          {filteredCourses.map((course, index) => (
            <div
              key={course.id}
              className="academy-card academy-animate"
              style={{
                "--card-accent": course.accent,
                transitionDelay: `${(index % 3) * 110}ms`,
              }}
            >
              <h3 className="academy-card-title">{course.title}</h3>

              <div className="academy-icon-circle">
                <div
                  className="academy-icon-glow"
                  style={{
                    background: `radial-gradient(circle, ${course.accent}55 0%, transparent 70%)`,
                  }}
                />
                <span className="academy-icon">{course.icon}</span>
              </div>

              <p className="academy-card-desc">{course.description}</p>

              <div className="academy-tags">
                {course.tags.map((tag) => (
                  <span key={tag} className="academy-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Academy;