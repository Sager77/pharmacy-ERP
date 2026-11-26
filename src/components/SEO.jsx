import { useEffect } from 'react';

/**
 * Lightweight dynamic document title & meta tags manager
 */
export const SEO = ({ title, description, canonical, image }) => {
  useEffect(() => {
    // Set document title
    const fullTitle = title ? `${title} | HuntMora` : 'HuntMora — Product Discovery & Ecommerce Market Research';
    document.title = fullTitle;

    // Helper to set or create meta tags
    const setMeta = (attrName, attrValue, content) => {
      if (!content) return;
      let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attrName, attrValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Set meta description
    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
      setMeta('name', 'twitter:description', description);
    }

    // Set social title
    setMeta('property', 'og:title', fullTitle);
    setMeta('name', 'twitter:title', fullTitle);

    // Set image
    const finalImage = image || 'https://huntmora.com/og-image.png';
    setMeta('property', 'og:image', finalImage);
    setMeta('name', 'twitter:image', finalImage);

    // Set canonical link & og:url
    if (canonical) {
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.setAttribute('rel', 'canonical');
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute('href', canonical);
      setMeta('property', 'og:url', canonical);
    }

    // Scroll to top on route render
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [title, description, canonical, image]);

  return null;
};
