import React, { useState } from "react";
 

const ICONS = {
  layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="currentColor" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <line x1="15" y1="3" x2="15" y2="21" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="3" y1="15" x2="21" y2="15" />
    </svg>
  ),
};

const ALL_SERVICES = [
  // Accounting
  {
    id: 1,
    category: "Accounting",
    title: "ACCOUNTING OUTSOURCING",
    description:
      "End-to-end ledger management and statutory accounting handled by dedicated finance professionals.",
    icon: ICONS.layers,
  },
  {
    id: 2,
    category: "Accounting",
    title: "ACCOUNTS RECEIVABLE OUTSOURCING",
    description:
      "Streamlined invoicing, payment tracking, and collections to accelerate your cash inflows.",
    icon: ICONS.layers,
  },
  {
    id: 3,
    category: "Accounting",
    title: "ACCOUNTS PAYABLE OUTSOURCING",
    description:
      "Accurate vendor bill processing, approvals, and timely disbursements with zero late fees.",
    icon: ICONS.layers,
  },
  {
    id: 4,
    category: "Accounting",
    title: "BOOKKEEPING OUTSOURCING",
    description:
      "Clean, reliable day-to-day transaction recording and trial balances tailored to your business.",
    icon: ICONS.layers,
  },
  {
    id: 5,
    category: "Accounting",
    title: "MIGRATING ACCOUNTING SYSTEM",
    description:
      "Seamless migration to modern cloud and ERP platforms with complete historical data integrity.",
    icon: ICONS.layers,
  },

  // Auditing
  {
    id: 6,
    category: "Auditing",
    title: "INTERNAL AND EXTERNAL AUDITING",
    description:
      "Comprehensive compliance reviews, risk assessments, and audit-ready financial documentation.",
    icon: ICONS.shield,
  },
  {
    id: 7,
    category: "Auditing",
    title: "BANK RECONCILIATION",
    description:
      "Periodic matching of bank statements against internal books to catch discrepancies early.",
    icon: ICONS.shield,
  },
  {
    id: 8,
    category: "Auditing",
    title: "INTERCOMPANY RECONCILIATION",
    description:
      "Eliminate mismatches across subsidiaries and group entities for accurate consolidated reporting.",
    icon: ICONS.shield,
  },
  {
    id: 9,
    category: "Auditing",
    title: "INVENTORY AUDIT",
    description:
      "Physical stock verification, warehouse audits, and shrinkage prevention with site-level accuracy.",
    icon: ICONS.shield,
  },

  // Software Expertise
  {
    id: 10,
    category: "Software Expertise",
    title: "SAP ACCOUNTING",
    description:
      "Enterprise-grade SAP FICO accounting, configuration, and automated financial reporting.",
    icon: ICONS.bolt,
  },
  {
    id: 11,
    category: "Software Expertise",
    title: "GINESYS ACCOUNTING",
    description:
      "Specialized retail ERP tracking, POS integration, and multi-store financial reconciliation.",
    icon: ICONS.bolt,
  },
  {
    id: 12,
    category: "Software Expertise",
    title: "TALLY ACCOUNTING",
    description:
      "Complete TallyPrime bookkeeping, GST compliance, inventory control, and TDS management.",
    icon: ICONS.bolt,
  },
  {
    id: 13,
    category: "Software Expertise",
    title: "QUICKBOOKS ACCOUNTING",
    description:
      "Cloud-based QuickBooks setup, bank feeds, invoicing, and real-time financial dashboards.",
    icon: ICONS.bolt,
  },

  // Financial Reports
  {
    id: 14,
    category: "Financial Reports",
    title: "MIS REPORTS",
    description:
      "Actionable management reports with KPI tracking, profitability analysis, and cash flow views.",
    icon: ICONS.chart,
  },
  {
    id: 15,
    category: "Financial Reports",
    title: "BUDGETING AND FORECASTING",
    description:
      "Structured annual budgets and rolling financial forecasts to keep spending on target.",
    icon: ICONS.chart,
  },
  {
    id: 16,
    category: "Financial Reports",
    title: "PROJECTIONS",
    description:
      "Investor-ready financial models and multi-year revenue projections for strategic planning.",
    icon: ICONS.chart,
  },

  // HR Management
  {
    id: 17,
    category: "HR Management",
    title: "PAYROLL MANAGEMENT",
    description:
      "Timely salary disbursements, automated TDS deductions, and 100% PF/ESI statutory compliance.",
    icon: ICONS.users,
  },
  {
    id: 18,
    category: "HR Management",
    title: "MANPOWER MANAGEMENT",
    description:
      "Deploy trained accounting personnel and finance leads to scale your back-office smoothly.",
    icon: ICONS.users,
  },

  // Clientele
  {
    id: 19,
    category: "Clientele",
    title: "CONSTRUCTIONS AND REAL ESTATE",
    description:
      "Project-wise cost tracking, contractor billing, RERA compliance, and WIP accounting.",
    icon: ICONS.building,
  },
  {
    id: 20,
    category: "Clientele",
    title: "HEALTHCARE",
    description:
      "Specialized financial management for hospitals, clinics, and diagnostic centers.",
    icon: ICONS.building,
  },
];

const CATEGORIES = [
  "All",
  "Accounting",
  "Auditing",
  "Software Expertise",
  "Financial Reports",
  "HR Management",
  "Clientele",
];

const AccountingServices = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices =
    activeCategory === "All"
      ? ALL_SERVICES
      : ALL_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section className="acc-section">
      <div className="acc-container">
        {/* Top Centered Header */}
        <header className="acc-header">
           
          <h3 className="acc-heading" 
           style={{ fontSize:'36px',
      background: "#f38605",
    borderRadius: "50px",
    padding: "10px 32px",
    width: "fit-content",
    margin: "0 auto",
    }}
          >
            ACCOUNTING SERVICES
          </h3>
          <p className="acc-subtitle">
            Powerful financial solutions to help you manage your business smarter.
          </p>

          {/* Category Filter Tabs */}
          <div className="acc-tabs">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`acc-tab ${
                  activeCategory === category ? "active" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </header>

        {/* 3-Column Dark Feature Cards */}
        <div className="acc-grid">
          {filteredServices.map((service) => (
            <div key={service.id} className="acc-card">
              <div className="acc-card-top">
                <div className="acc-icon">{service.icon}</div>
                <span className="acc-category-pill">{service.category}</span>
              </div>

              <h3 className="acc-card-title">{service.title}</h3>
              <p className="acc-card-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccountingServices;