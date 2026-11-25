import React from 'react';
import { Link } from 'react-router-dom';
import { methodologyPillars, editorialValues } from '../data/huntmoraData';
import { SEO } from '../components/SEO';
import { 
  ShieldCheckIcon, 
  TrendingUpIcon, 
  ScaleIcon, 
  CheckCircleIcon, 
  AlertCircleIcon, 
  ClockIcon, 
  SparklesIcon, 
  ActivityIcon,
  LayersIcon,
  ArrowRightIcon
} from '../components/Icons';

export const MethodologyPage = () => {
  return (
    <div className="py-12 space-y-16">
      <SEO 
        title="Research Methodology & Editorial Evaluation Framework"
        description="Learn how HuntMora evaluates ecommerce products across consumer demand signals, competitor saturation, landed unit economics, and logistical feasibility."
        canonical="https://huntmora.com/methodology"
      />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800">
          Research Standards
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          How HuntMora Evaluates Products
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          A transparent, reproducible research framework designed to cut through ecommerce hype and evaluate products using verifiable market evidence.
        </p>
      </section>

      {/* The 4 Core Research Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            The 4-Pillar Evaluation Framework
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Every published product report must pass rigorous examination across each of these four dimensions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {methodologyPillars.map((pillar) => (
            <div 
              key={pillar.step} 
              className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 huntmora-card-shadow space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-huntmora-50 text-huntmora-700 font-black text-base flex items-center justify-center">
                  {pillar.step}
                </span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Evaluation Stage
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                {pillar.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {pillar.description}
              </p>

              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Key Primary Indicators:
                </span>
                <div className="flex flex-wrap gap-2">
                  {pillar.metrics.map((metric, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Principles */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600">
              Integrity First
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Core Editorial Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {editorialValues.map((val, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/80 huntmora-card-shadow space-y-3">
                <div className="w-10 h-10 rounded-xl bg-huntmora-50 text-huntmora-600 flex items-center justify-center">
                  <ShieldCheckIcon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{val.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Selection & Verification Criteria */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight text-center">
            How We Source and Verify Data
          </h2>

          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              <strong>1. Public Marketplace & Search Trends:</strong> We examine multi-year Google Trends trajectory, keyword search velocity on major marketplaces, and discussion intensity across Reddit, enthusiast forums, and customer review sections.
            </p>
            <p>
              <strong>2. Wholesale Supplier Verification:</strong> We review supplier quotations and bill of materials (BOM) estimates across verified international trade directories (Alibaba, Global Sources, 1688) to determine baseline manufacturing costs at 500 to 1,000 unit minimum order quantities.
            </p>
            <p>
              <strong>3. Regulatory & Safety Screening:</strong> For electronic, cosmetic, food-contact, or battery-operated items, we identify mandatory regulatory standards (e.g. FDA 21 CFR food safety, LFGB European standards, UN38.3 lithium battery transport testing).
            </p>
            <p>
              <strong>4. Peer Review & Updates:</strong> Products are re-evaluated periodically to update pricing ranges and incorporate new competitive entries. All updates include timestamped modification records.
            </p>
          </div>
        </div>
      </section>

      {/* Mandatory Limitations Statement */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <AlertCircleIcon className="w-5 h-5 text-amber-600" />
            <span>Explicit Limitations of Product Research</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
            Market research provides historical and current observational signals; it cannot predict future commercial performance with certainty. Wholesale costs vary based on currency fluctuations, raw material commodities, and supplier negotiations. Consumer demand is subject to macroeconomic shifts and unpredictable competitive entries. A product listed on HuntMora is an object of research, not an investment endorsement or a guarantee of commercial profitability.
          </p>
        </div>
      </section>
    </div>
  );
};
