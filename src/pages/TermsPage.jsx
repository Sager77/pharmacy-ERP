import React from 'react';
import { siteConfig } from '../data/huntmoraData';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const TermsPage = () => {
  const breadcrumbItems = [
    { label: 'Terms of Service' }
  ];

  return (
    <div className="py-8 lg:py-12 space-y-10">
      <SEO 
        title="Terms of Service"
        description="HuntMora's Terms of Service outlining website usage guidelines, intellectual property, research disclaimers, and limitation of liability."
        canonical="https://huntmora.com/terms"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
        <header className="space-y-3 pb-6 border-b border-slate-200">
          <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600 block">
            Legal Agreement
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500">
            <strong>Effective Date:</strong> November 2026 | <strong>Last Updated:</strong> November 25, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            Welcome to HuntMora (<a href="https://huntmora.com" className="text-huntmora-600 underline">https://huntmora.com</a>). By accessing, browsing, or using this website, you acknowledge that you have read, understood, and agree to be legally bound by these Terms of Service and our Privacy Policy.
          </p>
          <p>
            If you do not agree to these terms, please discontinue using this website immediately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">2. Website Purpose and Informational Nature</h2>
          <p>
            HuntMora is an online publication dedicated to ecommerce product discovery, market competition analysis, unit economic education, and research frameworks.
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>HuntMora does not sell physical products directly.</li>
            <li>We do not process retail transactions, customer order fulfillment, or product returns.</li>
            <li>We do not act as an agent, broker, or distributor for any third-party manufacturer or supplier referenced in our reports.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">3. Non-Commercial Research & Financial Disclaimer</h2>
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-amber-950 font-medium">
            <strong>CRITICAL NOTICE:</strong> All product dossiers, market observations, search trend estimates, unit cost projections, and competitive insights published on HuntMora are provided exclusively for educational and informational purposes.
          </div>
          <p>
            The inclusion or analysis of a product on HuntMora does not constitute an endorsement, recommendation, investment advisory, or commercial guarantee of:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>Customer demand, sales conversion rates, or market volume.</li>
            <li>Commercial profitability, gross margins, or return on ad spend.</li>
            <li>Supplier reliability, manufacturing quality, or price stability.</li>
            <li>Legal non-infringement of third-party utility patents or trademarks.</li>
          </ul>
          <p>
            Founders, retailers, and researchers are solely responsible for conducting independent due diligence, commissioning independent product testing, and consulting qualified legal counsel before investing capital.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">4. Intellectual Property Rights</h2>
          <p>
            Unless otherwise stated, all original text, research frameworks, editorial analyses, layout designs, logos, and graphics published on HuntMora are the intellectual property of HuntMora and are protected by applicable copyright, trademark, and unfair competition laws.
          </p>
          <p>
            You may view, print, or download individual pages for your personal, non-commercial reference. You may not scrape, republish, reproduce, mirror, or redistribute substantial portions of our database or editorial content without explicit prior written authorization.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">5. Acceptable Use Policy</h2>
          <p>When using HuntMora, you agree not to:</p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>Engage in automated scraping, mass data harvesting, or denial-of-service attacks against our infrastructure.</li>
            <li>Circumvent or attempt to tamper with website security measures, rate limiting, or access controls.</li>
            <li>Submit fraudulent, abusive, or spam communications through our editorial contact forms.</li>
            <li>Misrepresent your affiliation with HuntMora or imply that HuntMora endorses your commercial venture.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">6. Third-Party Links & Advertising</h2>
          <p>
            HuntMora may display contextual programmatic advertisements and external links to third-party marketplaces, research institutes, or trade databases. We do not endorse, guarantee, or assume liability for the products, services, claims, or privacy practices of external third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable law, HuntMora, its editors, contributors, and operators shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages (including, but not limited to, loss of profits, lost inventory capital, business interruption, or loss of business opportunity) arising out of or related to your use of, or inability to use, this website or the information published herein.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">8. Severability & Modifications</h2>
          <p>
            If any provision of these Terms is deemed unlawful, void, or unenforceable by a court of competent jurisdiction, that provision shall be severable and shall not affect the validity and enforceability of any remaining provisions. We reserve the right to modify these terms at any time by updating this page.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">9. Contact Information</h2>
          <p>For questions regarding these Terms of Service, please reach out to:</p>
          <p className="font-semibold text-slate-900">
            HuntMora Legal & Editorial Desk<br />
            Email: <a href={`mailto:${siteConfig.editorialEmail}`} className="text-huntmora-600 underline">{siteConfig.editorialEmail}</a><br />
            Phone: <a href={`tel:${siteConfig.phoneRaw}`} className="text-huntmora-600 underline">{siteConfig.phone}</a><br />
            Domain: <a href="https://huntmora.com" className="text-huntmora-600 underline">https://huntmora.com</a>
          </p>
        </section>
      </article>
    </div>
  );
};
