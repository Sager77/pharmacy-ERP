import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { siteConfig, categories } from '../data/huntmoraData';
import { 
  HuntMoraLogo, 
  ShieldCheckIcon, 
  ChevronRightIcon, 
  MailIcon,
  PhoneIcon,
  BookOpenIcon,
  CompassIcon
} from './Icons';

export const Footer = () => {
  const navigate = useNavigate();

  const handleNavClick = (to) => {
    navigate(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Purpose */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <HuntMoraLogo className="w-10 h-10 rounded-xl shadow-lg shadow-huntmora-500/20" />
              <div className="flex items-center gap-1">
                <span className="text-xl font-black text-white">Hunt</span>
                <span className="text-xl font-bold text-huntmora-400">Mora</span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              An independent product discovery and market research publication. We help digital entrepreneurs, ecommerce sellers, and researchers investigate product ideas through evidence-based analysis and unit economic modeling.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-300">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-400" />
                <span>Independent Editorial Research</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Publication Index
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home Page' },
                { to: '/products', label: 'Product Database' },
                { to: '/categories', label: 'Research Categories' },
                { to: '/guides', label: 'Educational Guides' },
                { to: '/methodology', label: 'Research Methodology' },
                { to: '/about', label: 'About HuntMora' },
                { to: '/contact', label: 'Contact & Inquiries' }
              ].map((link) => (
                <li key={link.to}>
                  <button
                    onClick={() => handleNavClick(link.to)}
                    className="group inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <ChevronRightIcon className="w-3.5 h-3.5 text-slate-600 group-hover:text-huntmora-400 transition-colors" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Research Categories */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Explore Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="group inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <ChevronRightIcon className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Editorial Contact & Disclosures */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Editorial Desk
            </h3>
            
            <div className="space-y-3 text-sm">
              <p className="text-xs text-slate-400 leading-relaxed">
                Have a product research suggestion, dataset inquiry, or editorial correction? Contact our research team directly.
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                <MailIcon className="w-4 h-4 text-huntmora-400 shrink-0" />
                <a 
                  href={`mailto:${siteConfig.editorialEmail}`} 
                  className="text-white hover:text-huntmora-300 font-medium transition-colors text-xs"
                >
                  {siteConfig.editorialEmail}
                </a>
              </div>

              {siteConfig.phone && (
                <div className="flex items-center gap-2.5">
                  <PhoneIcon className="w-4 h-4 text-huntmora-400 shrink-0" />
                  <a 
                    href={`tel:${siteConfig.phoneRaw}`} 
                    className="text-white hover:text-huntmora-300 font-medium transition-colors text-xs"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <CompassIcon className="w-3.5 h-3.5 text-huntmora-400" />
                  <span>Research Standards:</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  We publish objective specifications, demand indicators, and disclosed data limitations. We do not accept paid product rankings.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Informational Disclaimer */}
        <div className="py-6 border-b border-slate-800 text-xs text-slate-400 leading-relaxed">
          <p>
            <strong className="text-slate-300">Research & Market Disclaimer:</strong> HuntMora is an informational research and product discovery publication. All product analyses, market trends, unit economic models, and supplier estimates are provided solely for educational and informational purposes. Listing or analyzing a product does not constitute commercial endorsement, financial advice, or a guarantee of commercial sales, customer demand, or profitability. Real market results depend on independent execution, pricing, supplier stability, and macroeconomic conditions.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} HuntMora. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <Link to="/methodology" className="hover:text-white transition-colors">
              Methodology
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
