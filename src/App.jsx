import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import TeamPage from "./pages/TeamPage";
import DirectorPage from "./pages/DirectorPage";
import PageStub from "./pages/PageStub";
import { useReveal } from "./hooks";

export default function App() {
  const { pathname } = useLocation();
  useReveal(pathname);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<PageStub title="Services" />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/careers" element={<PageStub title="Careers" />} />
          <Route path="/portfolio" element={<PageStub title="Portfolio" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/director" element={<DirectorPage />} />
          <Route
            path="/terms"
            element={<PageStub title="Terms & Conditions" />}
          />
          <Route
            path="/grievance"
            element={<PageStub title="Grievance Officer & Complaints" />}
          />
          <Route path="*" element={<PageStub title="Page not found" />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
