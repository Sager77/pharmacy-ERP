import React from 'react';
import { Link } from 'react-router-dom';
import { categories, products } from '../data/huntmoraData';
import { SEO } from '../components/SEO';
import { 
  ArrowRightIcon, 
  HomeIcon, 
  ActivityIcon, 
  SparklesIcon, 
  LaptopIcon, 
  LeafIcon, 
  CompassIcon, 
  LayersIcon,
  ShieldCheckIcon,
  AlertCircleIcon
} from '../components/Icons';

export const CategoriesPage = () => {
  const getCategoryIcon = (iconName) => {
    switch(iconName) {
      case 'HomeIcon': return <HomeIcon className="w-7 h-7 text-huntmora-600" />;
      case 'ActivityIcon': return <ActivityIcon className="w-7 h-7 text-emerald-600" />;
      case 'SparklesIcon': return <SparklesIcon className="w-7 h-7 text-amber-500" />;
      case 'LaptopIcon': return <LaptopIcon className="w-7 h-7 text-blue-600" />;
      case 'LeafIcon': return <LeafIcon className="w-7 h-7 text-teal-600" />;
      case 'CompassIcon': return <CompassIcon className="w-7 h-7 text-indigo-600" />;
      default: return <LayersIcon className="w-7 h-7 text-huntmora-600" />;
    }
  };

  return (
    <div className="space-y-12 py-12">
      <SEO 
        title="Product Research Categories"
        description="Explore ecommerce market research categories covering smart home tech, active recovery, kitchen innovations, workspace ergonomics, zero waste, and travel utility."
        canonical="https://huntmora.com/categories"
      />

      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800">
          Industry Sectors
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Product Research Categories
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Structured category dossiers analyzing consumer trends, competitive density, regulatory standards, and supply chain dynamics across distinct market niches.
        </p>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const catProductsCount = products.filter(p => p.category === cat.id).length;
            return (
              <div 
                key={cat.id} 
                className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 huntmora-card-shadow flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                      {getCategoryIcon(cat.icon)}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-huntmora-50 text-huntmora-700">
                      {catProductsCount} Reports
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      {cat.badge}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                      {cat.name}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                    <div className="space-y-1">
                      <strong className="text-slate-800 font-semibold block">Market Context:</strong>
                      <p className="text-slate-500 leading-relaxed">{cat.marketContext}</p>
                    </div>

                    <div className="space-y-1 pt-1">
                      <strong className="text-rose-700 font-semibold block">Primary Category Risks:</strong>
                      <p className="text-slate-500 leading-relaxed">{cat.keyRisks}</p>
                    </div>
                  </div>
                </div>

                <Link
                  to={`/categories/${cat.slug}`}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold text-center text-white bg-huntmora-600 hover:bg-huntmora-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Explore {cat.name}</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
