import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig, editorialValues } from '../data/huntmoraData';
import { SEO } from '../components/SEO';
import { 
  ShieldCheckIcon, 
  CheckCircleIcon, 
  ArrowRightIcon, 
  MailIcon,
  CompassIcon,
  BookOpenIcon
} from '../components/Icons';

export const AboutPage = () => {
  return (
    <div className="space-y-16 py-12">
      <SEO 
        title="About HuntMora — Independent Product Discovery & Research"
        description="Learn about HuntMora's mission to provide digital entrepreneurs, online retailers, and researchers with objective, data-backed product research."
        canonical="https://huntmora.com/about"
      />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800">
          About HuntMora
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Objective Product Discovery for Digital Sellers
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          HuntMora was founded to replace exaggerated marketing claims and viral social hype with rigorous, evidence-based ecommerce product research.
        </p>
      </section>

      {/* Main Story & Purpose */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Mission: Democratizing Evidence-Based Product Research
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                In the modern ecommerce ecosystem, aspiring entrepreneurs are bombarded with promises of "instant winning products" and "guaranteed six-figure stores." In reality, over 90% of new product launches fail because founders commit capital to items with unverified demand, crowded competition, or unviable unit economics.
              </p>
              <p>
                HuntMora exists to bridge this information gap. We operate as an independent research publication providing detailed market dossiers across emerging consumer goods. We analyze consumer search patterns, benchmark competitor pricing, model true landed margins, and evaluate physical shipping constraints.
              </p>
              <p>
                We do not sell physical products, we do not operate secret wholesale supply rings, and we do not accept sponsored fees to artificially inflate product ratings.
              </p>
            </div>

            {/* Mission Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-huntmora-50 to-indigo-50 border border-huntmora-200/80 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-huntmora-700">
                Core Editorial Pledge
              </span>
              <p className="text-base sm:text-lg font-bold text-slate-900 italic">
                “To help entrepreneurs discover products, understand market context, and make better-informed decisions based on transparent evidence.”
              </p>
            </div>
          </div>

          {/* Highlights Box */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-slate-200/80 huntmora-card-shadow space-y-6">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              Who We Serve
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircleIcon className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm font-semibold text-slate-900 block">Ecommerce Entrepreneurs</strong>
                  <p className="text-xs text-slate-500">Founders seeking viable product ideas backed by real demand signals.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-huntmora-100 text-huntmora-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircleIcon className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm font-semibold text-slate-900 block">Independent Retailers</strong>
                  <p className="text-xs text-slate-500">Brands seeking unaddressed feature gaps to differentiate from generic marketplace sellers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircleIcon className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm font-semibold text-slate-900 block">Product Researchers</strong>
                  <p className="text-xs text-slate-500">Analysts tracking consumer product category trends, regulatory shifts, and unit economics.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Link
                to="/products"
                className="w-full py-3 px-4 rounded-xl text-xs font-bold text-center text-white bg-huntmora-600 hover:bg-huntmora-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Explore the Product Database</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Principles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Our Research Ethics
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {editorialValues.map((val, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/80 huntmora-card-shadow space-y-3">
              <h3 className="text-base font-bold text-slate-900">{val.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Contact Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Have an Editorial Inquiry or Correction?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              We welcome constructive feedback, market data submissions, and correction requests from industry researchers and founders.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors shrink-0"
          >
            Contact Editorial Desk
          </Link>
        </div>
      </section>
    </div>
  );
};
