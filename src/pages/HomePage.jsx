import React, { useEffect } from 'react';
import Header from '../components/Header.jsx';
import HeroSection from '../components/HeroSection.jsx';
import ClientMarquee from '../components/ClientMarquee.jsx';
import SchoolProblemsSolutions from '../components/SchoolProblemsSolutions.jsx';
import FourErpPortals from '../components/FourErpPortals.jsx';
import ErpShowcaseGallery from '../components/ErpShowcaseGallery.jsx';
import SchoolSavingsCalculator from '../components/SchoolSavingsCalculator.jsx';
import TrustSecuritySection from '../components/TrustSecuritySection.jsx';
import ErpSolutions from '../components/ErpSolutions.jsx';
import WebAndMarketing from '../components/WebAndMarketing.jsx';
import WhyJamco from '../components/WhyJamco.jsx';
import ContactSection from '../components/ContactSection.jsx';
import Footer from '../components/Footer.jsx';
import FloatingWhatsApp from '../components/FloatingWhatsApp.jsx';
import SEO from '../components/SEO.jsx';
import { seoRoutes } from '../utils/seoConfig.js';
import { initScrollReveal } from '../utils/useScrollReveal.js';

export default function HomePage() {
  useEffect(() => {

    // 2. Initialize Bi-Directional Scroll Reveal Observer
    const cleanupScroll = initScrollReveal();

    return () => {
      cleanupScroll();
    };
  }, []);

  return (
    <div className="font-sans antialiased selection:bg-brand-teal selection:text-white relative flex flex-col min-h-screen">
      <SEO {...seoRoutes.home} />
      {/* Fixed IT & Digital Tech Background Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-50 bg-tech-circuit-overlay"></div>

      <Header />
      <main className="flex-1">
        <HeroSection />
        <ClientMarquee />
        <SchoolProblemsSolutions />
        <FourErpPortals />
        <ErpShowcaseGallery />
        <section id="pricing" className="py-16 lg:py-24 bg-slate-50/70 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SchoolSavingsCalculator showExploreLink={true} />
          </div>
        </section>
        <TrustSecuritySection />
        <ErpSolutions />
        <WebAndMarketing />
        <WhyJamco />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
