import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Monitor,
  Smartphone,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import ScrollTypewriterTitle from './ScrollTypewriterTitle.jsx';

const gallerySlides = [
  {
    id: 'student-directory',
    category: 'Student Management',
    device: 'desktop',
    title: 'Student Directory & 360° Academic Profiles',
    description:
      'Search enrolled students by name or admission number, filter by class and status, bulk import via CSV, and open complete 360° student profiles in one click.',
    image: '/assets/erp/admin-student-directory.png',
    alt: 'JAMCO School ERP Student Directory desktop interface showing enrolled students, guardian info, and 360 profile buttons',
    highlights: ['CSV Bulk Student Import', 'Instant Class & Status Filters', '360° Student Profile View']
  },
  {
    id: 'finance-accounts',
    category: 'Fee & Finance Management',
    device: 'desktop',
    title: 'Real-Time Profit & Loss, Income & Expense Ledger',
    description:
      'Track Total Income, Total Expenses, and Net Profit across Today, Current Month, and Year-to-Date with category-wise breakdowns of student fees and campus revenue.',
    image: '/assets/erp/admin-finance-profit-loss.jpg',
    alt: 'JAMCO School ERP Finance and Accounts Profit & Loss dashboard showing income, expenses, and net profit breakdown',
    highlights: ['Live Income vs. Expense Summary', 'Category-wise Fee Breakdown', 'Instant Financial Reporting']
  },
  {
    id: 'parent-portal',
    category: 'Parent Communication',
    device: 'mobile',
    title: 'Mobile Parent Portal — Fees, Attendance & Daily Diary',
    description:
      'Parents check live attendance percentages, pending fee challans, full-week timetables, and today’s homework diary right from their smartphone.',
    image: '/assets/erp/parent-portal-mobile.jpg',
    alt: 'JAMCO School ERP Parent Portal mobile app screen displaying pending fee dues, attendance, timetable, and daily homework diary',
    highlights: ['1-Tap View Fee Challan', 'Daily Homework & Diary Feed', 'Real-Time Attendance Status']
  },
  {
    id: 'teacher-dashboard',
    category: 'Teacher & Exam Management',
    device: 'mobile',
    title: 'Teacher Dashboard — Quick Attendance & Exam Marks',
    description:
      'Empower faculty with quick-action cards for student attendance, examination marks entry, personal lecture schedules, and student records.',
    image: '/assets/erp/teacher-portal-mobile.jpg',
    alt: 'JAMCO School ERP Teacher Dashboard mobile interface showing quick actions for Attendance, Exam Marks, My Schedule, and Students',
    highlights: ['Quick Attendance & Marks Entry', 'Daily & Weekly Lecture Quota', 'Mobile-First Faculty Access']
  }
];

export default function ErpShowcaseGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeSlide = gallerySlides[activeIndex];

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % gallerySlides.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="erp-showcase" className="py-16 lg:py-24 bg-white border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 reveal-on-scroll reveal-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-tealSoft border border-brand-tealBorder text-brand-teal text-xs font-bold uppercase tracking-wider">
            <span>Genuine Product Screenshots</span>
          </div>

          <ScrollTypewriterTitle
            as="h2"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
            prefix="See JAMCO School ERP "
            highlight="in Action"
            highlightClass="teal-gradient-text"
          />

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Explore real screenshots from our live production environment—covering student management, fee & profit analytics, teacher workflows, and the mobile parent portal.
          </p>
        </div>

        {/* Interactive Showcase Container */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200/90 shadow-card p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Screenshot Mockup Area */}
            <div className="lg:col-span-7 relative">
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-brand-tealDark p-4 sm:p-6 shadow-laptop border border-slate-700/80 relative flex items-center justify-center min-h-[300px] sm:min-h-[380px]">
                {activeSlide.device === 'desktop' ? (
                  <div className="w-full rounded-xl overflow-hidden border border-slate-700 bg-white shadow-2xl">
                    <div className="bg-slate-900 px-3 py-2 flex items-center justify-between border-b border-slate-700">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-300 truncate px-2">
                        thereadlyerp.vercel.app/rehan
                      </span>
                      <Monitor className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <img
                      src={activeSlide.image}
                      alt={activeSlide.alt}
                      onClick={() => setLightboxOpen(true)}
                      className="w-full h-auto max-h-[360px] object-contain bg-white cursor-zoom-in"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center py-2">
                    <div className="w-52 sm:w-60 rounded-[2rem] bg-slate-950 p-2.5 border-2 border-slate-700 shadow-2xl">
                      <img
                        src={activeSlide.image}
                        alt={activeSlide.alt}
                        onClick={() => setLightboxOpen(true)}
                        className="w-full h-auto max-h-[380px] rounded-[1.4rem] object-contain bg-white cursor-zoom-in"
                      />
                    </div>
                  </div>
                )}

                {/* Zoom Trigger Button */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-3 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-xs font-bold shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105"
                  aria-label="Zoom screenshot in lightbox"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Full Screen</span>
                </button>
              </div>
            </div>

            {/* Right Info & Controls */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tealSoft border border-brand-tealBorder text-brand-teal text-xs font-bold">
                  {activeSlide.device === 'desktop' ? (
                    <Monitor className="w-3.5 h-3.5" />
                  ) : (
                    <Smartphone className="w-3.5 h-3.5" />
                  )}
                  <span>{activeSlide.category}</span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                  {activeSlide.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeSlide.description}
                </p>
              </div>

              <ul className="space-y-2.5">
                {activeSlide.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Slider Navigation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-xl bg-white hover:bg-brand-teal hover:text-white text-slate-700 border border-slate-200 flex items-center justify-center transition-colors shadow-2xs"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-xl bg-white hover:bg-brand-teal hover:text-white text-slate-700 border border-slate-200 flex items-center justify-center transition-colors shadow-2xs"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-bold text-slate-500 ml-1">
                    {activeIndex + 1} / {gallerySlides.length}
                  </span>
                </div>

                <a
                  href="https://thereadlyerp.vercel.app/rehan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-tealDark text-white text-xs font-bold flex items-center gap-1.5 shadow-button transition-colors"
                >
                  <span>Test Live ERP</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Thumbnail Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-200/80">
            {gallerySlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`p-2.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  idx === activeIndex
                    ? 'bg-white border-brand-teal shadow-sm ring-1 ring-brand-teal/20'
                    : 'bg-white/60 hover:bg-white border-slate-200 opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className="w-12 h-10 rounded-lg object-cover border border-slate-200 shrink-0 bg-slate-100"
                />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-brand-teal uppercase truncate">
                    {slide.category}
                  </div>
                  <div className="text-xs font-bold text-slate-800 truncate">
                    {slide.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.title}
        >
          <div
            className="relative max-w-6xl w-full max-h-[92vh] bg-white rounded-2xl p-3 sm:p-5 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <span className="text-[11px] font-bold text-brand-teal uppercase tracking-wider">
                  {activeSlide.category}
                </span>
                <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-lg">
                  {activeSlide.title}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="pt-4 overflow-auto flex items-center justify-center">
              <img
                src={activeSlide.image}
                alt={activeSlide.alt}
                className="max-h-[76vh] w-auto object-contain rounded-xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
