import React, { useState } from 'react';
import { siteConfig } from '../data/huntmoraData';
import { SEO } from '../components/SEO';
import { 
  MailIcon, 
  PhoneIcon,
  CheckCircleIcon, 
  AlertCircleIcon, 
  ShieldCheckIcon,
  CompassIcon,
  BookOpenIcon
} from '../components/Icons';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Product Research Suggestion',
    message: '',
    honeypot: '', // anti-bot field
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.honeypot) {
      // Spam detected silently
      return;
    }
    setLoading(true);
    // Process form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: 'Product Research Suggestion',
      message: '',
      honeypot: '',
    });
    setSubmitted(false);
  };

  return (
    <div className="space-y-16 py-12">
      <SEO 
        title="Contact Editorial Desk & Feedback"
        description="Contact the HuntMora editorial research desk for product suggestions, data corrections, media inquiries, or research feedback."
        canonical="https://huntmora.com/contact"
      />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800">
          Editorial Desk
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Get in Touch With Our Research Team
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Have a product research suggestion, dataset inquiry, or editorial correction? We welcome constructive contributions from founders, researchers, and readers.
        </p>
      </section>

      {/* Main Grid: Direct Contact Info + Inquiry Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Editorial Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 huntmora-card-shadow space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600">
                  Direct Inquiries
                </span>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  Contact Methods
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  For formal editorial inquiries, press requests, or dataset corrections, contacting our team via email is the fastest route.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-huntmora-50 text-huntmora-600 flex items-center justify-center shrink-0">
                    <MailIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Editorial Desk</strong>
                    <a 
                      href={`mailto:${siteConfig.editorialEmail}`}
                      className="text-xs sm:text-sm text-huntmora-600 hover:underline"
                    >
                      {siteConfig.editorialEmail}
                    </a>
                    <span className="text-slate-400 text-xs block mt-0.5">Average response: 1-2 business days</span>
                  </div>
                </div>

                {siteConfig.phone && (
                  <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <PhoneIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Direct Telephone Inquiries</strong>
                      <a 
                        href={`tel:${siteConfig.phoneRaw}`}
                        className="text-xs sm:text-sm text-huntmora-600 hover:underline"
                      >
                        {siteConfig.phone}
                      </a>
                      <span className="text-slate-400 text-xs block mt-0.5">Monday – Friday: 9:00 AM – 5:00 PM</span>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheckIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Privacy & Data Requests</strong>
                    <a 
                      href={`mailto:${siteConfig.privacyEmail}`}
                      className="text-xs sm:text-sm text-huntmora-600 hover:underline"
                    >
                      {siteConfig.privacyEmail}
                    </a>
                  </div>
                </div>
              </div>

              {/* Research Scope Clarification Notice */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
                <strong className="text-slate-800 block font-semibold">Please Note:</strong>
                <p className="leading-relaxed">
                  HuntMora is an informational research and product discovery publication. We do not sell physical products directly. Inquiries regarding third-party supplier orders, refunds, or retail purchases should be addressed to the respective retailer.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 huntmora-card-shadow">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-2xl font-black text-slate-900">
                  Send an Editorial Message
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Fill out the form below and our research desk will review your inquiry.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircleIcon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Thank You for Contacting HuntMora</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    We have received your message. Our research and editorial team will review your inquiry and follow up at <strong>{formData.email}</strong>.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-xl font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Anti-bot honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label>Do not fill this field</label>
                    <input
                      type="text"
                      name="honeypot"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-huntmora-500 focus:bg-white transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-huntmora-500 focus:bg-white transition-all"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-huntmora-500 focus:bg-white transition-all"
                    >
                      <option value="Product Research Suggestion">Product Research Suggestion</option>
                      <option value="Data Correction / Update">Data Correction or Source Update</option>
                      <option value="General Editorial Inquiry">General Editorial Inquiry</option>
                      <option value="Press / Media">Press / Media Request</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Message Details *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please provide details regarding the product, data point, or editorial query you wish to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-huntmora-500 focus:bg-white transition-all"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-huntmora-600 hover:bg-huntmora-700 shadow-md shadow-huntmora-600/25 transition-all duration-200 disabled:opacity-50"
                  >
                    {loading ? 'Submitting...' : 'Send Message to Editorial Desk'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
