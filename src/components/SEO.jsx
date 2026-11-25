import { useEffect } from 'react';

/**
 * Lightweight dynamic document title & meta tags manager
 */
export const SEO = ({ title, description, canonical }) => {
  useEffect(() => {
    // Set document title
    const fullTitle = title ? `${title} | HuntMora` : 'HuntMora — Product Discovery & Ecommerce Market Research';
    document.title = fullTitle;

    // Set meta description
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }

    // Set canonical link
    if (canonical) {
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.setAttribute('rel', 'canonical');
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute('href', canonical);
    }

    // Scroll to top on route render
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [title, description, canonical]);

  return null;
};
