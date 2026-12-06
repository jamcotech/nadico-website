import React from 'react';
import {
  Lock,
  UserCheck,
  ShieldCheck,
  DatabaseBackup,
  Headphones,
  Server
} from 'lucide-react';
import ScrollTypewriterTitle from './ScrollTypewriterTitle.jsx';

const trustPillars = [
  {
    icon: Lock,
    title: 'Secure Authentication',
    description:
      'Protected account sign-in with Two-Factor Authentication (2FA) and 256-bit SSL encrypted browser sessions.'
  },
  {
    icon: UserCheck,
    title: 'Role-Based Access Control',
    description:
      'Separate permission boundaries for Super Admin, Campus Principals, Accountants, Teachers, Students, and Parents.'
  },
  {
    icon: ShieldCheck,
    title: 'School Data Protection',
    description:
      'Your student records, fee ledgers, and examination data remain strictly under your institution’s ownership and privacy.'
  },
  {
    icon: DatabaseBackup,
    title: 'Automated Cloud Backups',
    description:
      'Scheduled daily cloud snapshots protect your campus from accidental deletions, office PC crashes, or power interruptions.'
  },
  {
    icon: Headphones,
    title: 'Dedicated Technical Support',
    description:
      'Direct WhatsApp engineering helpline (+92 333 722 1552) plus on-site staff training during campus onboarding.'
  },
  {
    icon: Server,
    title: 'Cloud System Reliability',
    description:
      'Accessible from school office desktops, laptops, and mobile phones with lightweight pages built for everyday Pakistani internet.'
  }
];

export default function TrustSecuritySection() {
  return (
    <section id="security" className="py-16 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-tech-circuit-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14 reveal-on-scroll reveal-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-limeLight text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Trust, Security & Reliability</span>
          </div>

          <ScrollTypewriterTitle
            as="h2"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight"
            prefix="Your School Data. "
            highlight="Your Control."
            highlightClass="text-brand-limeLight"
            cursorColor="bg-brand-lime"
          />

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Built with practical security controls, role separation, and reliable cloud backups so school leadership always stays in complete control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-lime/40 transition-all duration-300 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-teal/30 border border-brand-tealLight/30 text-brand-limeLight flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
