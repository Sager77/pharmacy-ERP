import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig, categories, products, guides, methodologyPillars } from '../data/huntmoraData';
import { ProductCard } from '../components/ProductCard';
import { ArticleCard } from '../components/ArticleCard';
import { SEO } from '../components/SEO';
import { 
  SearchIcon, 
  ArrowRightIcon, 
  ShieldCheckIcon, 
  ActivityIcon, 
  BookOpenIcon, 
  LayersIcon, 
  SparklesIcon,
  HomeIcon,
  LaptopIcon,
  LeafIcon,
  CompassIcon,
  ClockIcon,
  CheckCircleIcon
} from '../components/Icons';

export const HomePage = () => {
  // Feature all flagship evidence-based product reports
  const featuredProducts = products;
  // Select educational guides
  const latestGuides = guides;

  const getCategoryIcon = (iconName) => {
    switch(iconName) {
      case 'HomeIcon': return <HomeIcon className="w-6 h-6 text-huntmora-600" />;
      case 'ActivityIcon': return <ActivityIcon className="w-6 h-6 text-emerald-600" />;
      case 'SparklesIcon': return <SparklesIcon className="w-6 h-6 text-amber-500" />;
      case 'LaptopIcon': return <LaptopIcon className="w-6 h-6 text-blue-600" />;
      case 'LeafIcon': return <LeafIcon className="w-6 h-6 text-teal-600" />;
      case 'CompassIcon': return <CompassIcon className="w-6 h-6 text-indigo-600" />;
      default: return <LayersIcon className="w-6 h-6 text-huntmora-600" />;
    }
  };

  return (
    <div className="space-y-20 pb-20">
      <SEO 
        title="Discover Products. Understand the Opportunity."
        description="HuntMora is an independent product discovery publication helping digital entrepreneurs, ecommerce retailers, and product researchers investigate product viability, competition density, and consumer demand signals."
        canonical="https://huntmora.com/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-huntmora-50/60 via-white to-slate-50 pt-14 pb-20 lg:pt-24 lg:pb-32 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-huntmora-100/80 border border-huntmora-200 text-xs sm:text-sm font-semibold text-huntmora-800">
                <ShieldCheckIcon className="w-4 h-4 text-huntmora-600" />
                <span>Independent Ecommerce Product Research & Discovery</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
                Discover Products. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-huntmora-600 via-indigo-600 to-emerald-600">
                  Understand the Opportunity.
                </span>
              </h1>

              {/* Introduction */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                HuntMora provides rigorous, objective research reports on emerging consumer products. We analyze consumer demand signals, competitive saturation, unit economics, and operational feasibility so you can evaluate product ideas with evidence.
              </p>

              {/* Primary Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <Link
                  to="/products"
                  className="px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white bg-huntmora-600 hover:bg-huntmora-700 shadow-lg shadow-huntmora-600/25 transition-all hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <SearchIcon className="w-4 h-4" />
                  <span>Browse Product Reports</span>
                </Link>

                <Link
                  to="/guides"
                  className="px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition-all hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <BookOpenIcon className="w-4 h-4 text-huntmora-600" />
                  <span>Research Guides</span>
                </Link>

                <Link
                  to="/methodology"
                  className="px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Our Methodology →
                </Link>
              </div>

              {/* Trust Metric Badges */}
              <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-200/60 max-w-xl mx-auto lg:mx-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <ShieldCheckIcon className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-900">100% Editorial</span>
                    <span className="text-[11px] text-slate-500">Zero Sponsored Bias</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-huntmora-100 flex items-center justify-center text-huntmora-600 shrink-0">
                    <LayersIcon className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-900">Multi-Channel</span>
                    <span className="text-[11px] text-slate-500">Demand & Supply Signals</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                  <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                    <ClockIcon className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-900">Documented</span>
                    <span className="text-[11px] text-slate-500">Dated & Sourced Facts</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card / Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -top-6 -left-6 w-64 h-64 bg-huntmora-400/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl -z-10"></div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600">
                        Methodology at a Glance
                      </span>
                      <h3 className="text-lg font-black text-slate-900">How HuntMora Evaluates</h3>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                      Objective
                    </span>
                  </div>

                  <div className="space-y-4 text-sm">
                    {methodologyPillars.map((p) => (
                      <div key={p.step} className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-lg bg-huntmora-50 text-huntmora-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {p.step}
                        </span>
                        <div>
                          <strong className="text-slate-900 block font-semibold">{p.title}</strong>
                          <p className="text-xs text-slate-500 leading-relaxed">{p.description.substring(0, 110)}...</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/methodology"
                      className="w-full py-3 px-4 rounded-xl text-xs font-bold text-center text-huntmora-700 bg-huntmora-50 hover:bg-huntmora-100 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Read Complete Evaluation Methodology</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RESEARCH CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600">
              Browse by Industry Sector
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Product Research Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-huntmora-600 hover:text-huntmora-700"
          >
            <span>View All Categories</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categories/${cat.slug}`}
              className="p-6 rounded-2xl bg-white border border-slate-200/80 huntmora-card-shadow hover:border-huntmora-300 transition-all group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {getCategoryIcon(cat.icon)}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    {cat.badge}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-huntmora-600 transition-colors">
                    {cat.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-huntmora-600">
                <span>Explore Reports</span>
                <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCT REPORTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              In-Depth Analysis
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              Featured Product Research Reports
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Each report examines verified specifications, audience use cases, demand evidence, unit economics, and operational risks.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-huntmora-600 hover:text-huntmora-700 shrink-0"
          >
            <span>All Products ({products.length})</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. LATEST EDUCATIONAL GUIDES */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600">
                Knowledge & Frameworks
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                Latest Product Research Guides
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Actionable step-by-step methodologies on unit economics, review mining, and competitor benchmarking.
              </p>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-huntmora-600 hover:text-huntmora-700 shrink-0"
            >
              <span>View All Guides ({guides.length})</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestGuides.map((guide) => (
              <ArticleCard key={guide.id} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESEARCH LIMITATIONS & DATA FRESHNESS NOTE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>Important Notice Regarding Research Limitations & Commercial Data</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-800/90 leading-relaxed">
            Product research reports published by HuntMora are strictly informational. While our research team verifies physical specifications, benchmarks public retail prices, and audits search trends from public datasets, market conditions fluctuate. Supplier pricing, component availability, advertising costs, and customer demand can change without notice. A product being analyzed on HuntMora does not guarantee sales volume, commercial profitability, or business success. We encourage every founder to validate sample quality firsthand.
          </p>
        </div>
      </section>

      {/* 6. ABOUT PREVIEW & EDITORIAL MISSION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-huntmora-900 text-huntmora-300 border border-huntmora-800">
              About HuntMora
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              An Independent Publication Dedicated to Ecommerce Clarity
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We started HuntMora with a simple conviction: digital entrepreneurs deserve objective, evidence-based research rather than hyped claims of guaranteed winning products. We evaluate products on true unit economics, real physical logistics, and measurable demand.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/about"
              className="px-6 py-3 rounded-xl text-sm font-bold bg-white text-slate-900 hover:bg-slate-100 transition-colors"
            >
              Learn About Our Standards
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl text-sm font-bold bg-slate-800 text-white hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              Contact Editorial Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
