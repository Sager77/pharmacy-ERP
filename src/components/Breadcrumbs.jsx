import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from './Icons';

export const Breadcrumbs = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center text-xs text-slate-500 py-3 overflow-x-auto whitespace-nowrap">
      <Link to="/" className="hover:text-huntmora-600 transition-colors font-medium">
        Home
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRightIcon className="w-3.5 h-3.5 mx-2 text-slate-400 shrink-0" />
            {isLast || !item.to ? (
              <span className="font-semibold text-slate-800 truncate max-w-xs sm:max-w-md">
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="hover:text-huntmora-600 transition-colors font-medium">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
