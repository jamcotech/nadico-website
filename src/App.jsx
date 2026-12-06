import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const SchoolErpPage = lazy(() => import('./pages/SchoolErpPage.jsx'));
const HospitalHmsPage = lazy(() => import('./pages/HospitalHmsPage.jsx'));
const InventoryPosPage = lazy(() => import('./pages/InventoryPosPage.jsx'));
const WebDevelopmentPage = lazy(() => import('./pages/WebDevelopmentPage.jsx'));
const DigitalMarketingPage = lazy(() => import('./pages/DigitalMarketingPage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function PageLoader() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white" aria-label="Loading page">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 border-2 border-brand-teal/20 border-t-brand-teal rounded-full animate-spin"></div>
        <span className="text-xs font-semibold text-slate-400 tracking-wide">Loading...</span>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/school-management-system" element={<SchoolErpPage />} />
          <Route path="/school-erp" element={<SchoolErpPage />} />
          <Route path="/hospital-hms" element={<HospitalHmsPage />} />
          <Route path="/inventory-pos" element={<InventoryPosPage />} />
          <Route path="/web-development" element={<WebDevelopmentPage />} />
          <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/404" element={<NotFoundPage />} />

          {/* Clean URL redirects: Strip .html so URL bar always shows clean React routes */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/school-erp.html" element={<Navigate to="/school-erp" replace />} />
          <Route path="/hospital-hms.html" element={<Navigate to="/hospital-hms" replace />} />
          <Route path="/inventory-pos.html" element={<Navigate to="/inventory-pos" replace />} />
          <Route path="/web-development.html" element={<Navigate to="/web-development" replace />} />
          <Route path="/digital-marketing.html" element={<Navigate to="/digital-marketing" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
