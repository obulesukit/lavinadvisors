import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import AboutSection from './AboutSection';
import Benefits from './Benefits';
import { Helmet } from "react-helmet-async";
import ClientLogos from './ClientLogos';

const AboutUs = () => {
  const tags = [
    'Branding',
    'Development',
    'Marketing',
    'UI-UX Design',
    'Content'
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Lavin Advisors Hyderabad – Accounting, Academy & It Solutions</title>

        <meta
          name="description"
          content="Learn about Lavin Advisors in Hyderabad—your trusted partner for accounting outsourcing, auditing, financial reporting, HR & payroll management, practical ERP & GST training, and digital marketing solutions."
        />

        <meta
          name="keywords"
          content="About Lavin Advisors, Lavin Advisors Hyderabad, Accounting Outsourcing Hyderabad, Auditing Services, Financial Reporting, Payroll Management, SAP Accounting, Ginesys Accounting, Tally Accounting, QuickBooks Accounting, Practical Accounting Training Hyderabad, Digital Marketing Hyderabad"
        />

        <meta name="author" content="Lavin Advisors" />
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="IN-TG" />
        <meta name="geo.placename" content="Hyderabad" />

        <link rel="canonical" href="https://lavinadvisors.in/about-us" />

        {/* Open Graph / Social Sharing */}
        <meta property="og:title" content="About Us | Lavin Advisors Hyderabad" />
        <meta
          property="og:description"
          content="End-to-end accounting outsourcing, auditing, financial reporting, payroll, ERP training, and digital marketing solutions in Hyderabad."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lavinadvisors.in/about-us" />
        <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us | Lavin Advisors Hyderabad" />
        <meta
          name="twitter:description"
          content="Accounting outsourcing, auditing, practical ERP & GST training, and digital marketing solutions in Hyderabad."
        />
      </Helmet>

      <section className="about-us-section position-relative w-100 vh-100 d-flex flex-column justify-content-between text-white overflow-hidden p-5">
        
        {/* Main Content Area */}
        <div className="container my-auto">
          <div className="row align-items-center">
            
            {/* Left Text and Tags */}
            <div className="col-lg-8 col-md-10">
              <h1 className="about-title display-3 fw-bold mb-0">
                About us
              </h1>
              <h1 className="about-subtitle display-3 fw-bold mb-4 text-orange">
                Lavin Advisors – Accounting, Auditing & IT Solutions
              </h1>
              
              <p className="about-description text-secondary mb-4 col-lg-7 fs-5">
                Lavin Advisors is a professional service firm providing comprehensive Accounting, Auditing, IT Solutions and Digital Marketing to businesses across various industries.
              </p>

              {/* Tag Pills */}
              <div className="d-flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span key={index} className="badge-pill px-4 py-2 rounded-pill text-black border border-secondary bg-transparent">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Rotating Badge */}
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

      </section>

      <AboutSection />

      {/* Our Mission and Our Vision Two-Column Section */}
      <section className="mission-vision-section py-5 bg-light">
        <div className="container py-4">
          <div className="row g-4 align-items-stretch">
            
            {/* Column 1: Our Mission */}
            <div className="col-md-6">
              <div className="h-100 p-4 p-lg-5 bg-white rounded-4 shadow-sm border">
                <span className="text-uppercase fw-semibold text-orange small tracking-wide">
                  Purpose & Commitment
                </span>
                <h2 className="fw-bold mt-2 mb-3 text-dark">Our Mission</h2>
                <p className="text-secondary fs-6 mb-0 lh-lg">
                  To empower businesses and aspiring professionals with reliable accounting outsourcing, precise auditing, innovative IT solutions, and practical ERP &amp; GST training—delivering measurable operational efficiency, financial transparency, and sustainable growth.
                </p>
              </div>
            </div>

            {/* Column 2: Our Vision */}
            <div className="col-md-6">
              <div className="h-100 p-4 p-lg-5 bg-white rounded-4 shadow-sm border">
                <span className="text-uppercase fw-semibold text-orange small tracking-wide">
                  Future & Aspiration
                </span>
                <h2 className="fw-bold mt-2 mb-3 text-dark">Our Vision</h2>
                <p className="text-secondary fs-6 mb-0 lh-lg">
                  To be the most trusted multidisciplinary advisory, technology, and skill-development partner in India—setting the benchmark for excellence in financial consulting, digital transformation, and industry-ready corporate education.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <ClientLogos />

      <Benefits />
    </>
  );
};

export default AboutUs;