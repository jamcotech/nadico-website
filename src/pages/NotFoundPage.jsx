import React from 'react';
import { Link } from 'react-router-dom';
import { Home, GraduationCap, Activity, ShoppingCart, ArrowRight, AlertTriangle, Phone } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingWhatsApp from '../components/FloatingWhatsApp.jsx';
import SEO from '../components/SEO.jsx';
import { seoRoutes } from '../utils/seoConfig.js';

export default function NotFoundPage() {
  return (
    <div className="font-sans antialiased selection:bg-brand-teal selection:text-white relative flex flex-col min-h-screen bg-slate-50">
      <SEO {...seoRoutes.notFound} />
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full text-center bg-white rounded-3xl p-8 sm:p-12 shadow-card border border-slate-200">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-brand-tealSoft text-brand-teal border border-brand-tealBorder uppercase tracking-wider">
            Error 404
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Page Not Found
          </h1>

          <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-md mx-auto leading-relaxed">
            The page you are looking for might have been moved, renamed, or is temporarily unavailable. Explore our core systems below:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-8 text-left">
            <Link
              to="/school-erp"
              className="p-3.5 rounded-2xl bg-brand-tealSoft/60 border border-brand-tealBorder hover:bg-brand-tealSoft hover:border-brand-teal transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-teal text-white flex items-center justify-center mb-2">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="font-bold text-slate-900 text-xs group-hover:text-brand-teal">School ERP</div>
              <div className="text-[11px] text-slate-500 mt-0.5">WhatsApp alerts & fee challans</div>
            </Link>

            <Link
              to="/hospital-hms"
              className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200 hover:bg-sky-50 hover:border-sky-400 transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center mb-2">
                <Activity className="w-4 h-4" />
              </div>
              <div className="font-bold text-slate-900 text-xs group-hover:text-sky-700">Hospital HMS</div>
              <div className="text-[11px] text-slate-500 mt-0.5">OPD, IPD & pharmacy software</div>
            </Link>

            <Link
              to="/inventory-pos"
              className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 hover:bg-emerald-50 hover:border-emerald-400 transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center mb-2">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <div className="font-bold text-slate-900 text-xs group-hover:text-emerald-700">Inventory POS</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Barcode retail & stock ledger</div>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-slate-100">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-tealDark text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-button"
            >
              <Home className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Contact Support</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
