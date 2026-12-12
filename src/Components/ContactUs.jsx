import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Helmet } from "react-helmet-async";

const ContactUs = () => {
  const tags = [
    'Accounting & Audit',
    'Accounts Training & Placements',
    'GST & TDS Filing',
    'Digital Marketing',
    'Website & E-commerce'
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Accounts & Audit Works',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch('https://lavinadvisors.in/send-mail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent to our team.',
        });
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: 'Accounts & Audit Works',
          message: '',
        });
      } else {
        setStatus({
          type: 'danger',
          text: result.message || 'Failed to send message. Please call +91 63000 99622.',
        });
      }
    } catch (error) {
      setStatus({
        type: 'danger',
        text: 'Network error. Please try again or email info@lavinadvisors.in directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Lavin Advisors – Accounting, Audit & Digital Services in Hyderabad</title>
        <meta
          name="description"
          content="Get in touch with Lavin Advisors in Hyderabad for expert accounting outsourcing, auditing, taxation, payroll management, training, and digital marketing solutions."
        />
        <meta
          name="keywords"
          content="Contact Lavin Advisors, Accounting Firm Hyderabad Contact, Financial Consulting Inquiry Hyderabad, Audit Services Contact, Tax Advisory Consultation, Gajularamaram Hyderabad, 7730011472"
        />
        <meta name="author" content="Lavin Advisors" />
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="IN-TG" />
        <meta name="geo.placename" content="Hyderabad" />
        <link rel="canonical" href="https://lavinadvisors.in/contact-us" />

        {/* Open Graph / Social Sharing */}
        <meta property="og:title" content="Contact Us | Lavin Advisors – Hyderabad" />
        <meta
          property="og:description"
          content="Connect with Lavin Advisors in Hyderabad for tailored accounting, auditing, training, and digital growth services."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lavinadvisors.in/contact-us" />
        <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us | Lavin Advisors – Hyderabad" />
        <meta
          name="twitter:description"
          content="Reach out to Lavin Advisors in Hyderabad for accounting, auditing, training, and digital marketing consultations."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="about-us-section position-relative w-100 py-5 overflow-hidden">
        <div className="container py-5">
          <div className="row align-items-center">
            {/* Left Text and Tags */}
            <div className="col-lg-8 col-md-10">
              <h1 className="about-title display-3 fw-bold mb-0 text-dark">
                Contact Us
              </h1>
              <h2 className="about-subtitle display-4 fw-bold mb-4 text-orange">
                Let's Connect Today
              </h2>

              <p className="about-description text-secondary mb-4 col-lg-9 fs-5">
                Reach out to <strong>Lavin Advisors</strong> for reliable Accounting &amp; Audit Works,
                Accounts Training &amp; Placements, and Digital Marketing solutions in Hyderabad.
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

      {/* Contact Details & Form Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {/* Left Column: Direct Contact Info */}
            <div className="col-lg-5">
              <div className="p-4 bg-white rounded-4 shadow-sm border h-100">
                <img
                  className="navbar-brand-item"
                  alt="logo"
                  src="images/logo.png"
                  width={240}
                />

                <br />
                <br />

                <div className="d-flex flex-column gap-3">
                  <div>
                    <small className="text-secondary">Our Office Details :</small>
                    <br />
                    <small className="text-uppercase text-secondary fw-bold d-block">Phone</small>
                    <a
                      href="tel:+916300099622"
                      className="text-dark text-decoration-none fs-5 fw-semibold"
                    >
                      +91 63000 99622
                    </a>
                  </div>

                  <div>
                    <small className="text-uppercase text-secondary fw-bold d-block">Email</small>
                    <a
                      href="mailto:info@lavinadvisors.in"
                      className="text-dark text-decoration-none fs-5 fw-semibold"
                    >
                      info@lavinadvisors.in
                    </a>
                  </div>

                  <div>
                    <small className="text-uppercase text-secondary fw-bold d-block">Website</small>
                    <a
                      href="https://www.lavinadvisors.in"
                      target="_blank"
                      rel="noreferrer"
                      className="text-dark text-decoration-none fs-5 fw-semibold"
                    >
                      lavinadvisors.in
                    </a>
                  </div>

                  <div>
                    <small className="text-uppercase text-secondary fw-bold d-block">Office Address</small>
                    <p className="text-dark mb-0 fs-6">
                      Mahadevpur,<br />
                      Gajularamaram, Hyderabad - 500055
                    </p>
                  </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex flex-wrap gap-2">
                  <a
                    href="tel:+916300099622"
                    className="btn rounded-pill px-4 py-2 text-white fw-semibold"
                    style={{ backgroundColor: "#f38605" }}
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/916300099622"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="col-lg-7">
              <div className="p-4 bg-white rounded-4 shadow-sm border h-100">
                <h3 className="fw-bold text-dark mb-2">Send Us a Message</h3>
                <p className="text-secondary mb-4">
                  Fill out the form below and our team will get back to you shortly.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">Service Interested In</label>
                      <select
                        name="service"
                        className="form-select"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        <option value="Accounts & Audit Works">Accounts &amp; Audit Works</option>
                        <option value="Inventory & Stock Auditing">Inventory &amp; Stock Auditing</option>
                        <option value="Accounts Training & Placements">Accounts Training &amp; Placements</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="Website & E-commerce Setup">Website &amp; E-commerce Setup</option>
                        <option value="Project Funding & Business Loans">Project Funding &amp; Business Loans</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold text-dark">Message</label>
                      <textarea
                        name="message"
                        rows="4"
                        className="form-control"
                        placeholder="Tell us about your requirements..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn rounded-pill px-5 py-2 text-white fw-semibold"
                        style={{ backgroundColor: "#f38605" }}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </button>

                      {status.text && (
                        <div className={`alert alert-${status.type} mt-3 mb-0`} role="alert">
                          {status.text}
                        </div>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;