import React, { useState } from 'react';
import {
  ShieldCheck,
  GraduationCap,
  Users,
  BookOpen,
  CheckCircle2,
  Maximize2,
  X,
  ExternalLink
} from 'lucide-react';
import ScrollTypewriterTitle from './ScrollTypewriterTitle.jsx';

const portals = [
  {
    id: 'admin',
    title: 'Admin Portal',
    badge: 'Super Admin & Principal',
    icon: ShieldCheck,
    color: 'teal',
    image: '/assets/erp/admin-student-directory.png',
    imageType: 'desktop',
    imageAlt: 'JAMCO School ERP Admin Portal showing Student Directory and 360 profile controls',
    description:
      'Complete campus command center for student admissions, fee structures, staff records, finance & profit/loss, and institutional reports.',
    features: [
      'Student directory, CSV import & 360° student profiles',
      'Fee challan generation, receipts registry & defaulters list',
      'Finance & Accounts with live Income, Expenses & Net Profit',
      'Class, section, subject, teacher & multi-campus switching'
    ]
  },
  {
    id: 'teacher',
    title: 'Teacher Portal',
    badge: 'Faculty Mobile & Web',
    icon: BookOpen,
    color: 'lime',
    image: '/assets/erp/teacher-portal-mobile.jpg',
    imageType: 'mobile',
    imageAlt: 'JAMCO School ERP Teacher Dashboard mobile interface with quick actions for Attendance and Exam Marks',
    description:
      'Streamlined classroom workspace built for teachers to mark attendance, enter exam marks, and track daily lecture schedules in seconds.',
    features: [
      '1-tap quick student attendance marking',
      'Direct examination marks entry & grade processing',
      'Daily class schedule, weekly total & free period quota',
      'Instant access to assigned student records & homework'
    ]
  },
  {
    id: 'student',
    title: 'Student Portal',
    badge: 'Academic Hub',
    icon: GraduationCap,
    color: 'sky',
    image: '/assets/erp/admin-finance-profit-loss.jpg',
    imageType: 'desktop',
    imageAlt: 'JAMCO School ERP live cloud platform interface',
    isFeatureCard: true,
    description:
      'Organized academic access helping students stay on top of their class timetable, attendance record, daily homework, and exam results.',
    features: [
      'Weekly class & subject timetable view',
      'Personal attendance calendar & percentage tracking',
      'Daily homework & assignment tasks',
      'Terminal examination schedules & processed results'
    ]
  },
  {
    id: 'parent',
    title: 'Parent Portal',
    badge: 'Guardian Mobile App',
    icon: Users,
    color: 'emerald',
    image: '/assets/erp/parent-portal-mobile.jpg',
    imageType: 'mobile',
    imageAlt: 'JAMCO School ERP Parent Portal mobile screen showing attendance, pending fee dues, challans, and daily diary',
    description:
      'Keep parents informed without phone calls. Guardians view real-time attendance, outstanding fee challans, timetable, and daily homework diary.',
    features: [
      'Live attendance status & monthly percentage',
      'Outstanding fee dues & 1-click View Challan access',
      'Today’s homework & daily subject diary updates',
      'Full week timetable & child profile settings'
    ]
  }
];

export default function FourErpPortals() {
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <section id="portals" className="py-16 lg:py-24 bg-slate-50/80 border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 reveal-on-scroll reveal-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-limeSoft border border-brand-limeBorder text-brand-limeDark text-xs font-bold uppercase tracking-wider">
            <span>Role-Based Ecosystem</span>
          </div>

          <ScrollTypewriterTitle
            as="h2"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
            prefix="Four Dedicated Portals. "
            highlight="One Unified ERP."
            highlightClass="teal-gradient-text"
          />

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Every stakeholder—school owners, principals, teachers, students, and parents—gets a dedicated interface tailored to their exact daily responsibilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <div
                key={portal.id}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-brand-tealSoft border border-brand-tealBorder text-brand-teal flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-slate-900">
                          {portal.title}
                        </h3>
                        <span className="text-[11px] font-bold text-brand-teal uppercase tracking-wider">
                          {portal.badge}
                        </span>
                      </div>
                    </div>

                    {!portal.isFeatureCard && (
                      <button
                        type="button"
                        onClick={() => setLightboxImage({ src: portal.image, title: portal.title, alt: portal.imageAlt })}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-brand-tealSoft text-slate-700 hover:text-brand-teal text-xs font-bold transition-colors"
                        aria-label={`Zoom ${portal.title} screenshot`}
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {portal.description}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {portal.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Genuine Screenshot Preview Frame */}
                <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                  {portal.isFeatureCard ? (
                    <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-brand-tealDark to-slate-900 p-5 text-white border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="text-xs font-bold text-brand-limeLight uppercase tracking-wider">
                          Live Student & Academic Experience
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed max-w-sm">
                          Students access timetables, attendance logs, daily homework, and processed exam results through a clean, mobile-friendly portal.
                        </p>
                      </div>
                      <a
                        href="https://thereadlyerp.vercel.app/rehan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-brand-lime hover:bg-brand-limeLight text-brand-charcoal font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
                      >
                        <span>Open Live Portal</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : portal.imageType === 'mobile' ? (
                    <div
                      onClick={() => setLightboxImage({ src: portal.image, title: portal.title, alt: portal.imageAlt })}
                      className="rounded-2xl bg-gradient-to-b from-slate-100 to-slate-200/70 p-4 border border-slate-200 flex items-center justify-center cursor-pointer group"
                    >
                      <div className="w-48 sm:w-52 rounded-[1.75rem] bg-slate-900 p-2 shadow-phone border border-slate-700 transition-transform duration-300 group-hover:scale-[1.02]">
                        <img
                          src={portal.image}
                          alt={portal.imageAlt}
                          loading="lazy"
                          className="w-full h-auto rounded-[1.25rem] object-contain bg-white"
                        />
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => setLightboxImage({ src: portal.image, title: portal.title, alt: portal.imageAlt })}
                      className="rounded-2xl bg-slate-900 p-2 border border-slate-700 shadow-laptop cursor-pointer group overflow-hidden"
                    >
                      <div className="flex items-center gap-1.5 px-2 pb-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span className="ml-2 text-[10px] text-slate-400 font-mono truncate">
                          thereadlyerp.vercel.app/rehan
                        </span>
                      </div>
                      <img
                        src={portal.image}
                        alt={portal.imageAlt}
                        loading="lazy"
                        className="w-full h-auto rounded-lg object-contain bg-white transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] bg-white rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                {lightboxImage.title} — Real Software Screenshot
              </h4>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="pt-3 overflow-auto flex items-center justify-center">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="max-h-[75vh] w-auto object-contain rounded-xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
