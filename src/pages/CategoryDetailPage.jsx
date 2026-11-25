import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { categories, products } from '../data/huntmoraData';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEO } from '../components/SEO';
import { 
  ArrowLeftIcon, 
  LayersIcon, 
  HomeIcon, 
  ActivityIcon, 
  SparklesIcon, 
  LaptopIcon, 
  LeafIcon, 
  CompassIcon 
} from '../components/Icons';

export const CategoryDetailPage = () => {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug || c.id === slug);

  if (!category) {
    return <Navigate to="/categories" replace />;
  }

  const catProducts = products.filter((p) => p.category === category.id);

  const getCategoryIcon = (iconName) => {
    switch(iconName) {
      case 'HomeIcon': return <HomeIcon className="w-8 h-8 text-huntmora-600" />;
      case 'ActivityIcon': return <ActivityIcon className="w-8 h-8 text-emerald-600" />;
      case 'SparklesIcon': return <SparklesIcon className="w-8 h-8 text-amber-500" />;
      case 'LaptopIcon': return <LaptopIcon className="w-8 h-8 text-blue-600" />;
      case 'LeafIcon': return <LeafIcon className="w-8 h-8 text-teal-600" />;
      case 'CompassIcon': return <CompassIcon className="w-8 h-8 text-indigo-600" />;
      default: return <LayersIcon className="w-8 h-8 text-huntmora-600" />;
    }
  };

  const breadcrumbItems = [
    { label: 'Categories', to: '/categories' },
    { label: category.name }
  ];

  return (
    <div className="py-8 lg:py-12 space-y-12">
      <SEO 
        title={`${category.name} — Market Research & Product Reports`}
        description={category.description}
        canonical={`https://huntmora.com/categories/${category.slug}`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              {getCategoryIcon(category.icon)}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600 block">
                {category.badge} Sector Dossier
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1">
                {category.name}
              </h1>
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-4xl">
            {category.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-slate-50 space-y-1">
              <strong className="text-slate-900 font-bold block">Market Growth Dynamics</strong>
              <p className="text-slate-600 leading-relaxed">{category.marketContext}</p>
            </div>
            <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 space-y-1">
              <strong className="text-rose-900 font-bold block">Sector Risk Factors</strong>
              <p className="text-rose-800/90 leading-relaxed">{category.keyRisks}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Published Products in Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Published Research Reports in This Category ({catProducts.length})
          </h2>
          <Link to="/categories" className="inline-flex items-center gap-1.5 text-xs font-bold text-huntmora-600 hover:underline">
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>All Categories</span>
          </Link>
        </div>

        {catProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {catProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <p className="text-sm text-slate-500">
              No product reports are currently published in this category.
            </p>
            <Link to="/products" className="text-xs font-bold text-huntmora-600 hover:underline">
              Browse full product database
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};
