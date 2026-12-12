import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
import ThemeToggle from "./ThemeToggle";

const ACCOUNTING_ROUTES = [
  "/accounting-outsourcing",
  "/accounts-receivable-outsourcing",
  "/accounts-payable-outsourcing",
  "/bookkeeping-outsourcing",
  "/migrating-accounting-system",
  "/mis-reports-financial-reports",
  "/budgeting-and-forecasting-financial-reports",
  "/projections-financial-reports",
  "/internal-and-external-auditing",
  "/bank-reconciliation-auditing",
  "/intercompany-reconciliation-auditing",
  "/inventory-audit",
  "/payroll-management",
  "/manpower-management",
  "/sap-accounting",
  "/ginesys-accounting",
  "/tally-accounting",
  "/quickbook-accounting",
  "/odoo-accounting",
  "/opticon-accounting",
  "/focus-accounting",
  "/fusil-accounting",
  "/constructions-and-real-estate",
  "/healthcare",
  "/manufacturing",
  "/retail",
  "/textiles-and-garments-pharmaceuticals",
  "/skincare",
];

const ACADEMY_ROUTES = [
  "/accounts-training",
  "/practical-accounting-training",
  "/gst-training",
  "/tally-training",
  "/advanced-excel-training",
  "/sap-training",
  "/genisys-accounts-training",
  "/odoo-accounts-training",
  "/opticon-accounts-training",
  "/quickbooks-accounts-training",
  "/focus-accounts-training",
  "/fusil-accounts-training",
  "/finance-professional-development",
  "/corporate-accounting-training",
  "/job-oriented-accounting-courses",
];

const DIGITAL_NETWORK_ROUTES = [
  "/web-design-and-development",
  "/social-media-marketing",
  "/search-engine-optimization",
  "/social-media-management",
  "/google-and-meta-ads",
  "/automations",
  "/content-marketing",
  "/email-marketing",
  "/influencer-marketing",
];

const Header = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path) => currentPath === path;
  const isAccountingActive = ACCOUNTING_ROUTES.includes(currentPath);
  const isAcademyActive = ACADEMY_ROUTES.includes(currentPath);
  const isDigitalActive = DIGITAL_NETWORK_ROUTES.includes(currentPath);

  return (
    <header className="header-absolute top-0 start-0 w-100">
      <Navbar expand="xl" variant="dark">
        <Container>
          {/* Brand / Logo */}
          <Navbar.Brand as={Link} to="/" className="me-0">
            <img
              className="navbar-brand-item"
              alt="logo"
              src={`${process.env.PUBLIC_URL}/images/logo.png`}
              width={240}
            />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbarCollapse" className="ms-sm-3 p-2">
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>

          <Navbar.Collapse id="navbarCollapse">
            <Nav className="mx-auto">
              <Nav.Link as={Link} to="/" className={isActive("/") ? "active-nav-link" : ""}>
                Home
              </Nav.Link>

              <Nav.Link as={Link} to="/about-us" className={isActive("/about-us") ? "active-nav-link" : ""}>
                About us
              </Nav.Link>

              {/* Accounting Dropdown */}
              <NavDropdown
                title={
                  <span className={isAccountingActive ? "active-nav-link" : "text-black"}>
                    Accounting
                  </span>
                }
                id="accountingDropdown"
              >
                <div className="mega-services-menu p-4">
                  <div className="row">
                    {/* Column 1 */}
                    <div className="col-md-6 col-xl-4 g-0">
                      <h6 className="dropdown-header custom-dropdown-header">Accounting</h6>
                      <NavDropdown.Item as={Link} to="/accounting-outsourcing" className={isActive("/accounting-outsourcing") ? "active-nav-link" : ""}>Accounting Outsourcing</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/accounts-receivable-outsourcing" className={isActive("/accounts-receivable-outsourcing") ? "active-nav-link" : ""}>Accounts Receivable Outsourcing</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/accounts-payable-outsourcing" className={isActive("/accounts-payable-outsourcing") ? "active-nav-link" : ""}>Accounts Payable Outsourcing</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/bookkeeping-outsourcing" className={isActive("/bookkeeping-outsourcing") ? "active-nav-link" : ""}>Bookkeeping Outsourcing</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/migrating-accounting-system" className={isActive("/migrating-accounting-system") ? "active-nav-link" : ""}>Migrating Accounting System</NavDropdown.Item>
                      <br />
                      <h6 className="dropdown-header custom-dropdown-header">Financial Reports</h6>
                      <NavDropdown.Item as={Link} to="/mis-reports-financial-reports" className={isActive("/mis-reports-financial-reports") ? "active-nav-link" : ""}>MIS Reports</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/budgeting-and-forecasting-financial-reports" className={isActive("/budgeting-and-forecasting-financial-reports") ? "active-nav-link" : ""}>Budgeting and Forecasting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/projections-financial-reports" className={isActive("/projections-financial-reports") ? "active-nav-link" : ""}>Projections</NavDropdown.Item>
                      <br />
                      <h6 className="dropdown-header custom-dropdown-header">HR Management</h6>
                      <NavDropdown.Item as={Link} to="/payroll-management" className={isActive("/payroll-management") ? "active-nav-link" : ""}>Payroll Management</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/manpower-management" className={isActive("/manpower-management") ? "active-nav-link" : ""}>Manpower Management</NavDropdown.Item>
                    </div>

                    {/* Column 2 */}
                    <div className="col-md-6 col-xl-4">
                      <h6 className="dropdown-header custom-dropdown-header">Auditing</h6>
                      <NavDropdown.Item as={Link} to="/internal-and-external-auditing" className={isActive("/internal-and-external-auditing") ? "active-nav-link" : ""}>Internal and External Auditing</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/bank-reconciliation-auditing" className={isActive("/bank-reconciliation-auditing") ? "active-nav-link" : ""}>Bank Reconciliation</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/intercompany-reconciliation-auditing" className={isActive("/intercompany-reconciliation-auditing") ? "active-nav-link" : ""}>Intercompany Reconciliation</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/inventory-audit" className={isActive("/inventory-audit") ? "active-nav-link" : ""}>Inventory & Stock Audit</NavDropdown.Item>
                      <br />

                      <h6 className="dropdown-header custom-dropdown-header">Clientele</h6>
                      <NavDropdown.Item as={Link} to="/constructions-and-real-estate" className={isActive("/constructions-and-real-estate") ? "active-nav-link" : ""}>Constructions and Real Estate</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/healthcare" className={isActive("/healthcare") ? "active-nav-link" : ""}>Healthcare</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/manufacturing" className={isActive("/manufacturing") ? "active-nav-link" : ""}>Manufacturing</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/retail" className={isActive("/retail") ? "active-nav-link" : ""}>Retail</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/textiles-and-garments-pharmaceuticals" className={isActive("/textiles-and-garments-pharmaceuticals") ? "active-nav-link" : ""}>Textiles and garments pharmaceuticals</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/skincare" className={isActive("/skincare") ? "active-nav-link" : ""}>Skincare</NavDropdown.Item>
                    </div>

                    {/* Column 3 */}
                    <div className="col-md-6 col-xl-4">
                      <h6 className="dropdown-header custom-dropdown-header">Software Expertise</h6>
                      <NavDropdown.Item as={Link} to="/sap-accounting" className={isActive("/sap-accounting") ? "active-nav-link" : ""}>SAP Accounting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/ginesys-accounting" className={isActive("/ginesys-accounting") ? "active-nav-link" : ""}>Ginesys Accounting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/tally-accounting" className={isActive("/tally-accounting") ? "active-nav-link" : ""}>Tally Accounting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/quickbook-accounting" className={isActive("/quickbook-accounting") ? "active-nav-link" : ""}>QuickBooks Accounting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/odoo-accounting" className={isActive("/odoo-accounting") ? "active-nav-link" : ""}>Odoo Accounting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/opticon-accounting" className={isActive("/opticon-accounting") ? "active-nav-link" : ""}>Opticon Accounting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/focus-accounting" className={isActive("/focus-accounting") ? "active-nav-link" : ""}>Focus Accounting</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/fusil-accounting" className={isActive("/fusil-accounting") ? "active-nav-link" : ""}>Fusil Accounting</NavDropdown.Item>
                      <br />
                    </div>
                  </div>
                </div>
              </NavDropdown>

              {/* Academy Dropdown */}
              <NavDropdown
                title={
                  <span className={isAcademyActive ? "active-nav-link" : "text-black"}>
                    Academy
                  </span>
                }
                id="academyDropdown"
              >
                <div className="mega-services-menu p-4">
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="dropdown-header custom-dropdown-header">Training & Placements</h6>
                      <NavDropdown.Item as={Link} to="/accounts-training" className={isActive("/accounts-training") ? "active-nav-link" : ""}>Accounts Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/practical-accounting-training" className={isActive("/practical-accounting-training") ? "active-nav-link" : ""}>Practical Accounting Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/gst-training" className={isActive("/gst-training") ? "active-nav-link" : ""}>GST Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/tally-training" className={isActive("/tally-training") ? "active-nav-link" : ""}>Tally Accounts Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/advanced-excel-training" className={isActive("/advanced-excel-training") ? "active-nav-link" : ""}>Advanced Excel Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/sap-training" className={isActive("/sap-training") ? "active-nav-link" : ""}>SAP Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/genisys-accounts-training" className={isActive("/genisys-accounts-training") ? "active-nav-link" : ""}>Genisys Accounts Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/odoo-accounts-training" className={isActive("/odoo-accounts-training") ? "active-nav-link" : ""}>Odoo Accounts Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/opticon-accounts-training" className={isActive("/opticon-accounts-training") ? "active-nav-link" : ""}>Opticon Accounts Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/quickbooks-accounts-training" className={isActive("/quickbooks-accounts-training") ? "active-nav-link" : ""}>QuickBooks Accounts Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/focus-accounts-training" className={isActive("/focus-accounts-training") ? "active-nav-link" : ""}>Focus Accounts Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/fusil-accounts-training" className={isActive("/fusil-accounts-training") ? "active-nav-link" : ""}>Fusil Accounts Training</NavDropdown.Item>
                    </div>

                    <div className="col-md-6">
                      <h6 className="dropdown-header custom-dropdown-header">Accounting Career Guidance</h6>
                      <NavDropdown.Item as={Link} to="/finance-professional-development" className={isActive("/finance-professional-development") ? "active-nav-link" : ""}>Finance Professional Development</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/corporate-accounting-training" className={isActive("/corporate-accounting-training") ? "active-nav-link" : ""}>Corporate Accounting Training</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/job-oriented-accounting-courses" className={isActive("/job-oriented-accounting-courses") ? "active-nav-link" : ""}>Job Oriented Accounting Courses</NavDropdown.Item>
                    </div>
                  </div>
                </div>
              </NavDropdown>

              {/* Digital Network Dropdown */}
              <NavDropdown
                title={
                  <span className={isDigitalActive ? "active-nav-link" : "text-black"}>
                    It Solutions
                  </span>
                }
                id="digitalNetworkDropdown"
              >
                <NavDropdown.Item as={Link} to="/web-design-and-development" className={isActive("/web-design-and-development") ? "active-nav-link" : ""}>Web Design and Development</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/social-media-marketing" className={isActive("/social-media-marketing") ? "active-nav-link" : ""}>Social Media Marketing (SMM)</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/search-engine-optimization" className={isActive("/search-engine-optimization") ? "active-nav-link" : ""}>Search Engine Optimization (SEO)</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/social-media-management" className={isActive("/social-media-management") ? "active-nav-link" : ""}>Social Media Management (SMM)</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/google-and-meta-ads" className={isActive("/google-and-meta-ads") ? "active-nav-link" : ""}>Google and Meta ads</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/automations" className={isActive("/automations") ? "active-nav-link" : ""}>Automations</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/content-marketing" className={isActive("/content-marketing") ? "active-nav-link" : ""}>Content Marketing</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/email-marketing" className={isActive("/email-marketing") ? "active-nav-link" : ""}>Email Marketing</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/influencer-marketing" className={isActive("/influencer-marketing") ? "active-nav-link" : ""}>Influencer Marketing</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link as={Link} to="/careers" className={isActive("/careers") ? "active-nav-link" : ""}>
                Careers
              </Nav.Link>

              <Nav.Link as={Link} to="/contact-us" className={isActive("/contact-us") ? "active-nav-link" : ""}>
                Contact Us
              </Nav.Link>
            </Nav>

            {/* Right Side: Theme Toggle + Circular Social Media Icons */}
            <Nav className="align-items-xl-center gap-2 ms-xl-2 pb-3 pb-xl-0">
              <Nav.Item>
                <ThemeToggle />
              </Nav.Item>
              <Nav.Item className="d-flex align-items-center gap-2 mt-2 mt-xl-0">
                <a
                  href="https://www.instagram.com/lavinadvisors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@LavinAdvisors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/lavinadvisors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/lavinadvisors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/lavin-advisors-84732a452/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </Nav.Item>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;