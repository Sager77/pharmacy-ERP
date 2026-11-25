import React, { useState, useMemo } from 'react';
import { guides } from '../data/huntmoraData';
import { ArticleCard } from '../components/ArticleCard';
import { SEO } from '../components/SEO';
import { SearchIcon, XIcon, BookOpenIcon, FilterIcon } from '../components/Icons';

export const GuidesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const guideCategories = [
    { id: 'all', label: 'All Guides' },
    { id: 'frameworks', label: 'Research Frameworks' },
    { id: 'demand-analysis', label: 'Demand Analysis' },
    { id: 'unit-economics', label: 'Unit Economics' },
    { id: 'logistics', label: 'Logistics & Operations' },
  ];

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) => {
      const matchesCategory = selectedCategory === 'all' || guide.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !query ||
        guide.title.toLowerCase().includes(query) ||
        guide.subtitle.toLowerCase().includes(query) ||
        guide.summary.toLowerCase().includes(query) ||
        guide.categoryLabel.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-12 py-12">
      <SEO 
        title="Educational Guides & Research Frameworks"
        description="Master ecommerce product research with practical guides on unit economic modeling, review mining, supplier validation, and competitive benchmarking."
        canonical="https://huntmora.com/guides"
      />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800">
          Educational Center
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Product Research Guides & Frameworks
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Step-by-step methodologies to help digital sellers, dropshippers, and entrepreneurs evaluate market demand, calculate true landed costs, and avoid common product traps.
        </p>
      </section>

      {/* Filters & Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 huntmora-card-shadow space-y-4">
          <div className="relative w-full">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides by topic, framework, unit economics, or logistics..."
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-huntmora-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <XIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            {guideCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-huntmora-600 text-white shadow-sm shadow-huntmora-600/25'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-2">
          <span>Showing <strong>{filteredGuides.length}</strong> educational guides</span>
          {(selectedCategory !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-huntmora-600 hover:underline font-semibold"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Guides Grid */}
        {filteredGuides.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map((guide) => (
              <ArticleCard key={guide.id} guide={guide} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-3">
            <h3 className="text-base font-bold text-slate-800">No Guides Found</h3>
            <p className="text-xs text-slate-500">
              No articles match your search criteria. Try a different search term.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
