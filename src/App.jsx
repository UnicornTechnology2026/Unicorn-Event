import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import ContactPage from "./pages/ContactPage";
import About from "./pages/About";
import TeamPage from "./pages/TeamPage";
import DirectorPage from "./pages/DirectorPage";
import GrievancePage from "./pages/GrievancePage";
import ServicesPage from "./pages/ServicesPage";
import WeddingFormPage from "./pages/WeddingFormPage";
import PortfolioPage from "./pages/PortfolioPage";
import CareersPage from "./pages/CareersPage";
import PreferencesPage from "./pages/PreferencesPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import CookieConsent from "./components/CookieConsent";
import AdminPage from "./pages/AdminPage";
import PageStub from "./pages/PageStub";
import { useReveal } from "./hooks";
import { useAnimations } from "./useAnimations";

export default function App() {
  const { pathname } = useLocation();
  useReveal(pathname);
  useAnimations(pathname);

  if (pathname.startsWith("/admin"))
    return (
      <div className="page-enter">
        <AdminPage />
      </div>
    );

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <CookieConsent />
      <main>
        <div key={pathname} className="page-enter">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/wedding-form" element={<WeddingFormPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/preferences" element={<PreferencesPage />} />
            <Route path="/director" element={<DirectorPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/grievance" element={<GrievancePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<PageStub title="Page not found" />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  );
}
