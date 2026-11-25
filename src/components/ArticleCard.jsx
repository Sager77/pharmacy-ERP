import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenIcon, ClockIcon, ArrowRightIcon } from './Icons';

export const ArticleCard = ({ guide }) => {
  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 p-6 huntmora-card-shadow transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
      <div>
        <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
          <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-huntmora-50 text-huntmora-700">
            {guide.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <ClockIcon className="w-3.5 h-3.5" />
            <span>{guide.readTime}</span>
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 group-hover:text-huntmora-600 transition-colors leading-snug">
          <Link to={`/guides/${guide.slug}`}>
            {guide.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
          {guide.subtitle || guide.summary}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">By {guide.author}</span>
        <Link
          to={`/guides/${guide.slug}`}
          className="inline-flex items-center gap-1 font-bold text-huntmora-600 hover:text-huntmora-700 group-hover:translate-x-0.5 transition-all"
        >
          <span>Read Guide</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
};
