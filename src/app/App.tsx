import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';

// Suppress preview error warnings (dev-only)
if (import.meta.env.DEV) {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    if (typeof args[0] === 'string' && args[0].includes('logPreviewError')) {
      return; // Suppress logPreviewError warnings
    }
    originalError.apply(console, args);
  };
}

// Public Pages
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { ChannelPartnerPage } from './pages/ChannelPartnerPage';
import { ContactPage } from './pages/ContactPage';
import { EnquiryPage } from './pages/EnquiryPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailsPage } from './pages/BlogDetailsPage';
import { GalleryPage } from './pages/GalleryPage';
import { GalleryViewPage } from './pages/GalleryViewPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { RefundPolicyPage } from './pages/RefundPolicyPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { NarayanaVanamLandingPage } from './pages/NarayanaVanamLandingPage';

// Panel Pages
import { PanelLoginPage } from './pages/panels/PanelLoginPage';
import { AdminDashboardPage } from './pages/panels/admin/AdminDashboardPage';
import { AdminProjectsPage } from './pages/panels/admin/AdminProjectsPage';
import { AdminProjectFormPage } from './pages/panels/admin/AdminProjectFormPage';
import { AdminChannelPartnersPage } from './pages/panels/admin/AdminChannelPartnersPage';
import { AdminChannelPartnerFormPage } from './pages/panels/admin/AdminChannelPartnerFormPage';
import { AdminEnquiriesPage } from './pages/panels/admin/AdminEnquiriesPage';
import { AdminEnquiryViewPage } from './pages/panels/admin/AdminEnquiryViewPage';
import { AdminBlogPage } from './pages/panels/admin/AdminBlogPage';
import { AdminBlogFormPage } from './pages/panels/admin/AdminBlogFormPage';
import { AdminGalleryPage } from './pages/panels/admin/AdminGalleryPage';
import { AdminGalleryFormPage } from './pages/panels/admin/AdminGalleryFormPage';
import { AdminLandingPagesPage } from './pages/panels/admin/AdminLandingPagesPage';
import { AdminLandingPageFormPage } from './pages/panels/admin/AdminLandingPageFormPage';
import { AdminLandingPageViewPage } from './pages/panels/admin/AdminLandingPageViewPage';
import { AdminSettingsPage } from './pages/panels/admin/AdminSettingsPage';
import { AdminGeneralSettingsPage } from './pages/panels/admin/settings/AdminGeneralSettingsPage';
import { AdminNotificationsPage } from './pages/panels/admin/settings/AdminNotificationsPage';
import { AdminEmailConfigPage } from './pages/panels/admin/settings/AdminEmailConfigPage';
import { AdminSecurityPage } from './pages/panels/admin/settings/AdminSecurityPage';
import { AdminAppearancePage } from './pages/panels/admin/settings/AdminAppearancePage';
import { AdminLeadsPage } from './pages/panels/admin/AdminLeadsPage';
import { AdminLeadFormPage } from './pages/panels/admin/AdminLeadFormPage';
import { AdminCommissionsPage } from './pages/panels/admin/AdminCommissionsPage';
import { AdminCommissionFormPage } from './pages/panels/admin/AdminCommissionFormPage';
import { AdminCustomersPage } from './pages/panels/admin/AdminCustomersPage';
import { AdminCustomerFormPage } from './pages/panels/admin/AdminCustomerFormPage';
import { AdminMaterialsPage } from './pages/panels/admin/AdminMaterialsPage';
import { AdminMaterialFormPage } from './pages/panels/admin/AdminMaterialFormPage';
import { ChannelPartnerDashboardPage } from './pages/panels/channel-partner/ChannelPartnerDashboardPage';
import { ChannelPartnerProfilePage } from './pages/panels/channel-partner/ChannelPartnerProfilePage';
import { ChannelPartnerProjectsPage } from './pages/panels/channel-partner/ChannelPartnerProjectsPage';
import { ChannelPartnerReferralsPage } from './pages/panels/channel-partner/ChannelPartnerReferralsPage';
import { ChannelPartnerCommissionsPage } from './pages/panels/channel-partner/ChannelPartnerCommissionsPage';
import { ChannelPartnerLeadsPage } from './pages/panels/channel-partner/ChannelPartnerLeadsPage';
import { ChannelPartnerResourcesPage } from './pages/panels/channel-partner/ChannelPartnerResourcesPage';
import { ChannelPartnerAffiliateLinksPage } from './pages/panels/channel-partner/ChannelPartnerAffiliateLinksPage';
import { ChannelPartnerGuidePage } from './pages/panels/channel-partner/ChannelPartnerGuidePage';

function AppContent() {
  const location = useLocation();
  const hideNavFooter = ['/login', '/enquiry'].includes(location.pathname) || 
                        location.pathname.startsWith('/admin') || 
                        location.pathname.startsWith('/channel-partner/');

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      {!hideNavFooter && <Navbar />}
      <main className={hideNavFooter ? '' : 'pt-[60px] flex-1'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailsPage />} />
          <Route path="/narayana-vanam" element={<NarayanaVanamLandingPage />} />
          <Route path="/channel-partner" element={<ChannelPartnerPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<PanelLoginPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetailsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/gallery/:id" element={<GalleryViewPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          
          {/* Admin & Channel Partner Panel Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/projects" element={<AdminProjectsPage />} />
          <Route path="/admin/projects/add" element={<AdminProjectFormPage />} />
          <Route path="/admin/projects/edit/:id" element={<AdminProjectFormPage />} />
          <Route path="/admin/channel-partners" element={<AdminChannelPartnersPage />} />
          <Route path="/admin/channel-partners/add" element={<AdminChannelPartnerFormPage />} />
          <Route path="/admin/channel-partners/edit/:id" element={<AdminChannelPartnerFormPage />} />
          <Route path="/admin/enquiries" element={<AdminEnquiriesPage />} />
          <Route path="/admin/enquiries/view/:id" element={<AdminEnquiryViewPage />} />
          <Route path="/admin/blog" element={<AdminBlogPage />} />
          <Route path="/admin/blog/add" element={<AdminBlogFormPage />} />
          <Route path="/admin/blog/edit/:id" element={<AdminBlogFormPage />} />
          <Route path="/admin/gallery" element={<AdminGalleryPage />} />
          <Route path="/admin/gallery/add" element={<AdminGalleryFormPage />} />
          <Route path="/admin/gallery/edit/:id" element={<AdminGalleryFormPage />} />
          <Route path="/admin/landing-pages" element={<AdminLandingPagesPage />} />
          <Route path="/admin/landing-pages/add" element={<AdminLandingPageFormPage />} />
          <Route path="/admin/landing-pages/edit/:id" element={<AdminLandingPageFormPage />} />
          <Route path="/admin/landing-pages/view/:id" element={<AdminLandingPageViewPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />
          <Route path="/admin/settings/general" element={<AdminGeneralSettingsPage />} />
          <Route path="/admin/settings/notifications" element={<AdminNotificationsPage />} />
          <Route path="/admin/settings/email" element={<AdminEmailConfigPage />} />
          <Route path="/admin/settings/security" element={<AdminSecurityPage />} />
          <Route path="/admin/settings/appearance" element={<AdminAppearancePage />} />
          <Route path="/admin/leads" element={<AdminLeadsPage />} />
          <Route path="/admin/leads/add" element={<AdminLeadFormPage />} />
          <Route path="/admin/leads/edit/:id" element={<AdminLeadFormPage />} />
          <Route path="/admin/commissions" element={<AdminCommissionsPage />} />
          <Route path="/admin/commissions/add" element={<AdminCommissionFormPage />} />
          <Route path="/admin/commissions/edit/:id" element={<AdminCommissionFormPage />} />
          <Route path="/admin/customers" element={<AdminCustomersPage />} />
          <Route path="/admin/customers/add" element={<AdminCustomerFormPage />} />
          <Route path="/admin/customers/edit/:id" element={<AdminCustomerFormPage />} />
          <Route path="/admin/materials" element={<AdminMaterialsPage />} />
          <Route path="/admin/materials/new" element={<AdminMaterialFormPage />} />
          <Route path="/admin/materials/edit/:id" element={<AdminMaterialFormPage />} />
          <Route path="/channel-partner/dashboard" element={<ChannelPartnerDashboardPage />} />
          <Route path="/channel-partner/profile" element={<ChannelPartnerProfilePage />} />
          <Route path="/channel-partner/projects" element={<ChannelPartnerProjectsPage />} />
          <Route path="/channel-partner/referrals" element={<ChannelPartnerReferralsPage />} />
          <Route path="/channel-partner/commissions" element={<ChannelPartnerCommissionsPage />} />
          <Route path="/channel-partner/leads" element={<ChannelPartnerLeadsPage />} />
          <Route path="/channel-partner/resources" element={<ChannelPartnerResourcesPage />} />
          <Route path="/channel-partner/affiliate-links" element={<ChannelPartnerAffiliateLinksPage />} />
          <Route path="/channel-partner/guide" element={<ChannelPartnerGuidePage />} />
        </Routes>
      </main>
      {!hideNavFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}