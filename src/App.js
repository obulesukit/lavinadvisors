import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HeroSlider from './Components/HeroSlider';
import Header from './Components/Header';
import AboutUs from './Components/AboutUs';
import AccountingOutsourcing from './Components/AccountingOutsourcing';
import AccountsReceivableOutsourcing from './Components/AccountsReceivableOutsourcing';
import AccountsPayableOutsourcing from './Components/AccountsPayableOutsourcing';
import BookkeepingOutsourcing from './Components/BookkeepingOutsourcing';
import AccountingSystemMigration from './Components/AccountingSystemMigration';
import MISAndFinancialReporting from './Components/MISAndFinancialReporting';
import BudgetingAndForecasting from './Components/BudgetingAndForecasting';
import FinancialProjections from './Components/FinancialProjections';
import InternalAndExternalAuditing from './Components/InternalAndExternalAuditing';
import BankReconciliationAuditing from './Components/BankReconciliationAuditing';
import IntercompanyReconciliationAuditing from './Components/IntercompanyReconciliationAuditing';
import InventoryAudit from './Components/InventoryAudit';
import PayrollAndHRManagement from './Components/PayrollAndHRManagement';
import ManpowerManagement from './Components/ManpowerManagement';
import SAPAccountingExpertise from './Components/SAPAccountingExpertise';
import GinesysAccountingExpertise from './Components/GinesysAccountingExpertise';
import TallyAccountingExpertise from './Components/TallyAccountingExpertise';
import QuickBooksAccountingExpertise from './Components/QuickBooksAccountingExpertise';
import OdooAccountingExpertise from './Components/OdooAccountingExpertise';
import OpticonAccountingExpertise from './Components/OpticonAccountingExpertise';
import FocusAccountingExpertise from './Components/FocusAccountingExpertise';
import FusilAccountingExpertise from './Components/FusilAccountingExpertise';
import ConstructionRealEstateAccounting from './Components/ConstructionRealEstateAccounting';
import HealthcareFinancialManagement from './Components/HealthcareFinancialManagement';
import ManufacturingClientele from './Components/ManufacturingClientele';
import RetailClientele from './Components/RetailClientele';
import TextilesAndGarmentsClientele from './Components/TextilesAndGarmentsClientele';
import SkincareClientele from './Components/SkincareClientele';
import ContactUs from './Components/ContactUs';
import Careers from './Components/Careers';
import Footer from './Components/Footer';
import WebDesignAndDevelopment from './Components/WebDesignAndDevelopment';
import SocialMediaMarketing from './Components/SocialMediaMarketing';
import SearchEngineOptimization from './Components/SearchEngineOptimization';
import SocialMediaManagement from './Components/SocialMediaManagement';
import GoogleAndMetaAds from './Components/GoogleAndMetaAds';
import BusinessAutomations from './Components/BusinessAutomations';
import ContentMarketing from './Components/ContentMarketing';
import EmailMarketing from './Components/EmailMarketing';
import InfluencerMarketing from './Components/InfluencerMarketing';
import AccountsTraining from './Components/AccountsTraining';
import PracticalAccountingTraining from './Components/PracticalAccountingTraining';
import GstTraining from './Components/GstTraining';
import TallyTraining from './Components/TallyTraining';
import AdvancedExcelTraining from './Components/AdvancedExcelTraining';
import SapTraining from './Components/SapTraining';
import GenisysAccountsTraining from './Components/GenisysAccountsTraining';
import OdooAccountsTraining from './Components/OdooAccountsTraining';
import OpticonAccountsTraining from './Components/OpticonAccountsTraining';
import QuickBooksAccountsTraining from './Components/QuickBooksAccountsTraining';
import FocusAccountsTraining from './Components/FocusAccountsTraining';
import FusilAccountsTraining from './Components/FusilAccountsTraining';
import FinanceProfessionalDevelopment from './Components/FinanceProfessionalDevelopment';
import CorporateAccountingTraining from './Components/CorporateAccountingTraining';
import JobOrientedAccountingCourses from './Components/JobOrientedAccountingCourses';

const App = () => {
  return (
    <div className="app-container position-relative">
      <BrowserRouter basename={process.env.PUBLIC_URL}>
        <Header />

        <Routes>
          <Route path="/" element={<HeroSlider />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/accounting-outsourcing" element={<AccountingOutsourcing />} />
          <Route path="/accounts-receivable-outsourcing" element={<AccountsReceivableOutsourcing />} />
          <Route path="/accounts-payable-outsourcing" element={<AccountsPayableOutsourcing />} />
          <Route path="/bookkeeping-outsourcing" element={<BookkeepingOutsourcing />} />
          <Route path="/migrating-accounting-system" element={<AccountingSystemMigration />} />
          <Route path="/mis-reports-financial-reports" element={<MISAndFinancialReporting />} />
          <Route path="/budgeting-and-forecasting-financial-reports" element={<BudgetingAndForecasting />} />
          <Route path="/projections-financial-reports" element={<FinancialProjections />} />
          <Route path="/internal-and-external-auditing" element={<InternalAndExternalAuditing />} />
          <Route path="/bank-reconciliation-auditing" element={<BankReconciliationAuditing />} />
          <Route path="/intercompany-reconciliation-auditing" element={<IntercompanyReconciliationAuditing />} />
          <Route path="/inventory-audit" element={<InventoryAudit />} />

          {/* HR Management */}
          <Route path="/payroll-management" element={<PayrollAndHRManagement />} />
          <Route path="/manpower-management" element={<ManpowerManagement />} />

          {/* Software Expertise */}
          <Route path="/sap-accounting" element={<SAPAccountingExpertise />} />
          <Route path="/ginesys-accounting" element={<GinesysAccountingExpertise />} />
          <Route path="/tally-accounting" element={<TallyAccountingExpertise />} />
          <Route path="/quickbook-accounting" element={<QuickBooksAccountingExpertise />} />
          <Route path="/odoo-accounting" element={<OdooAccountingExpertise />} />
          <Route path="/opticon-accounting" element={<OpticonAccountingExpertise />} />
          <Route path="/focus-accounting" element={<FocusAccountingExpertise />} />
          <Route path="/fusil-accounting" element={<FusilAccountingExpertise />} />

          {/* Clientele */}
          <Route path="/constructions-and-real-estate" element={<ConstructionRealEstateAccounting />} />
          <Route path="/healthcare" element={<HealthcareFinancialManagement />} />
          <Route path="/manufacturing" element={<ManufacturingClientele />} />
          <Route path="/retail" element={<RetailClientele />} />
          <Route path="/textiles-and-garments-pharmaceuticals" element={<TextilesAndGarmentsClientele />} />
          <Route path="/skincare" element={<SkincareClientele />} />

          {/* Careers & ContactUs */}
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact-us" element={<ContactUs />} />

          {/* Digital Network */}
          <Route path="/web-design-and-development" element={<WebDesignAndDevelopment />} />
          <Route path="/social-media-marketing" element={<SocialMediaMarketing />} />
          <Route path="/search-engine-optimization" element={<SearchEngineOptimization />} />
          <Route path="/social-media-management" element={<SocialMediaManagement />} />
          <Route path="/google-and-meta-ads" element={<GoogleAndMetaAds />} />
          <Route path="/automations" element={<BusinessAutomations />} />
          <Route path="/content-marketing" element={<ContentMarketing />} />
          <Route path="/email-marketing" element={<EmailMarketing />} />
          <Route path="/influencer-marketing" element={<InfluencerMarketing />} />

          {/* Academy */}
          <Route path="/accounts-training" element={<AccountsTraining />} />
          <Route path="/practical-accounting-training" element={<PracticalAccountingTraining />} />
          <Route path="/gst-training" element={<GstTraining />} />
          <Route path="/tally-training" element={<TallyTraining />} />
          <Route path="/advanced-excel-training" element={<AdvancedExcelTraining />} />
          <Route path="/sap-training" element={<SapTraining />} />
          <Route path="/genisys-accounts-training" element={<GenisysAccountsTraining />} />
          <Route path="/odoo-accounts-training" element={<OdooAccountsTraining />} />
          <Route path="/opticon-accounts-training" element={<OpticonAccountsTraining />} />
          <Route path="/quickbooks-accounts-training" element={<QuickBooksAccountsTraining />} />
          <Route path="/focus-accounts-training" element={<FocusAccountsTraining />} />
          <Route path="/fusil-accounts-training" element={<FusilAccountsTraining />} />

          {/* Accounting Career Guidance */}
          <Route path="/finance-professional-development" element={<FinanceProfessionalDevelopment />} />
          <Route path="/corporate-accounting-training" element={<CorporateAccountingTraining />} />
          <Route path="/job-oriented-accounting-courses" element={<JobOrientedAccountingCourses />} />

          {/* Fallback route for unmatched paths */}
          <Route path="*" element={<HeroSlider />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;