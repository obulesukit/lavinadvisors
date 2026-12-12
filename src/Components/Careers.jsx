import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";

const Careers = () => {
  const tags = [
    'Accounting & Audit',
    'SAP & Tally Finance',
    'GST & Taxation',
    'HR & Payroll',
    'Digital Marketing',
    'Web Development'
  ];

  const emailAddress = "info@lavinadvisors.in";
  const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(
    "Job Application - Lavin Advisors"
  )}&body=${encodeURIComponent(
    "Hello Lavin Advisors Team,\n\nI am interested in applying for a role at Lavin Advisors. Please find my resume attached.\n\nName:\nRole Applied For:\nExperience:\nLocation:\n\nThank you."
  )}`;

  return (
    <>
      <Helmet>
        <title>Careers at Lavin Advisors | Accounting, Audit & Digital Jobs in Hyderabad</title>

        <meta
          name="description"
          content="Explore exciting career opportunities at Lavin Advisors in Hyderabad. We are hiring talented professionals in accounting, auditing, taxation, SAP/Tally finance, HR/payroll, web development, and digital marketing."
        />

        <meta
          name="keywords"
          content="Careers at Lavin Advisors, Accounting Jobs in Hyderabad, Audit Jobs Hyderabad, Finance Careers Hyderabad, SAP FICO Jobs, Tally Accountant Jobs, Digital Marketing Jobs Hyderabad, Hiring in Hyderabad, Lavin Advisors Careers"
        />

        <meta name="author" content="Lavin Advisors" />
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="IN-TG" />
        <meta name="geo.placename" content="Hyderabad" />

        <link rel="canonical" href="https://lavinadvisors.in/careers" />

        {/* Open Graph / Social Sharing */}
        <meta property="og:title" content="Careers at Lavin Advisors | Join Our Team in Hyderabad" />
        <meta
          property="og:description"
          content="Build your career with Lavin Advisors in Hyderabad. Discover current job openings across accounting, auditing, financial advisory, and digital services."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lavinadvisors.in/careers" />
        <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Careers at Lavin Advisors | Jobs in Hyderabad" />
        <meta
          name="twitter:description"
          content="Join Lavin Advisors in Hyderabad. Explore open roles in accounting, auditing, taxation, ERP finance, and digital marketing."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="about-us-section position-relative w-100 py-5 overflow-hidden">
        <div className="container py-5">
          <div className="row align-items-center">
            {/* Left Text and Tags */}
            <div className="col-lg-8 col-md-10">
              <h1 className="about-title display-3 fw-bold mb-0 text-dark">
                Careers
              </h1>
              <h2 className="about-subtitle display-4 fw-bold mb-4 text-orange">
                Submit Your Resume Today
              </h2>

              <p className="about-description text-secondary mb-4 col-lg-9 fs-5">
                Build your career with <strong>Lavin Advisors</strong> in Hyderabad. We are always looking for
                skilled and motivated professionals in accounting, auditing, taxation, ERP finance, and digital marketing.
              </p>

              {/* Tag Pills */}
              <div className="d-flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="badge-pill px-4 py-2 rounded-pill text-dark border border-secondary bg-transparent"
                  >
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
                <div className="position-absolute center-number display-5 fw-bold text-dark">
                  12
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Email-Only Application Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="p-4 p-md-5 bg-white rounded-4 shadow-sm border text-center">
                <span
                  className="d-inline-block px-3 py-1 rounded-pill text-white fw-semibold mb-3"
                  style={{ backgroundColor: "#f38605", fontSize: "13px" }}
                >
                   To Careers at Lavin Advisors
                </span>

                <h3 className="fw-bold text-dark mb-3">
                  Send Us Your Updated Resume
                </h3>

                <p className="text-secondary fs-6 mb-4">
                  Interested in joining our team? <br /> Email your resume along with the role you are applying for.
                </p>

                <div className="p-3 bg-light rounded-3 border d-inline-block mb-4">
                   
                  <a
                    href={mailtoLink}
                    className="text-dark text-decoration-none  "
                  >
                    {emailAddress}
                  </a>
                </div>

                <div>
                  <a
                    href={mailtoLink}
                    className="btn rounded-pill px-5 py-2 text-white fw-semibold"
                    style={{ backgroundColor: "#f38605" }}
                  >
                     Apply Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Careers;