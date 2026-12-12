import React, { lazy, Suspense } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Helmet } from "react-helmet-async";
import HomeVideo from "./HomeVideo";
import AboutSection from "./AboutSection";
 
import Academy from "./Academy";
import Benefits from "./Benefits";
import ClientLogos from "./ClientLogos";

const AccountingServices = lazy(() => import("./AccountingServices"));
const DigitalNetwork = lazy(() => import("./DigitalNetwork"));

const HeroSlider = () => {
  return (
    <>
      <Helmet>
           <title data-rh="true">Lavin Advisors | Accounting, Auditing, Training &amp; Digital Marketing</title>
          <meta
            data-rh="true"
            name="description"
            content="Lavin Advisors offers accounting outsourcing, bookkeeping, internal and external auditing, financial reporting, stock audits, HR and payroll services, accounting training, and digital marketing services in Hyderabad, India, and internationally."
          />
          <meta
            data-rh="true"
            name="keywords"
            content="Lavin Advisors, Accounting Outsourcing Hyderabad, Bookkeeping Services, Internal and External Auditing, Financial Reports, Payroll Management, SAP Accounting, Ginesys Accounting, Tally Accounting, QuickBooks Accounting, Practical Accounting Training Hyderabad, GST Training, Tally Training, SAP Training, Web Design and Development Hyderabad, SEO, Social Media Marketing, Google and Meta Ads"
          />

        <meta name="author" content="Lavin Advisors" />
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="IN-TG" />
        <meta name="geo.placename" content="Hyderabad" />

        <link rel="canonical" href="https://lavinadvisors.in/" />

        <meta
          property="og:title"
          content="Lavin Advisors | Accounting & Financial Advisory Services"
        />
        <meta
          property="og:description"
          content="Professional accounting outsourcing, bookkeeping, payroll, and ERP financial management solutions in Hyderabad, India, and worldwide."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lavinadvisors.in/" />
        <meta property="og:image" content="https://lavinadvisors.in/images/logo.png" />

        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <HomeVideo />

      <AboutSection />

      <Suspense fallback={<div className="text-center py-5 text-white">Loading services...</div>}>
        <AccountingServices />
      </Suspense>

      <Suspense fallback={<div className="text-center py-5 text-white">Loading digital marketing services...</div>}>
        <DigitalNetwork />
      </Suspense>

      <Academy />

      <Benefits />

      <ClientLogos />
    </>
  );
};

export default HeroSlider;