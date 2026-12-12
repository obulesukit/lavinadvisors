import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer-section bg-dark text-white pt-5 pb-3">
      <Container className="text-center">
        {/* Top Row: Company Info, Accounting, Auditing & HR, Clientele */}
        <Row className="gy-4">
          {/* Company Information & Quick Links */}
          <Col lg={3} md={6}>
            <img
              src="/images/logo.png"
              alt="Lavin Advisors Logo"
              width="160"
              className="mb-3 mx-auto d-block"
            />
            <p className="text-black">
              We provide professional accounting, auditing, financial management,
              HR management, training, and digital marketing services.
            </p>

            {/* Social Media Links */}
            <div className="d-flex justify-content-center gap-3 mb-4">
              <a
                href="https://www.instagram.com/lavinadvisors/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                style={{ width: '40px', height: '40px' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                style={{ width: '40px', height: '40px' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                style={{ width: '40px', height: '40px' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://x.com/lavinadvisors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                style={{ width: '40px', height: '40px' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/lavin-advisors-84732a452/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="d-inline-flex align-items-center justify-content-center rounded-circle social-icon-circle"
                style={{ width: '40px', height: '40px' }}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
 
            <h5 className="footer-title">Quick Links</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/">Home</Nav.Link>
              <Nav.Link href="/about-us">About Us</Nav.Link>
              <Nav.Link href="/careers">Careers</Nav.Link>
              <Nav.Link href="/contact-us">Contact Us</Nav.Link>
            </Nav>
          </Col>

          {/* Accounting & Financial Reports */}
          <Col lg={3} md={6}>
            <h5 className="footer-title">Accounting</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/accounting-outsourcing">Accounting Outsourcing</Nav.Link>
              <Nav.Link href="/accounts-receivable-outsourcing">Accounts Receivable Outsourcing</Nav.Link>
              <Nav.Link href="/accounts-payable-outsourcing">Accounts Payable Outsourcing</Nav.Link>
              <Nav.Link href="/bookkeeping-outsourcing">Bookkeeping Outsourcing</Nav.Link>
              <Nav.Link href="/migrating-accounting-system">Migrating Accounting System</Nav.Link>
            </Nav>

            <h5 className="footer-title mt-4">Financial Reports</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/mis-reports-financial-reports">MIS Reports</Nav.Link>
              <Nav.Link href="/budgeting-and-forecasting-financial-reports">Budgeting and Forecasting</Nav.Link>
              <Nav.Link href="/projections-financial-reports">Projections</Nav.Link>
            </Nav>
          </Col>

          {/* Auditing & HR Management */}
          <Col lg={3} md={6}>
            <h5 className="footer-title">Auditing</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/internal-and-external-auditing">Internal and External Auditing</Nav.Link>
              <Nav.Link href="/bank-reconciliation-auditing">Bank Reconciliation</Nav.Link>
              <Nav.Link href="/intercompany-reconciliation-auditing">Intercompany Reconciliation</Nav.Link>
              <Nav.Link href="/inventory-audit">Inventory & Stock Audit</Nav.Link>
            </Nav>

            <h5 className="footer-title mt-4">HR Management</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/payroll-management">Payroll Management</Nav.Link>
              <Nav.Link href="/manpower-management">Manpower Management</Nav.Link>
            </Nav>
          </Col>

          {/* Clientele */}
          <Col lg={3} md={6}>
            <h5 className="footer-title">Clientele</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/constructions-and-real-estate">Constructions and Real Estate</Nav.Link>
              <Nav.Link href="/healthcare">Healthcare</Nav.Link>
              <Nav.Link href="/manufacturing">Manufacturing</Nav.Link>
              <Nav.Link href="/retail">Retail</Nav.Link>
              <Nav.Link href="/textiles-and-garments-pharmaceuticals">Textiles and Garments Pharmaceuticals</Nav.Link>
              <Nav.Link href="/skincare">Skincare</Nav.Link>
            </Nav>
          </Col>
        </Row>

        <hr className="border-secondary my-4" />

        {/* Middle Row: Software Expertise, Academy, Digital Network */}
        <Row className="gy-4">
          {/* Software Expertise */}
          <Col lg={3} md={6}>
            <h5 className="footer-title">Software Expertise</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/sap-accounting">SAP Accounting</Nav.Link>
              <Nav.Link href="/ginesys-accounting">Ginesys Accounting</Nav.Link>
              <Nav.Link href="/tally-accounting">Tally Accounting</Nav.Link>
              <Nav.Link href="/quickbook-accounting">QuickBooks Accounting</Nav.Link>
              <Nav.Link href="/odoo-accounting">Odoo Accounting</Nav.Link>
              <Nav.Link href="/opticon-accounting">Opticon Accounting</Nav.Link>
              <Nav.Link href="/focus-accounting">Focus Accounting</Nav.Link>
              <Nav.Link href="/fusil-accounting">Fusil Accounting</Nav.Link>
            </Nav>
          </Col>

          {/* Training & Placements */}
          <Col lg={4} md={6}>
            <h5 className="footer-title">Training & Placements</h5>
            <Row>
              <Col sm={6}>
                <Nav className="flex-column align-items-center footer-links">
                  <Nav.Link href="/accounts-training">Accounts Training</Nav.Link>
                  <Nav.Link href="/practical-accounting-training">Practical Accounting Training</Nav.Link>
                  <Nav.Link href="/gst-training">GST Training</Nav.Link>
                  <Nav.Link href="/tally-training">Tally Accounts Training</Nav.Link>
                  <Nav.Link href="/advanced-excel-training">Advanced Excel Training</Nav.Link>
                  <Nav.Link href="/sap-training">SAP Training</Nav.Link>
                </Nav>
              </Col>
              <Col sm={6}>
                <Nav className="flex-column align-items-center footer-links">
                  <Nav.Link href="/genisys-accounts-training">Genisys Accounts Training</Nav.Link>
                  <Nav.Link href="/odoo-accounts-training">Odoo Accounts Training</Nav.Link>
                  <Nav.Link href="/opticon-accounts-training">Opticon Accounts Training</Nav.Link>
                  <Nav.Link href="/quickbooks-accounts-training">QuickBooks Accounts Training</Nav.Link>
                  <Nav.Link href="/focus-accounts-training">Focus Accounts Training</Nav.Link>
                  <Nav.Link href="/fusil-accounts-training">Fusil Accounts Training</Nav.Link>
                </Nav>
              </Col>
            </Row>
          </Col>

          {/* Accounting Career Guidance */}
          <Col lg={2} md={6}>
            <h5 className="footer-title">Career Guidance</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/finance-professional-development">Finance Professional Development</Nav.Link>
              <Nav.Link href="/corporate-accounting-training">Corporate Accounting Training</Nav.Link>
              <Nav.Link href="/job-oriented-accounting-courses">Job Oriented Accounting Courses</Nav.Link>
            </Nav>
          </Col>

          {/* Digital Network */}
          <Col lg={3} md={6}>
            <h5 className="footer-title">Digital Network</h5>
            <Nav className="flex-column align-items-center footer-links">
              <Nav.Link href="/web-design-and-development">Web Design and Development</Nav.Link>
              <Nav.Link href="/social-media-marketing">Social Media Marketing (SMM)</Nav.Link>
              <Nav.Link href="/search-engine-optimization">Search Engine Optimization (SEO)</Nav.Link>
              <Nav.Link href="/social-media-management">Social Media Management (SMM)</Nav.Link>
              <Nav.Link href="/google-and-meta-ads">Google and Meta Ads</Nav.Link>
              <Nav.Link href="/automations">Automations</Nav.Link>
              <Nav.Link href="/content-marketing">Content Marketing</Nav.Link>
              <Nav.Link href="/email-marketing">Email Marketing</Nav.Link>
              <Nav.Link href="/influencer-marketing">Influencer Marketing</Nav.Link>
            </Nav>
          </Col>
        </Row>

        <hr className="border-secondary my-4" />

        {/* Copyright */}
        <Row className="align-items-center text-center">
          <Col md={6}>
            <p className="text-black mb-2 mb-md-0">
              © {new Date().getFullYear()} All Rights Reserved By Lavin Advisors.
            </p>
          </Col>

          <Col md={6}>
            <a href="/privacy-policy" className="footer-bottom-link">
              Privacy Policy
            </a>
            <span className="mx-2">|</span>
            <a href="/terms-and-conditions" className="footer-bottom-link">
              Terms & Conditions
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;