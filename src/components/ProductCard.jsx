import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, FileTextIcon, ClockIcon } from './Icons';

export const ProductCard = ({ product }) => {
  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden huntmora-card-shadow transition-all duration-300 flex flex-col group hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80';
          }}
        />
        
        {/* Category Badge (Top Left) */}
        <div className="absolute top-3 left-3">
          <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-huntmora-700 shadow-sm backdrop-blur-sm">
            {product.categoryLabel}
          </span>
        </div>

        {/* Research Date Badge (Bottom Right to prevent collision with long category titles) */}
        <div className="absolute bottom-3 right-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900/85 text-white shadow-sm backdrop-blur-sm">
            <ClockIcon className="w-3 h-3 text-huntmora-300" />
            <span>Updated {product.updatedAt}</span>
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 group-hover:text-huntmora-600 transition-colors line-clamp-1">
            <Link to={`/products/${product.slug}`} title={product.name}>
              {product.name}
            </Link>
          </h3>
          
          <p className="mt-2 text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Pricing Context Snippet & Link */}
        <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-400">Research Focus:</span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Full Feasibility Report
            </span>
          </div>

          <Link
            to={`/products/${product.slug}`}
            className="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-huntmora-700 bg-huntmora-50 hover:bg-huntmora-100 hover:text-huntmora-800 transition-all flex items-center justify-center gap-1.5 group/btn"
          >
            <FileTextIcon className="w-3.5 h-3.5 text-huntmora-600" />
            <span>View Research Report</span>
            <ArrowRightIcon className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};
