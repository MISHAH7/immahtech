import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import WhatsAppButton from "./components/common/WhatsAppButton";

import Home from "./pages/Home";
import Services from "./pages/Services";
import GovernmentServices from "./pages/GovernmentServices";
import EmploymentServices from "./pages/EmploymentServices";
import DocumentServices from "./pages/DocumentServices";
import DigitalSkills from "./pages/DigitalSkills";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import Contact from "./pages/Contact";
import RequestService from "./pages/RequestService";
import NotFound from "./pages/NotFound";

function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/government" element={<GovernmentServices />} />
          <Route path="/services/employment" element={<EmploymentServices />} />
          <Route path="/services/documents" element={<DocumentServices />} />
          <Route path="/services/digital-skills" element={<DigitalSkills />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-service" element={<RequestService />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
