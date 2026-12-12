import React from "react";


const AboutSection = () => {
  return (
    <section className="about-section" id="about">
      {/* Subtle Background Geometric Shapes */}
      <div className="about-bg-shape shape-1" aria-hidden="true" />
      <div className="about-bg-shape shape-2" aria-hidden="true" />

      <div className="about-container">
        {/* Left Column */}
        <div className="about-left">
          <div className="about-label">
            {/* <span className="about-label-top">About </span> */}
            <a
              href="/about-us"
              className="about-cta-btn"
              style={{
                width: "fit-content",
                borderRadius: "50px",
                padding: "12px 28px",
              }}
            >
              About Us
            </a>
            <span className="about-label-brand">
              <span className="about-highlight">Lavin</span> Advisors
            </span>
          </div>

          {/* 17+ Years Experience Circle Badge */}
          <div className="about-badge-circle">
            <span className="about-badge-number">17+</span>
            <span className="about-badge-text">
              Years of Founder's Experience
            </span>
          </div>
        </div>

        {/* Right Column */}
        <div className="about-right">


          <div className="about-bottom-row">


            <p style={{ textAlign: 'justify' }}> <b>
             With over <span className="about-highlight"> 17 years of professional experience,</span> our Founder brings extensive expertise in Finance, Accounting, Auditing, Taxation, and Inventory Management, with strong industry exposure across Construction, Real Estate, Interiors, Manufacturing, Retail, and other business sectors.
              <br /> <br />
             Our key areas of expertise include  <span className="about-highlight"> Physical Stock Verification, Comprehensive Inventory Audits, Inventory Control Assessment, Stock Reconciliation, and Inventory Valuation </span> across various industries. We help businesses ensure inventory accuracy, identify stock discrepancies, strengthen internal controls, and improve overall inventory management efficiency.
                <br /> <br />
             Under the leadership of our Founder, Lavin Advisors provides comprehensive solutions in <span className="about-highlight"> Accounting Outsourcing, Financial Management, Accounts & Stock Audit Services, GST, TDS, PF, ESIC & Professional Tax  (PT)  Compliance, Business Consulting, IT Solutions, and Digital Marketing. </span>
              <br /> <br />
             We are committed to helping businesses maintain accurate financial and inventory records, strengthen internal controls, ensure statutory compliance, improve operational efficiency, and achieve sustainable business growth through reliable and professional services.
            </b>
            </p>





          </div>


        </div>
      </div>
    </section>
  );
};

export default AboutSection;