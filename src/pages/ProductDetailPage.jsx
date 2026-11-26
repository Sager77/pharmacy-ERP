import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { products } from '../data/huntmoraData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEO } from '../components/SEO';
import { ProductCard } from '../components/ProductCard';
import { 
  ClockIcon, 
  ShieldCheckIcon, 
  ExternalLinkIcon, 
  AlertCircleIcon, 
  TrendingUpIcon, 
  ScaleIcon, 
  CheckCircleIcon,
  TagIcon,
  LayersIcon,
  ArrowRightIcon,
  BarChartIcon
} from '../components/Icons';

export const ProductDetailPage = () => {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  // Related products from other categories
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const breadcrumbItems = [
    { label: 'Product Research', to: '/products' },
    { label: product.categoryLabel, to: `/categories/${product.category}` },
    { label: product.name }
  ];

  return (
    <div className="py-8 lg:py-12 space-y-12">
      <SEO 
        title={`${product.name} — Evidence-Based Research & Feasibility Report`}
        description={product.shortDescription}
        canonical={`https://huntmora.com/products/${product.slug}`}
        image={product.image}
      />

      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Section */}
        <header className="space-y-4 pb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
            <Link
              to={`/categories/${product.category}`}
              className="inline-block px-3 py-1 rounded-full font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800 hover:bg-huntmora-200 transition-colors"
            >
              {product.categoryLabel}
            </Link>
            <span className="text-slate-400">•</span>
            <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
              <ClockIcon className="w-3.5 h-3.5 text-huntmora-600" />
              <span>Last Verified: <strong>{product.lastVerifiedAt || product.updatedAt}</strong></span>
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-600 font-medium">
              By {product.author}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {product.name}
          </h1>

          <p className="text-base sm:text-xl text-slate-600 max-w-4xl leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Research Metadata & Evidence Tier Bar */}
          <div className="mt-4 p-4 rounded-2xl bg-slate-100/90 border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-700">
              <div>
                <span className="text-slate-400 block uppercase font-bold text-[10px]">Research Geography</span>
                <span className="font-semibold">{product.researchGeography || "United States & Canada (Primary Market)"}</span>
              </div>
              <div className="border-l border-slate-300 pl-4 sm:pl-6">
                <span className="text-slate-400 block uppercase font-bold text-[10px]">Currency Benchmark</span>
                <span className="font-semibold">{product.currency || "USD ($)"}</span>
              </div>
              <div className="border-l border-slate-300 pl-4 sm:pl-6">
                <span className="text-slate-400 block uppercase font-bold text-[10px]">Publication Date</span>
                <span className="font-semibold">{product.publishedAt}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100/80 border border-amber-300 text-amber-900 font-semibold text-[11px]">
                <AlertCircleIcon className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                <span>Volatility Warning: Checked Nov 2026 (Subject to Market Fluctuation)</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 font-bold shrink-0">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-700" />
                <span>Evidence-Based Report</span>
              </div>
            </div>
          </div>
        </header>

        {/* Evidence Classification Banner */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-2">
          <strong className="text-slate-800 font-bold block uppercase tracking-wider text-[11px]">
            Data Verification Standards Applied to This Dossier:
          </strong>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase shrink-0">Verified</span>
              <span className="text-[11px]">Checked against technical datasheets, lab tests, or regulatory rules.</span>
            </div>
            <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 uppercase shrink-0">Observed</span>
              <span className="text-[11px]">Checked directly on active marketplace competitor listings.</span>
            </div>
            <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 uppercase shrink-0">Estimated</span>
              <span className="text-[11px]">Calculated from BOM and shipping models with stated assumptions.</span>
            </div>
            <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 uppercase shrink-0">Editorial</span>
              <span className="text-[11px]">Strategic analysis, differentiation angles, and validation guidance.</span>
            </div>
          </div>
        </div>

        {/* Visual Showcase & Executive Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-md">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 sm:h-96 object-cover object-center"
            />
            <div className="p-4 bg-slate-50 border-t border-slate-200/80 text-xs text-slate-500 flex items-center justify-between">
              <span>Representative Product Visual</span>
              <span className="font-semibold text-huntmora-600">Category Dossier</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheckIcon className="w-5 h-5 text-huntmora-600" />
                  <span>Problem Solved & Product Overview</span>
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                  Verified Problem
                </span>
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.overview}
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Target Retail Price Range [Observed]
                </span>
                <p className="text-sm font-bold text-slate-900 leading-snug">
                  {product.pricingContext}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Research Status
                </span>
                <p className="text-sm font-bold text-emerald-600 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Multi-Factor Evidenced
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1: Target Audience & Practical Use Cases */}
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <TagIcon className="w-6 h-6 text-huntmora-600" />
              <span>Target Audience & Practical Use Cases</span>
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">
              Editorial Analysis
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-4">
              <h3 className="text-base font-bold text-slate-900">Primary Customer Profiles</h3>
              <ul className="space-y-3">
                {product.targetAudience.map((audience, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-4">
              <h3 className="text-base font-bold text-slate-900">Demonstrated Use Cases</h3>
              <ul className="space-y-3">
                {product.useCases.map((useCase, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                    <span className="w-4 h-4 rounded-full bg-huntmora-100 text-huntmora-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: Features & Verified Specifications */}
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <LayersIcon className="w-6 h-6 text-huntmora-600" />
              <span>Core Features & Verified Specifications</span>
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
              Verified Specifications
            </span>
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-3">
              <h3 className="text-base font-bold text-slate-900 mb-2">Key Functional Capabilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.keyFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-huntmora-500 shrink-0 mt-2"></span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 overflow-hidden bg-white shadow-sm">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 font-bold text-sm text-slate-900 flex items-center justify-between">
                <span>Technical Specifications & Regulatory Baseline</span>
                <span className="text-[11px] font-semibold text-slate-500">Benchmark Data</span>
              </div>
              <div className="divide-y divide-slate-100">
                {Object.entries(product.specifications).map(([specKey, specVal]) => (
                  <div key={specKey} className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
                    <span className="font-semibold text-slate-700 sm:col-span-1">{specKey}</span>
                    <span className="text-slate-600 sm:col-span-2">{specVal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Genuine Competitor Benchmark Table */}
        <section className="space-y-6 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600 block">
                Direct Marketplace Benchmarks
              </span>
              <h2 className="text-2xl font-bold text-slate-900">
                Genuine Competitor Listings & Source Links [Observed]
              </h2>
            </div>
            <span className="self-start sm:self-auto px-2.5 py-1 rounded text-xs font-bold bg-blue-100 text-blue-800">
              Live Listing Audits
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-4">Competitor / Product Name</th>
                  <th className="p-4">Marketplace / Seller</th>
                  <th className="p-4">Variant & Checked Price</th>
                  <th className="p-4">Date Checked</th>
                  <th className="p-4">Key Distinctions / Drawbacks</th>
                  <th className="p-4 text-right">Listing Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {product.competitorListings && product.competitorListings.map((comp, i) => (
                  <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-bold text-slate-900">
                      {comp.name}
                    </td>
                    <td className="p-4 text-slate-600">
                      <span className="font-medium text-slate-800">{comp.marketplace}</span>
                      <span className="block text-[11px] text-slate-400">{comp.sellerOrBrand}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-emerald-700">{comp.displayedPrice}</span>
                      <span className="block text-[11px] text-slate-500">{comp.variant}</span>
                    </td>
                    <td className="p-4 text-slate-500 whitespace-nowrap">
                      {comp.dateChecked}
                    </td>
                    <td className="p-4 text-slate-600 max-w-xs leading-relaxed text-xs">
                      {comp.keyDifferences}
                    </td>
                    <td className="p-4 text-right whitespace-nowrap">
                      <a
                        href={comp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-huntmora-50 text-huntmora-700 hover:bg-huntmora-100 font-semibold text-xs transition-colors"
                      >
                        <span>View Source</span>
                        <ExternalLinkIcon className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-400 italic">
            * Note: Competitor prices, stock status, and listings were verified on the dates indicated. Marketplace prices fluctuate according to promotional cycles and algorithmic pricing.
          </p>
        </section>

        {/* Section 4: Landed Cost & Unit Economics Model */}
        {product.unitEconomicsModel && (
          <section className="space-y-6 pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600 block">
                  Financial Feasibility Modeling
                </span>
                <h2 className="text-2xl font-bold text-slate-900">
                  Landed Cost & Margin Breakdown [Estimated]
                </h2>
              </div>
              <span className="self-start sm:self-auto px-2.5 py-1 rounded text-xs font-bold bg-purple-100 text-purple-800">
                Modeled Assumptions
              </span>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">Target Consumer Retail Price</span>
                  <span className="text-3xl font-black text-white">${product.unitEconomicsModel.targetRetailPrice.toFixed(2)} USD</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">Estimated Landed Cost</span>
                  <span className="text-2xl font-bold text-huntmora-300">${product.unitEconomicsModel.totalLandedCost.toFixed(2)} USD</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">Pre-Ad Gross Contribution</span>
                  <span className="text-2xl font-bold text-emerald-400">${product.unitEconomicsModel.operatingMarginPreAd.toFixed(2)} USD</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">Max Allowable CAC (Break-even)</span>
                  <span className="text-2xl font-bold text-amber-400">${product.unitEconomicsModel.maxAllowableCAC.toFixed(2)} USD</span>
                </div>
              </div>

              {/* Step-by-Step Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
                    <tr>
                      <th className="pb-3">Cost Item</th>
                      <th className="pb-3">Estimated Cost</th>
                      <th className="pb-3">% of Retail</th>
                      <th className="pb-3">Stated Calculation Assumptions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-slate-300">
                    {product.unitEconomicsModel.breakdown.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td className="py-2.5 font-medium text-white">{row.item}</td>
                        <td className="py-2.5 font-bold text-slate-200">${row.cost.toFixed(2)}</td>
                        <td className="py-2.5 text-slate-400">{((row.cost / product.unitEconomicsModel.targetRetailPrice) * 100).toFixed(1)}%</td>
                        <td className="py-2.5 text-xs text-slate-400">{row.assumption}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 leading-relaxed space-y-1">
                <p>
                  <strong>Calculation Methodology:</strong> Total delivered cost includes warehouse pick/pack, ground parcel transit, merchant gateway processing (2.9% + $0.30), and a mandatory 5% reserve fund for customer returns and transit breakage.
                </p>
                <p className="text-amber-300/80">
                  * Notice: Estimated figures do not constitute a financial guarantee. Actual manufacturing costs depend on factory negotiations and freight market conditions.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Section 5: Potential Opportunities vs. Risks & Challenges */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/60 border border-emerald-200/80 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-emerald-950 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span>Potential Differentiation Opportunities</span>
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-200 text-emerald-900 uppercase">
                Editorial
              </span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-emerald-900/90">
              {product.potentialOpportunities.map((opp, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-rose-50/60 border border-rose-200/80 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-rose-950 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span>Operational Risks & Limitations</span>
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-200 text-rose-900 uppercase">
                Verified Risks
              </span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-rose-900/90">
              {product.risksAndChallenges.map((risk, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-bold text-rose-600">!</span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 6: Research Conclusion & Go/No-Go Testing Advice */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              Research Conclusion & Practical Testing Recommendations [Editorial Analysis]
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">
              Recommendation
            </span>
          </div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {product.researchConclusion}
          </p>
        </section>

        {/* Section 7: Source Citations & References */}
        <section className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Research Sources & Verified Citations
          </h3>
          <ul className="divide-y divide-slate-200/60 text-xs">
            {product.sources.map((src, i) => (
              <li key={i} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <strong className="text-slate-800">{src.title}</strong>
                  <span className="text-slate-500 ml-2">({src.publisher})</span>
                </div>
                <div className="flex items-center gap-3 text-slate-400">
                  <span>Accessed: {src.accessedAt}</span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-huntmora-600 hover:text-huntmora-700 font-semibold inline-flex items-center gap-1"
                  >
                    <span>Reference Link</span>
                    <ExternalLinkIcon className="w-3 h-3" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 8: Disclosed Data Limitations */}
        <div className="p-4 sm:p-6 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-2">
          <div className="flex items-center gap-2 font-bold">
            <AlertCircleIcon className="w-4 h-4 text-amber-600" />
            <span>Explicit Data Limitations & Information Notice</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-amber-800/90 pl-1">
            {product.dataLimitations.map((lim, i) => (
              <li key={i}>{lim}</li>
            ))}
            <li>Prices, availability, shipping fees, and marketplace listings fluctuate over time and may differ across geographical regions.</li>
          </ul>
        </div>

        {/* Section 9: Related Research Reports */}
        <section className="space-y-6 pt-6 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Related Product Research Reports
            </h2>
            <Link to="/products" className="text-xs font-bold text-huntmora-600 hover:underline">
              View All Database
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
