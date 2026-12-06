import React from 'react';
import {
  Banknote,
  Fingerprint,
  FileSpreadsheet,
  Users,
  MessageCircle,
  BookOpenCheck,
  ArrowRight,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import ScrollTypewriterTitle from './ScrollTypewriterTitle.jsx';

const problemSolutions = [
  {
    icon: Banknote,
    problem: 'Manual Fee Registers & Bank Queues',
    solution: 'Automated Fee Management',
    description:
      'Generate 3-part bank fee challans (Meezan, HBL, Allied & 1Link), track defaulters in real time, and reconcile fee receipts with zero manual entry.',
    accent: 'teal'
  },
  {
    icon: Fingerprint,
    problem: 'Paper Roll-Call & Late Reporting',
    solution: 'Digital & Biometric Attendance',
    description:
      'Mark class attendance in 1 tap from the teacher dashboard or sync ZKTeco biometric turnstiles with instant parent absence alerts.',
    accent: 'lime'
  },
  {
    icon: FileSpreadsheet,
    problem: 'Weeks Spent Calculating Exam Marks',
    solution: 'Examination Management',
    description:
      'Enter subject marks once and let the BISE & Cambridge-ready engine calculate grades, positions, and printable terminal report cards.',
    accent: 'teal'
  },
  {
    icon: Users,
    problem: 'Misplaced Files & Scattered Admissions',
    solution: '360° Student Management',
    description:
      'Centralized student directory with CSV bulk import, guardian profiles, class-section history, and instant search across campuses.',
    accent: 'lime'
  },
  {
    icon: MessageCircle,
    problem: 'Costly SMS Bundles & Parent Calls',
    solution: 'Parent Portal & WhatsApp Alerts',
    description:
      'Parents check live attendance, pending fee challans, daily homework diary, and timetable directly from their mobile portal + WhatsApp.',
    accent: 'teal'
  },
  {
    icon: BookOpenCheck,
    problem: 'Disorganized Teacher Schedules & Tasks',
    solution: 'Teacher Management',
    description:
      'Dedicated teacher dashboard showing daily lectures, weekly timetable, quick attendance marking, exam marks entry, and homework tasks.',
    accent: 'lime'
  }
];

export default function SchoolProblemsSolutions() {
  return (
    <section id="features" className="py-16 lg:py-24 bg-white border-t border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 reveal-on-scroll reveal-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-tealSoft border border-brand-tealBorder text-brand-teal text-xs font-bold uppercase tracking-wider">
            <span>School Operations Simplified</span>
          </div>

          <ScrollTypewriterTitle
            as="h2"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight"
            prefix="Manage Your School Without "
            highlight="Administrative Hassles"
            highlightClass="teal-gradient-text"
          />

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Replace fragile paper registers, disconnected spreadsheets, and expensive SMS packages with one unified cloud ERP engineered for Pakistani schools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {problemSolutions.map((item, idx) => {
            const Icon = item.icon;
            const isTeal = item.accent === 'teal';
            return (
              <div
                key={item.solution}
                className="group rounded-2xl p-6 sm:p-7 bg-slate-50/70 hover:bg-white border border-slate-200/90 hover:border-brand-teal/40 shadow-xs hover:shadow-card transition-all duration-300 flex flex-col justify-between reveal-on-scroll reveal-up"
                style={{ transitionDelay: `${(idx % 3) * 75}ms` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                        isTeal
                          ? 'bg-brand-tealSoft text-brand-teal border border-brand-tealBorder'
                          : 'bg-brand-limeSoft text-brand-limeDark border border-brand-limeBorder'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>Problem</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-rose-700/90 line-through decoration-rose-300">
                      {item.problem}
                    </p>
                    <h3 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2 group-hover:text-brand-teal transition-colors">
                      <ArrowRight className="w-4 h-4 text-brand-limeDark shrink-0" />
                      <span>{item.solution}</span>
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-slate-200/70 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Included in JAMCO School ERP</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
