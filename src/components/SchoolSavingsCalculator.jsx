import React, { useState } from 'react';
import { Calculator, Clock, Banknote, TrendingUp, Video, ArrowRight, Users, Wallet, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function SchoolSavingsCalculator({ onOpenZoom, showExploreLink = false }) {
  const [studentSlider, setStudentSlider] = useState(500);
  const [adminStaff, setAdminStaff] = useState(3);
  const [monthlyAdminExpenses, setMonthlyAdminExpenses] = useState(18000);

  // Transparent operational & time estimation model
  const safeStudents = Math.max(50, Math.min(5000, Number(studentSlider) || 50));
  const safeStaff = Math.max(1, Math.min(30, Number(adminStaff) || 1));
  const safeExpenses = Math.max(0, Math.min(500000, Number(monthlyAdminExpenses) || 0));

  // Estimate: ~0.06 hrs saved per student + ~4 hrs per admin staff/month from automated challans & attendance
  const hoursSaved = Math.min(180, Math.max(12, Math.round(safeStudents * 0.06 + safeStaff * 4)));
  // Estimate: ~45% reduction in manual stationery/SMS/printing costs + Rs. 15/student efficiency
  const moneySaved = Math.round(safeExpenses * 0.45 + safeStudents * 15);
  const estimatedMonthlyPlan = safeStudents * 30;

  const handleZoomClick = () => {
    if (onOpenZoom) {
      onOpenZoom();
    } else {
      const msg = `Hello JAMCO Technologies! I used your School ERP Savings Calculator for ${safeStudents} students (${safeStaff} admin staff). I would like to book a Free Live Demo.`;
      window.open(`https://wa.me/923337221552?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-card">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200">
          <Calculator className="w-3.5 h-3.5 text-emerald-600" />
          <span>Interactive School ROI &amp; Savings Calculator</span>
        </div>
        <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
          Estimate Your Campus Time &amp; Operational Savings
        </h3>
        <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto">
          Enter your student strength, administrative staff count, and current monthly stationery/SMS expenses to estimate potential operational and time savings.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {/* Input Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <label htmlFor="calcStudents" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-brand-teal" />
              <span>Number of Students</span>
            </label>
            <input
              id="calcStudents"
              type="number"
              min="50"
              max="5000"
              step="25"
              value={studentSlider}
              onChange={(e) => setStudentSlider(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-bold text-sm focus:border-brand-teal focus:outline-none"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <label htmlFor="calcStaff" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-brand-teal" />
              <span>Administrative Staff</span>
            </label>
            <input
              id="calcStaff"
              type="number"
              min="1"
              max="30"
              value={adminStaff}
              onChange={(e) => setAdminStaff(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-bold text-sm focus:border-brand-teal focus:outline-none"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <label htmlFor="calcExpenses" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5 text-brand-teal" />
              <span>Monthly Admin Expenses (PKR)</span>
            </label>
            <input
              id="calcExpenses"
              type="number"
              min="0"
              max="500000"
              step="1000"
              value={monthlyAdminExpenses}
              onChange={(e) => setMonthlyAdminExpenses(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-bold text-sm focus:border-brand-teal focus:outline-none"
            />
          </div>
        </div>

        {/* Student Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm font-bold text-slate-700">Adjust Student Enrollment:</span>
            <div className="flex items-baseline gap-1 bg-brand-tealSoft px-4 py-1.5 rounded-2xl border border-brand-tealBorder shadow-2xs">
              <span className="text-xl sm:text-2xl font-extrabold text-brand-tealDark">{safeStudents.toLocaleString()}</span>
              <span className="text-xs font-bold text-brand-teal">Students</span>
            </div>
          </div>

          <input
            type="range"
            min="100"
            max="2500"
            step="25"
            value={Math.min(2500, Math.max(100, safeStudents))}
            onChange={(e) => setStudentSlider(Number(e.target.value))}
            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-teal"
            aria-label="Student Enrollment Slider"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
            {[250, 500, 1000, 1800].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setStudentSlider(preset)}
                className={`px-3 py-1.5 rounded-xl border transition-all ${
                  safeStudents === preset
                    ? 'bg-brand-teal text-white border-brand-teal shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                {preset.toLocaleString()} Students
              </button>
            ))}
          </div>
        </div>

        {/* Estimated Dynamic Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-center space-y-1 shadow-xs">
            <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Est. Time Saved / Month</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-900 tracking-tight">
              ~{hoursSaved} Hours
            </div>
            <p className="text-[11px] text-emerald-700 leading-tight">
              Automated attendance, fee challan batches, and exam result compilation.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50/80 border border-blue-200 text-center space-y-1 shadow-xs">
            <div className="text-[11px] font-bold text-blue-800 uppercase tracking-wider flex items-center justify-center gap-1">
              <Banknote className="w-3.5 h-3.5 text-blue-600" />
              <span>Est. Monthly Savings</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-900 tracking-tight">
              ~Rs. {moneySaved.toLocaleString()}
            </div>
            <p className="text-[11px] text-blue-700 leading-tight">
              Reduced paper registers, printing overhead, and paid SMS package costs.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-teal-50/80 border border-teal-200 text-center space-y-1 shadow-xs">
            <div className="text-[11px] font-bold text-teal-800 uppercase tracking-wider flex items-center justify-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
              <span>Starting ERP Plan</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-brand-tealDark tracking-tight">
              Rs. {estimatedMonthlyPlan.toLocaleString()}
            </div>
            <p className="text-[11px] text-teal-700 leading-tight">
              Estimated at Rs. 30 / active student / month across core ERP portals.
            </p>
          </div>
        </div>

        {/* Transparent Assumptions Note */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-[11px] text-slate-600 leading-relaxed">
          <Info className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
          <div>
            <strong>Calculation Assumptions:</strong> Estimates assume ~0.06 staff hours saved per student plus ~4 hours per admin staff member monthly, and ~45% reduction in manual stationery/SMS expenses plus Rs. 15/student operational efficiency. Actual savings vary by campus workflow and are not guaranteed financial results.
          </div>
        </div>

        {/* Dual CTAs */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-0.5">
            <div className="text-xs font-bold text-brand-limeLight uppercase tracking-wider">
              Transparent Investment
            </div>
            <div className="text-sm sm:text-base font-extrabold">
              Starting from Rs. 30 per student / month
            </div>
            <div className="text-[11px] text-slate-400">
              Book a live walkthrough to review exact pricing for your campus size.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleZoomClick}
              className="flex-1 sm:flex-none px-5 py-3 rounded-xl font-bold text-xs text-brand-charcoal bg-brand-lime hover:bg-brand-limeLight transition-all shadow-button-lime flex items-center justify-center gap-1.5"
            >
              <Video className="w-4 h-4 text-brand-charcoal" />
              <span>Schedule Free Demo</span>
            </button>
            <a
              href={`https://wa.me/923337221552?text=${encodeURIComponent(`Hello JAMCO Technologies, I used your Savings Calculator for ${safeStudents} students and ${safeStaff} admin staff. I want a quotation.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center justify-center shrink-0"
              aria-label="Inquire on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
            </a>
          </div>
        </div>

        {showExploreLink && (
          <div className="pt-2 text-center">
            <Link
              to="/school-management-system"
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-teal hover:text-brand-limeDark transition-colors"
            >
              <span>Explore All School ERP Modules, Live Demo &amp; Full Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
