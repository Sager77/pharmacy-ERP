import React from 'react';
import { siteConfig } from '../data/huntmoraData';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const PrivacyPolicyPage = () => {
  const breadcrumbItems = [
    { label: 'Privacy Policy' }
  ];

  return (
    <div className="py-8 lg:py-12 space-y-10">
      <SEO 
        title="Privacy Policy"
        description="HuntMora's Privacy Policy outlining data practices, cookies, analytics, advertising disclosures, and privacy rights."
        canonical="https://huntmora.com/privacy-policy"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
        <header className="space-y-3 pb-6 border-b border-slate-200">
          <span className="text-xs font-bold uppercase tracking-wider text-huntmora-600 block">
            Legal Disclosures
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            <strong>Effective Date:</strong> November 2026 | <strong>Last Updated:</strong> November 25, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">1. Introduction</h2>
          <p>
            HuntMora ("we," "our," or "us"), accessible via <a href="https://huntmora.com" className="text-huntmora-600 underline">https://huntmora.com</a>, operates as an independent product discovery and ecommerce market research publication. We respect your privacy and are committed to handling your information transparently and securely.
          </p>
          <p>
            This Privacy Policy explains the types of information we may collect from you when you visit our website, how we use and protect that information, and your rights under applicable data protection laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">2. Information We Collect</h2>
          <p>Our website is designed primarily as a free educational resource. We collect minimal personal information:</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>
              <strong>Voluntary Communications:</strong> When you send an editorial inquiry or feedback through our contact form, we collect your name, email address, subject category, and message text.
            </li>
            <li>
              <strong>Log and Device Data:</strong> Like most online publishers, our web servers automatically log standard technical data such as your IP address, browser type, operating system, referring URL, pages viewed, and timestamps.
            </li>
            <li>
              <strong>Cookies and Web Beacons:</strong> We may use cookies to remember preferences, analyze traffic patterns, and support third-party advertising services as described below.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">3. How We Use Information</h2>
          <p>We use collected data solely for legitimate operational and publishing purposes:</p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>To deliver, maintain, and improve the reliability and speed of our website.</li>
            <li>To respond to your editorial inquiries, dataset corrections, and reader feedback.</li>
            <li>To understand how visitors engage with our research reports and educational guides.</li>
            <li>To monitor and protect against unauthorized access, malicious bot traffic, and security threats.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">4. Advertising and Analytics Disclosures</h2>
          <p>
            To support our free editorial publication, HuntMora may partner with third-party advertising networks (such as Google AdSense, RevBid, or similar programmatic ad platforms) and analytics providers.
          </p>
          <p>
            Third-party ad vendors may use cookies, web beacons, and JavaScript to measure ad performance and display relevant advertisements based on visits to this and other websites across the internet.
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>
              <strong>Google AdSense:</strong> Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to our site and/or other sites on the Internet. Users may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-huntmora-600 underline">Google Ads Settings</a>.
            </li>
            <li>
              <strong>Opt-Out of Interest-Based Advertising:</strong> You can opt out of third-party vendor cookies for personalized advertising by visiting the Network Advertising Initiative opt-out page at <a href="https://optout.networkadvertising.org" target="_blank" rel="noopener noreferrer" className="text-huntmora-600 underline">optout.networkadvertising.org</a> or the Digital Advertising Alliance Consumer Choice tool at <a href="https://optout.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-huntmora-600 underline">optout.aboutads.info</a>.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">5. Cookie Management</h2>
          <p>
            Most modern web browsers allow you to control cookies through their settings preferences. You can set your browser to refuse all cookies or notify you when a cookie is being sent. However, please note that disabling certain cookies may affect website functionality and display.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">6. Third-Party Links</h2>
          <p>
            Our research reports and educational guides contain reference links to external research institutes, government trade databases, industry standards organizations, and marketplaces. We do not control and are not responsible for the privacy practices or content of third-party external sites.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">7. Your Privacy Rights (GDPR & CCPA/CPRA)</h2>
          <p>
            Depending on your jurisdiction (such as the European Economic Area, the UK, or California), you may have the following legal rights regarding your personal data:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>The right to access the personal information we hold about you.</li>
            <li>The right to request correction of inaccurate data.</li>
            <li>The right to request erasure ("right to be forgotten") of your personal data.</li>
            <li>The right to object to or restrict processing of your personal information.</li>
            <li>The right not to be discriminated against for exercising your privacy rights.</li>
          </ul>
          <p>
            To exercise any of these rights, please contact our privacy compliance desk at <a href={`mailto:${siteConfig.privacyEmail}`} className="text-huntmora-600 underline">{siteConfig.privacyEmail}</a>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">8. Children's Privacy</h2>
          <p>
            HuntMora is an ecommerce research resource designed for adult entrepreneurs and professionals. We do not knowingly collect or solicit personal information from children under the age of 13 (or under 16 in certain jurisdictions). If we learn that we have inadvertently collected personal data from a minor, we will delete it promptly.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">9. Changes to This Policy</h2>
          <p>
            We may update our Privacy Policy periodically to reflect changes in our editorial practices, technological systems, or applicable legal requirements. The updated version will always be posted on this page with an updated revision date.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">10. Contact Us</h2>
          <p>If you have any questions or concerns regarding this Privacy Policy, please contact us at:</p>
          <p className="font-semibold text-slate-900">
            HuntMora Editorial & Privacy Desk<br />
            Email: <a href={`mailto:${siteConfig.privacyEmail}`} className="text-huntmora-600 underline">{siteConfig.privacyEmail}</a><br />
            Phone: <a href={`tel:${siteConfig.phoneRaw}`} className="text-huntmora-600 underline">{siteConfig.phone}</a><br />
            Website: <a href="https://huntmora.com" className="text-huntmora-600 underline">https://huntmora.com</a>
          </p>
        </section>
      </article>
    </div>
  );
};
