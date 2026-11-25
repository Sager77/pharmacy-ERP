import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { siteConfig } from '../data/huntmoraData';
import { 
  HuntMoraLogo, 
  MenuIcon, 
  XIcon, 
  ChevronRightIcon, 
  SearchIcon,
  BookOpenIcon,
  ShieldCheckIcon
} from './Icons';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Product Research' },
    { to: '/categories', label: 'Categories' },
    { to: '/guides', label: 'Research Guides' },
    { to: '/methodology', label: 'Methodology' },
    { to: '/about', label: 'About' },
  ];

  const handleLogoClick = () => {
    navigate('/');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
      {/* Top Editorial Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-huntmora-300 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Independent Product Discovery & Market Research Publication
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-400 text-[11px]">
            <Link to="/methodology" className="hover:text-white transition-colors flex items-center gap-1">
              <ShieldCheckIcon className="w-3.5 h-3.5 text-huntmora-400" />
              <span>Verified Methodology</span>
            </Link>
            <span className="text-slate-700">|</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Editorial Desk: {siteConfig.editorialEmail}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand */}
          <button 
            onClick={handleLogoClick}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="group-hover:scale-105 transition-transform">
              <HuntMoraLogo className="w-10 h-10 shadow-md shadow-huntmora-600/20 rounded-xl" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-huntmora-600 transition-colors">
                  Hunt
                </span>
                <span className="text-2xl font-bold tracking-tight text-huntmora-600">
                  Mora
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 tracking-wide">
                Product Discovery & Research
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-huntmora-600 bg-huntmora-50 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Quick Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-huntmora-600 hover:bg-huntmora-700 shadow-sm shadow-huntmora-600/20 transition-all hover:-translate-y-0.5"
            >
              <SearchIcon className="w-4 h-4" />
              <span>Explore Products</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={({ isActive }) =>
                  `w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-huntmora-50 text-huntmora-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <ChevronRightIcon className={`w-4 h-4 ${isActive ? 'text-huntmora-600' : 'text-slate-400'}`} />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100">
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold bg-huntmora-600 text-white hover:bg-huntmora-700 shadow-sm"
            >
              <SearchIcon className="w-4 h-4" />
              <span>Explore Product Reports</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
