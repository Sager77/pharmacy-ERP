import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { categories, products } from '../data/huntmoraData';
import { ProductCard } from '../components/ProductCard';
import { SEO } from '../components/SEO';
import { 
  SearchIcon, 
  XIcon, 
  AlertCircleIcon, 
  FilterIcon,
  LayersIcon,
  HomeIcon,
  ActivityIcon,
  SparklesIcon,
  LaptopIcon,
  LeafIcon,
  CompassIcon,
  ArrowRightIcon
} from '../components/Icons';

export const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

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

  // Filtered products calculation
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category match
      const matchesCategory = 
        selectedCategory === 'all' || 
        selectedCategory === 'all-products' || 
        product.category === selectedCategory;

      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !query || 
        product.name.toLowerCase().includes(query) || 
        product.shortDescription.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.targetAudience.some(a => a.toLowerCase().includes(query)) ||
        product.keyFeatures.some(f => f.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-12 py-12">
      <SEO 
        title="Product Research Database"
        description="Browse objective ecommerce product research reports with verified specifications, audience profiling, unit economics, demand evidence, and competitor benchmarking."
        canonical="https://huntmora.com/products"
      />

      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800">
          Research Database
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Ecommerce Product Research Reports
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Comprehensive, evidence-based research dossiers investigating market demand signals, competitor saturation, unit economics, and operational risks.
        </p>

        {/* Informational Notice */}
        <div className="inline-flex items-center gap-2 p-3 sm:px-5 rounded-2xl bg-slate-100/90 border border-slate-200 text-xs sm:text-sm text-slate-700 max-w-2xl text-left sm:text-center">
          <AlertCircleIcon className="w-4 h-4 text-huntmora-600 shrink-0" />
          <span>
            <strong>Editorial Standard:</strong> Every report features independent market analysis and disclosed data limitations. No sponsored rankings.
          </span>
        </div>
      </section>

      {/* Filter and Search Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 huntmora-card-shadow space-y-4">
          {/* Search Input */}
          <div className="relative w-full">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by keyword, target audience, material, or feature..."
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

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-huntmora-600 text-white shadow-sm shadow-huntmora-600/25'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-huntmora-600 text-white shadow-sm shadow-huntmora-600/25'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
            <button
              onClick={() => setSelectedCategory('all-products')}
              className={`px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all-products'
                  ? 'bg-huntmora-600 text-white shadow-sm shadow-huntmora-600/25'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Products ({products.length})
            </button>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-2">
          {selectedCategory === 'all' && !searchQuery ? (
            <span>Showing <strong>{categories.length}</strong> research categories ({products.length} total product reports)</span>
          ) : (
            <span>Showing <strong>{filteredProducts.length}</strong> research reports</span>
          )}
          {(selectedCategory !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-huntmora-600 hover:underline font-semibold"
            >
              Back to All Categories
            </button>
          )}
        </div>

        {/* Content Section: Category Cards OR Product Grid */}
        {selectedCategory === 'all' && !searchQuery ? (
          /* When 'All Categories' is selected: Show Category Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const catProducts = products.filter(p => p.category === cat.id);
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 huntmora-card-shadow hover:border-huntmora-300 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-huntmora-50 text-huntmora-700">
                        {catProducts.length} Reports
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        {cat.badge}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-huntmora-600 transition-colors mt-0.5">
                        {cat.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-3">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedCategory(cat.id)}
                      className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-huntmora-600 hover:bg-huntmora-700 shadow-sm shadow-huntmora-600/20 transition-colors text-center"
                    >
                      Browse {catProducts.length} Products
                    </button>
                    <Link
                      to={`/categories/${cat.slug}`}
                      className="py-2.5 px-3 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1"
                      title="View Category Dossier"
                    >
                      <span>Dossier</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : filteredProducts.length > 0 ? (
          /* When a specific category or 'All Products' or Search is active: Show Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty state for search */
          <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <SearchIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No Product Reports Found</h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              We couldn't find any product reports matching "{searchQuery}". Try searching for broader terms or reset category filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-huntmora-600 text-white text-xs font-bold hover:bg-huntmora-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
