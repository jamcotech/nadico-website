import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, PhoneCall, Send } from 'lucide-react';
import React, { useState } from 'react';
import ScrollTypewriterTitle from './ScrollTypewriterTitle.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import { trackEvent } from '../utils/analytics.js';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    org: '',
    name: '',
    city: 'Karachi',
    phone: '',
    email: '',
    studentCount: '250 - 500 Students',
    currentSystem: 'Paper Registers / Excel',
    demoDate: '',
    service: 'School Management ERP (The Readly)',
    message: '',
    website: '' // Honeypot anti-spam field
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const validateForm = () => {
    if (formData.website.trim() !== '') {
      return 'Invalid submission detected.';
    }
    if (!formData.org.trim() || formData.org.trim().length < 2) {
      return 'Please enter your School or Organization name.';
    }
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      return 'Please enter the Contact Person name.';
    }
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || cleanPhone.length < 10 || !/^\+?\d{10,15}$/.test(cleanPhone)) {
      return 'Please enter a valid 10-15 digit Phone / WhatsApp number (e.g. 03337221552).';
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return 'Please enter a valid email address or leave it blank.';
    }
    return '';
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (submitting || submitted) return;

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    try {
      const text = encodeURIComponent(
        `Hi JAMCO Technologies!\n\nI want to schedule a free live demonstration:\n` +
        `- School / Organization: ${formData.org.trim()}\n` +
        `- Contact Person: ${formData.name.trim()}\n` +
        `- City: ${formData.city}\n` +
        `- Phone / WhatsApp: ${formData.phone.trim()}\n` +
        `- Email: ${formData.email.trim() || 'N/A'}\n` +
        `- Solution: ${formData.service}\n` +
        `- Student Volume: ${formData.studentCount}\n` +
        `- Current System: ${formData.currentSystem}\n` +
        `- Preferred Demo Date: ${formData.demoDate || 'Flexible'}\n` +
        `- Notes: ${formData.message.trim() || 'None'}`
      );

      trackEvent('demo_form_submit', {
        solution: formData.service,
        city: formData.city,
        student_count: formData.studentCount
      });

      window.open(`https://wa.me/923337221552?text=${text}`, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
    } catch (err) {
      setErrorMsg('Unable to open WhatsApp automatically. Please call or message +92 333 722 1552 directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-slate-50 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="tech-box-texture tech-icons-bg-contact tech-transition-box rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200/90 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            {/* Contact Left Info Column */}
            <div className="lg:col-span-5 space-y-6 reveal-on-scroll reveal-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tealSoft text-brand-teal text-xs font-bold uppercase tracking-wider">
                <PhoneCall className="w-3.5 h-3.5" /> Direct Inquiries
              </div>

              <ScrollTypewriterTitle
                as="h2"
                className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 leading-tight"
                prefix="Ready to Upgrade to "
                highlight="JAMCO School ERP"
                highlightClass="teal-gradient-text"
                suffix="?"
              />

              <p className="text-slate-600 text-sm leading-relaxed">
                Schedule a personalized live screen demonstration tailored to your school, campus network, hospital, or retail business.
              </p>

              {/* Direct Contact List */}
              <div className="space-y-3.5 pt-2">
                <a href="tel:+923337221552" className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-teal flex items-center gap-4 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-brand-teal text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Direct Phone Consultation</div>
                    <div className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-brand-teal transition-colors">+92 333 722 1552</div>
                  </div>
                </a>

                <a href="https://wa.me/923337221552?text=Hello%20JAMCO%20Technologies,%20I%20would%20like%20to%20request%20a%20live%20demo%20and%20consultation." target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 hover:border-emerald-500 hover:shadow-md flex items-center gap-4 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-[0_4px_12px_rgba(37,211,102,0.35)]">
                    <WhatsAppIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-emerald-800 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span>Instant WhatsApp Chat</span>
                    </div>
                    <div className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">+92 333 722 1552</div>
                  </div>
                </a>

                <a href="mailto:info@jamco.pk" className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-teal flex items-center gap-4 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Official Email</div>
                    <div className="text-base font-bold text-slate-900 group-hover:text-brand-teal transition-colors">info@jamco.pk</div>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-teal" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Head Office</div>
                    <div className="text-sm font-bold text-slate-900">Karachi, Pakistan (Serving Nationwide)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Right Form Column */}
            <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 reveal-on-scroll reveal-right delay-150">
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-1.5">Book a Live 1-on-1 Demonstration</h3>
              <p className="text-xs text-slate-500 mb-6">Fill out your campus or organization details below to schedule your free live walkthrough.</p>

              <form id="demoForm" onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Anti-spam Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex="-1"
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="formOrg" className="block text-xs font-bold text-slate-700 mb-1">School / Organization Name *</label>
                    <input
                      type="text"
                      id="formOrg"
                      value={formData.org}
                      onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                      required
                      placeholder="e.g. The Readly Grammar School"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="formName" className="block text-xs font-bold text-slate-700 mb-1">Contact Person *</label>
                    <input
                      type="text"
                      id="formName"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="e.g. Muhammad Rehan"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="formPhone" className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      id="formPhone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      placeholder="03337221552 or +92..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="formEmail" className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      id="formEmail"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="principal@school.edu.pk"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="formCity" className="block text-xs font-bold text-slate-700 mb-1">City *</label>
                    <input
                      type="text"
                      id="formCity"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      required
                      placeholder="Karachi, Lahore, Islamabad..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="formStudents" className="block text-xs font-bold text-slate-700 mb-1">Number of Students</label>
                    <select
                      id="formStudents"
                      value={formData.studentCount}
                      onChange={(e) => setFormData({ ...formData, studentCount: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    >
                      <option value="Under 250 Students">Under 250 Students</option>
                      <option value="250 - 500 Students">250 - 500 Students</option>
                      <option value="500 - 1,000 Students">500 - 1,000 Students</option>
                      <option value="1,000+ Students / Multi-Campus">1,000+ / Multi-Campus</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="formDemoDate" className="block text-xs font-bold text-slate-700 mb-1">Preferred Demo Date</label>
                    <input
                      type="date"
                      id="formDemoDate"
                      value={formData.demoDate}
                      onChange={(e) => setFormData({ ...formData, demoDate: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="formService" className="block text-xs font-bold text-slate-700 mb-1">Solution of Interest *</label>
                    <select
                      id="formService"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    >
                      <option value="School Management ERP (The Readly)">School Management ERP (Flagship)</option>
                      <option value="Hospital Management System (HMS)">Hospital Management System (HMS)</option>
                      <option value="Inventory & POS Solutions">Inventory Management &amp; POS</option>
                      <option value="Website Design & Custom Web Software">Website Design &amp; Custom Web Development</option>
                      <option value="Digital Marketing & Lead Growth">Digital Marketing &amp; SEO</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="formCurrentSystem" className="block text-xs font-bold text-slate-700 mb-1">Current Management System</label>
                    <select
                      id="formCurrentSystem"
                      value={formData.currentSystem}
                      onChange={(e) => setFormData({ ...formData, currentSystem: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                    >
                      <option value="Paper Registers / Excel">Paper Registers / Excel</option>
                      <option value="Legacy Desktop Software">Legacy Desktop Software</option>
                      <option value="Other Cloud ERP">Other Cloud ERP</option>
                      <option value="New School Launch">New School Launch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="formMessage" className="block text-xs font-bold text-slate-700 mb-1">Additional Requirements</label>
                  <textarea
                    id="formMessage"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows="2"
                    placeholder="Tell us about your fee challans, biometric attendance, or custom requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:border-brand-teal focus:ring-1 focus:ring-brand-teal focus:outline-none transition-colors shadow-xs"
                  ></textarea>
                </div>

                {errorMsg && (
                  <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {submitted ? (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs space-y-2">
                    <div className="font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Demo request prepared! Our team is ready to assist you on WhatsApp (+92 333 722 1552).</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-brand-teal font-bold underline hover:text-brand-tealDark"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-tealDark disabled:opacity-60 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-button"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Scheduling...' : 'Schedule My Free Demo'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:opacity-95 disabled:opacity-60 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_4px_14px_rgba(37,211,102,0.35)]"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
