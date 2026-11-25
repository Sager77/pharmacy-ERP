import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { guides } from '../data/huntmoraData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArticleCard } from '../components/ArticleCard';
import { SEO } from '../components/SEO';
import { 
  ClockIcon, 
  BookOpenIcon, 
  ShieldCheckIcon, 
  ExternalLinkIcon, 
  ArrowLeftIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  TagIcon
} from '../components/Icons';

// Utility to parse inline markdown: **bold**, *italic*, and `code`
function renderFormattedText(text) {
  if (!text || typeof text !== 'string') return text;
  
  const tokens = text.split(/(\*\*[\s\S]*?\*\*|\*[\s\S]*?\*|`[\s\S]*?`)/g);
  
  return tokens.map((token, i) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      return (
        <strong key={i} className="font-bold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length >= 2) {
      return (
        <em key={i} className="italic text-slate-800">
          {token.slice(1, -1)}
        </em>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      return (
        <code key={i} className="px-1.5 py-0.5 rounded bg-slate-100 text-huntmora-700 font-mono text-xs">
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

export const GuideDetailPage = () => {
  const { slug } = useParams();
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) {
    return <Navigate to="/guides" replace />;
  }

  const relatedGuides = guides
    .filter((g) => g.id !== guide.id)
    .slice(0, 3);

  const breadcrumbItems = [
    { label: 'Research Guides', to: '/guides' },
    { label: guide.title }
  ];

  return (
    <div className="py-8 lg:py-12 space-y-12">
      <SEO 
        title={`${guide.title} | Educational Research Guide`}
        description={guide.summary}
        canonical={`https://huntmora.com/guides/${guide.slug}`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <header className="space-y-4 pb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-block px-3 py-1 rounded-full font-bold uppercase tracking-wider bg-huntmora-100 text-huntmora-800">
              {guide.categoryLabel}
            </span>
            <span className="text-slate-400">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
              <ClockIcon className="w-3.5 h-3.5 text-huntmora-600" />
              <span>{guide.readTime}</span>
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium">
              Updated: {guide.updatedAt}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {guide.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
            {guide.subtitle}
          </p>

          <div className="pt-2 flex items-center gap-3 text-xs text-slate-500">
            <div className="w-8 h-8 rounded-full bg-huntmora-100 text-huntmora-700 font-black flex items-center justify-center">
              HM
            </div>
            <div>
              <span className="font-semibold text-slate-900 block">{guide.author}</span>
              <span className="text-slate-400">Editorial Peer-Reviewed Research</span>
            </div>
          </div>
        </header>

        {/* Reader Scope Callout: Who It's For & What You'll Learn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 huntmora-card-shadow space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600 block">
              Who This Guide Is For
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {guide.whoIsThisFor || "Ecommerce founders, dropshippers, and product researchers seeking practical, step-by-step validation frameworks."}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 huntmora-card-shadow space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block">
              Core Skills You Will Learn
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {guide.whatYouWillLearn || "How to evaluate demand signals, avoid financial and inventory traps, and benchmark competing sellers."}
            </p>
          </div>
        </div>

        {/* Executive Summary Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-huntmora-50/70 border border-huntmora-200/80 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-huntmora-700 block">
            Executive Summary
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
            {guide.summary}
          </p>
        </div>

        {/* Table of Contents */}
        {guide.tableOfContents && guide.tableOfContents.length > 0 && (
          <nav className="p-6 rounded-2xl bg-white border border-slate-200/80 huntmora-card-shadow space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Table of Contents
            </h2>
            <ul className="space-y-2 text-sm">
              {guide.tableOfContents.map((item) => (
                <li key={item.id}>
                  <a 
                    href={`#${item.id}`} 
                    className="text-huntmora-600 hover:text-huntmora-800 hover:underline font-medium"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Main Article Body */}
        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-6 text-sm sm:text-base">
          {guide.content.split('\n\n').map((paragraph, index) => {
            const trimmed = paragraph.trim();
            if (!trimmed) return null;

            // Headings 3
            if (trimmed.startsWith('### ')) {
              const headingText = trimmed.replace('### ', '');
              return (
                <h3 key={index} className="text-2xl font-bold text-slate-900 pt-6 border-t border-slate-100">
                  {renderFormattedText(headingText)}
                </h3>
              );
            }
            // Headings 4
            if (trimmed.startsWith('#### ')) {
              const headingText = trimmed.replace('#### ', '');
              return (
                <h4 key={index} className="text-lg font-bold text-slate-900 pt-3">
                  {renderFormattedText(headingText)}
                </h4>
              );
            }

            // Divider
            if (trimmed === '---') {
              return <hr key={index} className="border-slate-200 my-8" />;
            }

            // Tables (markdown formatted)
            if (trimmed.includes('|')) {
              const rows = trimmed.split('\n').filter(r => r.includes('|') && !r.includes('---'));
              return (
                <div key={index} className="overflow-x-auto my-6">
                  <table className="w-full text-xs sm:text-sm text-left border border-slate-200 rounded-xl overflow-hidden">
                    <tbody className="divide-y divide-slate-200">
                      {rows.map((row, rIdx) => {
                        const cols = row.split('|').filter((_, cIdx, arr) => cIdx > 0 && cIdx < arr.length - 1);
                        const isHeader = rIdx === 0;
                        return (
                          <tr key={rIdx} className={isHeader ? 'bg-slate-100 font-bold text-slate-900' : 'bg-white'}>
                            {cols.map((col, cIdx) => (
                              <td key={cIdx} className="p-3 border-r border-slate-200 last:border-0">
                                {renderFormattedText(col.trim())}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            }

            // Bullet lists
            if (trimmed.startsWith('- ') || trimmed.startsWith('1. ')) {
              const items = trimmed.split('\n');
              return (
                <ul key={index} className="space-y-2 pl-4 list-disc list-inside">
                  {items.map((it, iIdx) => (
                    <li key={iIdx} className="text-slate-600">
                      {renderFormattedText(it.replace(/^[-*]|\d+\.\s*/, '').trim())}
                    </li>
                  ))}
                </ul>
              );
            }

            // Standard Paragraph
            return (
              <p key={index} className="leading-relaxed text-slate-700">
                {renderFormattedText(trimmed)}
              </p>
            );
          })}
        </div>

        {/* Common Mistakes Section (if present) */}
        {guide.commonMistakes && guide.commonMistakes.length > 0 && (
          <div className="p-6 sm:p-8 rounded-3xl bg-rose-50/70 border border-rose-200/80 space-y-4">
            <h3 className="text-lg font-bold text-rose-950 flex items-center gap-2">
              <AlertCircleIcon className="w-5 h-5 text-rose-600" />
              <span>Common Mistakes & How to Avoid Them</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-rose-950">
              {guide.commonMistakes.map((mistake, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-bold text-rose-600 shrink-0">✕</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Key Takeaways Box */}
        {guide.keyTakeaways && guide.keyTakeaways.length > 0 && (
          <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/70 border border-emerald-200/80 space-y-4">
            <h3 className="text-lg font-bold text-emerald-950 flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-emerald-600" />
              <span>Key Actionable Takeaways</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-900">
              {guide.keyTakeaways.map((takeaway, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-bold text-emerald-700">✓</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Source Citations */}
        {guide.sources && guide.sources.length > 0 && (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sources & Further Reading
            </h3>
            <ul className="divide-y divide-slate-200/60 text-xs">
              {guide.sources.map((src, i) => (
                <li key={i} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <strong className="text-slate-800">{src.title}</strong>
                    <span className="text-slate-500 ml-2">({src.publisher})</span>
                  </div>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-huntmora-600 hover:text-huntmora-700 font-semibold inline-flex items-center gap-1"
                  >
                    <span>Reference Link</span>
                    <ExternalLinkIcon className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related Articles */}
        <div className="pt-10 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Related Research Guides
            </h2>
            <Link to="/guides" className="text-xs font-bold text-huntmora-600 hover:underline">
              View All Guides
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedGuides.map((g) => (
              <ArticleCard key={g.id} guide={g} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};
