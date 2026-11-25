# HuntMora Website Audit, Rebranding & Monetization Improvement Plan

**Project:** HuntMora  
**Domain:** https://huntmora.com/  
**Source reviewed:** Uploaded `pharmacy-ERP.zip` project  
**Current codebase identified:** React 18 + Vite + Tailwind CSS + React Router  
**Document purpose:** Record the issues found in the supplied project and define a practical plan to convert it into a consistent HuntMora product-discovery and product-research website, improve content quality, and prepare it for advertising monetization.

---

## 1. Executive Summary

The uploaded source code is currently an AZ Pharmacy informational website, even though it is deployed on the `huntmora.com` domain and the intended brand discussed for this project is HuntMora.

This is the most important issue to resolve. The project must not simply change its logo or page title. Its identity, page copy, product data, navigation, contact details, legal documents, metadata, and content architecture all need to represent the actual purpose of HuntMora.

For this plan, HuntMora is treated as a **product discovery and product research website**. The site should help visitors discover products and understand their potential audience, features, market context, competition, opportunities, limitations, and research sources. It should not make unsupported claims about demand, sales, profitability, or trends.

The supplied code also contains technical, content, trust, SEO, and functionality issues. These are documented below.

### Highest-priority findings

1. Pharmacy branding and copy remain throughout the project.
2. The central data file contains pharmacy information and 20 pharmacy product entries.
3. Product information is displayed through cards and a modal rather than dedicated, crawlable product research pages.
4. The XML sitemap currently lists only the homepage.
5. The HTML document has a pharmacy title and description.
6. Privacy Policy and Terms are Markdown files rather than implemented application routes.
7. Footer legal links point to unrelated routes.
8. The contact form simulates successful submission using a timeout; it does not deliver a message.
9. Contact details, social links, opening hours, availability, and business claims need verification or removal because they are pharmacy-specific.
10. The project has no visible editorial/blog architecture for publishing useful product research guides.
11. The current product descriptions are short and some contain claims that require evidence.
12. The current client-rendered React structure needs an SEO and crawlability review.

**Important:** These are findings from the uploaded source archive. They do not prove which exact issue caused RevBid to ban the live domain. RevBid gave the reason “The website's content does not meet our quality criteria”; only RevBid can confirm its internal review rationale.

---

## 2. Scope and Important Assumptions

### Intended website identity

Use the following positioning unless the site owner changes it:

- **Brand:** HuntMora
- **Website type:** Product discovery and product research publication
- **Primary purpose:** Help entrepreneurs, ecommerce sellers, dropshippers, and product researchers investigate product ideas.
- **Content format:** Original product research reports, educational guides, comparisons, and market explainers.
- **Monetization goal:** Advertising revenue, with RevBid and Google AdSense as potential networks, subject to each network's approval and policies.

### Do not assume or invent

Do not invent:
- Company registration, office address, team members, authors, or credentials.
- Product sales, search volume, demand, revenue, conversion rates, profit margins, or trend percentages.
- Customer reviews, testimonials, ratings, or case studies.
- Supplier relationships, product availability, or current prices.
- Market research sources or citations.
- An email address, telephone number, or social profile that the owner has not verified.

If reliable data is unavailable, say that it is unavailable. Clearly label estimates, opinions, and hypotheses.

---

## 3. Source-Code Audit: Existing Issues

The following issues were identified in the supplied project.

### 3.1 Brand and project identity mismatch

**Observed in source:**
- `package.json` uses the project name `az-pharmacy-website`.
- `index.html` uses the title `AZ Pharmacy — Your Health, Our Priority`.
- The HTML meta description describes a local pharmacy.
- `src/data/pharmacyData.js` exports `pharmacyInfo`.
- The navigation and footer display AZ Pharmacy.
- The homepage, About, Services, Contact, product data, and supporting Markdown files contain pharmacy wording.
- `README.md`, `design-guide.md`, `home.md`, `about.md`, `products.md`, `services.md`, `contact.md`, `footer.md`, `privacy-policy.md`, and `terms-and-conditions.md` describe AZ Pharmacy.
- WhatsApp messages and contact labels refer to AZ Pharmacy.
- Tailwind uses pharmacy-specific naming for some theme values.

**Required changes:**
- Replace all visible AZ Pharmacy identity and pharmacy-specific copy with accurate HuntMora branding.
- Update the project name in `package.json` and the corresponding package-lock metadata.
- Rename pharmacy-specific data modules and variables to domain-appropriate names, such as `siteConfig`, `productData`, or `researchData`.
- Update logo text, favicon, page titles, descriptions, Open Graph metadata, navigation, footer, and all user-facing messages.
- Remove pharmacy phone numbers, address, maps, opening hours, WhatsApp actions, medicine disclaimers, and pharmacy social links unless they are genuinely required for HuntMora and verified by the owner.
- Search the entire repository for `AZ Pharmacy`, `az-pharmacy`, `azpharmacy`, `pharmacy`, and old pharmacy contact details. Review every match rather than blindly replacing CSS class names or unrelated words.
- Update README and project documentation to describe HuntMora accurately.

**Acceptance criteria:**
- No AZ Pharmacy identity or unrelated pharmacy content remains in the deployed HuntMora website.
- The browser title, logo, homepage, footer, metadata, and legal pages all identify the same brand.
- No old pharmacy contact links or calls to action remain.

### 3.2 Homepage content is for the wrong business

**Observed in source:**
- `src/pages/HomePage.jsx` includes pharmacy-specific hero, services, product categories, pharmacy introduction, trust claims, and contact calls to action.

**Required changes:**
- Replace the pharmacy hero with a clear HuntMora value proposition.
- Explain what product research visitors can do on the site.
- Feature a small selection of genuinely researched products.
- Explain the research methodology and what the research labels mean.
- Add links to useful guides and research categories.
- Explain the limitations of product research: a product being listed does not guarantee demand, profitability, or commercial success.
- Avoid fake counters such as “10,000 products researched” unless supported by real records.

**Suggested homepage sections:**
1. Hero: “Discover products. Understand the opportunity.”
2. Short explanation of HuntMora.
3. Featured product research reports.
4. Product research categories.
5. Latest educational guides.
6. How HuntMora evaluates a product.
7. Research limitations and data freshness note.
8. About HuntMora preview.
9. Newsletter only if a real subscription system and privacy process exist.
10. Footer with working legal, contact, and editorial links.

### 3.3 Product data is not a product-research library

**Observed in source:**
- `src/data/pharmacyData.js` contains 20 pharmacy product entries.
- The entries contain pharmacy categories, descriptions, packaging details, stock labels, prescription flags, and image URLs.
- Some descriptions include claims such as “immune defense booster,” “hospital-grade,” “clinically validated,” “pediatrician tested,” and other product or health claims.
- These claims belong to the old pharmacy context and should not be carried into HuntMora without a new evidence-based reason.

**Required changes:**
- Remove the pharmacy product catalogue.
- Add a HuntMora research data model.
- Each product record should have a unique slug and a dedicated page.
- Separate factual product specifications from analysis and opinion.
- Store source references for factual claims.
- Store when information was checked or updated.
- Do not mark products as “trending,” “winning,” “high demand,” or “profitable” without supporting evidence and a defined methodology.

**Suggested product research fields:**

```ts
interface ProductResearch {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  overview: string;
  targetAudience: string[];
  useCases: string[];
  keyFeatures: string[];
  specifications: Record<string, string>;
  demandEvidence: string;
  competitionAnalysis: string;
  pricingContext: string;
  potentialOpportunities: string[];
  risksAndChallenges: string[];
  researchConclusion: string;
  sources: {
    title: string;
    publisher: string;
    url: string;
    accessedAt: string;
  }[];
  author: string;
  publishedAt: string;
  updatedAt: string;
  dataLimitations: string[];
}
```

Only populate fields when the information is known and supported. Do not generate fake values to satisfy the schema.

### 3.4 Product detail pages are modal-based

**Observed in source:**
- `src/App.jsx` stores a selected product in component state.
- `ProductCard` and `ProductModal` are used for product details.
- The React routes include `/` and `/products`, but no individual product route.

**Why this matters:**
- A modal does not provide a stable, shareable URL for each product.
- Each product cannot easily have its own unique title, meta description, canonical URL, and structured content.
- Visitors and search engines have fewer clear entry points to individual research reports.

**Required changes:**
- Add `/products` as the product research index.
- Add `/products/:slug` or an equivalent route for each individual research report.
- Add category routes such as `/categories/:slug`.
- Ensure direct visits and page refreshes work on nested routes in production hosting.
- Keep modals only for optional previews, not as the only way to access full product information.
- Add breadcrumbs, related research, source lists, and last-updated dates to detail pages.

### 3.5 Sitemap is incomplete

**Observed in source:**
- `public/sitemap.xml` contains only `https://huntmora.com/`.
- The sitemap comment describes a single-page pharmacy site.

**Required changes:**
- Generate or maintain an XML sitemap containing all canonical, indexable pages.
- Include homepage, product research pages, category pages, educational articles, About, Contact, Methodology, Privacy Policy, and Terms where appropriate.
- Do not include duplicate URLs, query-string variants, preview routes, empty pages, or pages marked `noindex`.
- Use accurate `lastmod` dates only when page content is actually updated.
- Validate the sitemap XML and submit it in Google Search Console.
- Keep the sitemap URL at `https://huntmora.com/sitemap.xml`.

### 3.6 Robots file needs review

**Observed in source:**
- `public/robots.txt` allows all crawlers and references the sitemap.

**Required changes:**
- Keep public content crawlable.
- Do not block CSS, JavaScript, or image resources needed to render the website.
- Avoid blocking important product and article pages.
- Do not use `robots.txt` as a substitute for `noindex`.
- Confirm the sitemap URL is correct after deployment.
- Test important URLs with Search Console URL Inspection.

### 3.7 Global title and metadata are incorrect

**Observed in source:**
- `index.html` has the pharmacy title and pharmacy meta description.
- The canonical tag points to the HuntMora homepage.
- There is no evidence in the inspected source of complete per-route metadata management.

**Required changes:**
- Set the global brand title to HuntMora.
- Give every indexable page a unique, accurate title and meta description.
- Add canonical URLs for individual pages.
- Add Open Graph title, description, and image.
- Add social sharing metadata where useful.
- Do not repeat one generic title or description across every product and article.
- Ensure metadata matches the visible page content.
- Avoid keyword stuffing.

**Example homepage metadata:**
- Title: `HuntMora – Product Discovery & Research`
- Description: `Explore product research, market context, competition insights, and practical guides to help evaluate ecommerce product ideas.`

This is a suggested starting point; refine it to match the final content and actual features.

### 3.8 Privacy Policy and Terms are not implemented as routes

**Observed in source:**
- `privacy-policy.md` and `terms-and-conditions.md` exist as Markdown documents.
- The inspected React route list does not include `/privacy-policy` or `/terms`.
- The documents still identify AZ Pharmacy and contain pharmacy-specific purposes and contact fields.
- The documents contain placeholders such as `[Add Phone Number]`, `[Add WhatsApp Number]`, and `[Add Pharmacy Address]`.

**Required changes:**
- Create real public routes for `/privacy-policy` and `/terms`.
- Rewrite both documents for HuntMora's actual activities.
- Remove all pharmacy-specific language.
- Remove unresolved placeholders.
- Explain actual data collection, analytics, advertising, cookies, forms, newsletter, affiliate links, and third-party services only if those features are used.
- Identify a real privacy contact method supplied by the owner.
- Add the effective or updated date.
- Ensure the footer links open the correct pages.
- Have the final legal wording reviewed for the jurisdictions and services relevant to the site. A generic template is not a substitute for legal advice.

### 3.9 Footer links are incorrect

**Observed in source:**
- `src/components/Footer.jsx` contains legal navigation.
- The inspected project includes footer navigation code where Privacy Policy points to `/about` and Terms points to `/services`.

**Required changes:**
- Add real `/privacy-policy` and `/terms` routes.
- Link footer items to the correct routes.
- Add About, Contact, Methodology, and relevant content categories.
- Remove pharmacy hours, medicine categories, pharmacy address, and unrelated phone/WhatsApp actions.
- Test every footer link on desktop and mobile.

### 3.10 Contact form reports success without delivering a message

**Observed in source:**
- `src/pages/ContactPage.jsx` uses a `handleSubmit` function.
- The function calls `setTimeout`, changes loading state, and displays a success state.
- No actual email, API, database, or form service delivery is shown in that implementation.

**Why this matters:**
- A visitor may believe their message was delivered when it was not.
- The success message is misleading.
- The old confirmation copy refers to the AZ Pharmacy team.

**Required changes:**
- Decide whether HuntMora needs a contact form.
- Connect it to a real backend or trusted form delivery service.
- Validate inputs on the server, not only in the browser.
- Add spam protection and rate limiting.
- Do not store unnecessary personal information.
- Show success only after the service confirms successful delivery.
- Show a useful error if delivery fails.
- Replace pharmacy-specific confirmation text with HuntMora wording.
- If no real delivery system is available, remove the form and provide a verified contact method instead.

### 3.11 Contact and business data are pharmacy-specific

**Observed in source:**
- `src/data/pharmacyData.js` contains a phone number, WhatsApp number, email, Bannu address, map URLs, opening hours, emergency note, and pharmacy social links.
- Components use these values in calls to action.

**Required changes:**
- Remove pharmacy-specific contact and location data from HuntMora.
- Do not reuse the pharmacy's phone number or address as HuntMora contact information without explicit confirmation.
- Add only verified HuntMora contact information.
- If the owner does not want to publish a phone number or physical address, use an appropriate verified business email or contact method.
- Remove “Open Now,” store hours, emergency information, maps, and pharmacy CTAs.
- Verify all social profile URLs before displaying them.

### 3.12 Unsupported claims and stock labels

**Observed in source:**
- The old pharmacy data includes descriptive claims and stock status labels.
- Many products are marked “In Stock” in the static data.

**Required changes for HuntMora:**
- Remove old stock status and pharmacy claims.
- Do not add “verified,” “best seller,” “trending,” “high demand,” “winning product,” or “profitable” labels without evidence.
- Explain the source, date, and methodology behind any score or ranking.
- Distinguish measured data from editorial judgment.
- Add a clear disclaimer that product research is informational and cannot guarantee business results.

### 3.13 Image licensing, accuracy, and optimization

**Observed in source:**
- Product data uses remote Unsplash image URLs.

**Required changes:**
- Use images that accurately represent the product being discussed.
- Confirm the right to use each image commercially.
- Prefer manufacturer or supplier images only where permission and terms allow.
- Keep image source and attribution records where required.
- Do not use unrelated stock photos as if they show the exact product.
- Compress and resize images.
- Use descriptive file names and alt text.
- Add width and height or aspect-ratio reservations to reduce layout shifts.
- Use lazy loading for below-the-fold images.
- Avoid misleading AI-generated product images.

### 3.14 Client-rendered React and SEO crawlability

**Observed in source:**
- The project is a React + Vite single-page application using React Router.
- The inspected source shows a single HTML entry document and client-side routes.

**Required changes:**
- Test whether each important page's main content is visible to search crawlers and in rendered HTML.
- Verify direct access to nested routes on the actual Hostinger or other hosting configuration.
- Consider prerendering or migrating content-heavy routes to a framework with server-side rendering/static generation if the current setup makes crawlability or metadata difficult.
- A migration to Next.js is optional, not an automatic requirement for ad approval.
- Do not migrate solely for appearance; first define the content model and URL structure.

### 3.15 Performance and accessibility review

The supplied source archive should be tested in a production build and on real mobile devices.

Required checks:
- Responsive layout at common mobile, tablet, and desktop widths.
- Keyboard navigation and visible focus states.
- Semantic headings in logical order.
- Descriptive link text.
- Alt text for meaningful images.
- Sufficient color contrast.
- No horizontal overflow.
- No broken images or console errors.
- No layout shifts caused by images or fonts.
- Minified production assets.
- Sensible caching and compression.
- Avoid loading unnecessary scripts and advertising tags before they are needed.

---

## 4. Recommended HuntMora Website Architecture

Use a simple content-first structure.

```text
/
├── products/
│   ├── [product-slug]/
├── categories/
│   ├── [category-slug]/
├── guides/
│   ├── [article-slug]/
├── comparisons/
│   ├── [comparison-slug]/
├── about/
├── methodology/
├── contact/
├── privacy-policy/
└── terms/
```

### Suggested main navigation

- Home
- Product Research
- Categories
- Guides
- About

Place Contact, Methodology, Privacy Policy, and Terms in the footer or appropriate secondary navigation.

### Homepage content requirements

1. A clear HuntMora description.
2. A short explanation of who the website helps.
3. Featured product research reports.
4. Research categories.
5. Latest guides and comparisons.
6. Explanation of the research process.
7. Data freshness and limitations.
8. About and contact links.
9. A visible privacy and advertising disclosure where applicable.

Do not create empty category pages merely to fill the navigation. Every published page should have useful content.

---

## 5. Product Research Content Quality Standard

The product detail page is the core content type for HuntMora.

### Required page sections

1. **Product overview** – Explain what the product is in clear, original language.
2. **Who may use or buy it** – Identify plausible customer groups and use cases, supported where possible.
3. **Features and specifications** – Include only verified specifications.
4. **Customer problem or use case** – Explain what need the product may address.
5. **Demand evidence** – Provide real evidence, source links, geography, date range, and limitations. If evidence is unavailable, say so.
6. **Competition analysis** – Identify comparable products or sellers using verifiable sources.
7. **Pricing context** – State source, currency, date checked, and whether prices may change.
8. **Potential opportunities** – Explain possible differentiators or audience segments as analysis, not guaranteed outcomes.
9. **Risks and challenges** – Discuss quality, shipping, returns, seasonality, compliance, competition, and other relevant issues.
10. **Research conclusion** – Summarize the evidence and explain what a reader should validate next.
11. **Sources** – Link to reliable sources used.
12. **Author and update date** – Use real author identity or a truthful editorial byline and actual dates.

### Content quality rules

- Do not publish a product page that is only a title, image, and generic paragraph.
- Do not repeat the same template paragraph with only the product name changed.
- Do not use AI to invent facts or citations.
- Do not present assumptions as measured data.
- Do not create fake “profit potential” scores.
- Do not claim that a product is trending without evidence and a defined time period.
- Do not scrape and republish supplier or marketplace descriptions without permission and meaningful original analysis.
- Add a meaningful editorial contribution to every page.
- If a product cannot be researched sufficiently, do not publish a thin page just to increase the product count.

### Editorial review checklist

Before publishing a product report, verify:
- Is the product correctly identified?
- Are the specifications supported by a source?
- Are claims and numbers traceable to evidence?
- Are the sources relevant and accessible?
- Is the research date visible?
- Is the analysis specific to this product?
- Does the report explain limitations?
- Does it help a reader make a better-informed decision?
- Is the content materially different from other HuntMora pages?

---

## 6. Educational Content Plan

HuntMora should not rely only on product listing pages. Add useful educational guides that explain how to research and evaluate products.

Suggested initial topics:

1. How to Research a Product Before Selling It
2. How to Validate Demand for an Ecommerce Product
3. How to Compare Competing Products
4. How to Evaluate Marketplace Reviews
5. How to Identify Product Differentiation Opportunities
6. How to Estimate Ecommerce Costs and Fees
7. How to Calculate a Product's Break-Even Point
8. How to Research a Target Audience
9. How to Assess Shipping and Return Risks
10. How to Use Search Trends Responsibly
11. Common Mistakes in Dropshipping Product Research
12. How to Test a Product Idea Before Scaling
13. How to Compare Supplier Listings
14. How to Build a Product Research Checklist
15. Why a Trending Product Is Not Always a Profitable Product

Each article should include:
- A clear reader question.
- Original explanation.
- Practical steps or examples.
- Sources for factual claims.
- Relevant internal links.
- An accurate title and description.
- A real publication or update date.

Do not publish all articles as near-identical AI-generated posts. Research, edit, fact-check, and add original examples before publication.

### Practical initial publishing target

As a project-management target—not an advertising-network requirement—work toward:
- 10–15 thoroughly researched product reports.
- 8–12 genuinely useful educational guides.
- A small number of useful category and comparison pages.
- Complete About, Contact, Methodology, Privacy Policy, and Terms pages.

Quality and usefulness matter more than reaching a specific word count or article count.

---

## 7. Advertising Monetization Readiness

### 7.1 Important approval clarification

RevBid has shown this rejection reason for HuntMora:

> The website's content does not meet our quality criteria.

This plan addresses likely quality weaknesses visible in the supplied source code. It cannot confirm the exact internal reason for RevBid's decision.

There is no guarantee that these changes will result in approval. Do not assume that changing the brand name, adding a fixed number of articles, or using a particular framework guarantees approval.

### 7.2 Prepare the website before applying

Before requesting another review:
- Make the site's purpose immediately clear.
- Remove unrelated pharmacy branding and content.
- Publish original, useful product research and educational material.
- Ensure the main content is accessible and functional.
- Remove placeholder, empty, duplicate, and thin pages.
- Make navigation and footer links work.
- Publish accurate About, Contact, Privacy Policy, and Terms pages.
- Explain data sources and research methodology.
- Verify all images and content usage rights.
- Remove deceptive claims, fake metrics, and fake engagement.
- Test the site on mobile and desktop.
- Check for broken links and technical errors.
- Review the specific ad network's current publisher policies.

### 7.3 Google AdSense preparation

For a possible AdSense application:
- Review the current AdSense Program Policies.
- Review Google's publisher policies and publisher restrictions.
- Make sure the site has original content that provides value.
- Ensure the site is navigable and not under construction.
- Provide accurate privacy disclosures for advertising and data practices.
- Use only the ad code and account details supplied by the AdSense account.
- Do not click your own ads or ask others to click them.
- Do not place ads where accidental clicks are likely.
- Do not disguise ads as navigation, downloads, or content.
- Do not use invalid traffic, automated visits, paid click schemes, or incentivized ad interactions.

Official resources:
- AdSense policies: https://support.google.com/adsense/answer/48182
- AdSense eligibility and site requirements: https://support.google.com/adsense/answer/9724
- Google guidance on AI-generated content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google helpful content guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

Always re-check the current official policies before applying because requirements can change.

### 7.4 RevBid preparation

- Ask RevBid support whether a banned domain can be reconsidered after substantial content improvements.
- Request specific examples of the content-quality issues they identified.
- Keep a record of the changes made.
- Follow the exact account-specific instructions from RevBid.
- If RevBid supplies an `ads.txt` entry, copy the exact entry into the root-level `public/ads.txt` file for this Vite project so it is available at `https://huntmora.com/ads.txt` after deployment.
- Do not invent a publisher ID or ads.txt record.
- Confirm that the file is publicly accessible and contains the exact supplied record.
- Do not add advertising scripts or placements until the network has authorized the site and provided the required implementation instructions.
- Do not create multiple accounts or alternate domains to evade a ban.

RevBid reconsideration is subject to RevBid's decision.

### 7.5 Privacy, consent, and advertising disclosures

If HuntMora uses advertising, analytics, affiliate links, forms, or newsletter tools:
- Disclose relevant data collection and third-party services accurately.
- Explain cookies or similar technologies where applicable.
- Provide a way to manage consent where legally or contractually required.
- Check applicable requirements for visitors from the UK, European Economic Area, Switzerland, and other relevant regions.
- Use a consent management platform where required by the ad provider or applicable rules.
- Add clear affiliate disclosures near affiliate links when affiliate relationships exist.
- Do not claim that the site uses no cookies or collects no data unless that is true.
- Keep the privacy policy synchronized with actual website behavior.

### 7.6 Advertising placement strategy

Only after approval and after reading the network's implementation rules:
- Keep ads visually separate from editorial content.
- Avoid placing ads where users may mistake them for product buttons or navigation.
- Do not overload pages with ads.
- Preserve readable content and page speed.
- Check mobile ad behavior.
- Monitor invalid traffic and policy notifications.
- Do not encourage clicks or impressions.

---

## 8. SEO and Indexing Checklist

### Technical SEO
- [ ] Unique page title for every indexable page.
- [ ] Unique meta description for every indexable page.
- [ ] Canonical URL on every indexable page.
- [ ] Valid XML sitemap with all intended indexable URLs.
- [ ] Correct robots.txt.
- [ ] Working direct URLs and refresh behavior.
- [ ] No accidental `noindex` on important pages.
- [ ] No duplicate or placeholder pages indexed.
- [ ] Correct 404 behavior for unknown routes.
- [ ] Open Graph metadata.
- [ ] Descriptive image alt text.
- [ ] Fast, mobile-friendly layouts.
- [ ] Breadcrumbs where useful.
- [ ] Structured data only when it accurately describes visible page content.

### Search Console
- [ ] Verify the domain property.
- [ ] Submit the sitemap.
- [ ] Inspect the homepage.
- [ ] Inspect a product research page.
- [ ] Inspect a guide page.
- [ ] Review indexing and crawl errors.
- [ ] Fix discovered problems rather than repeatedly requesting indexing for thin pages.

### Content SEO
- [ ] Use descriptive, human-readable URLs.
- [ ] Write for visitors, not keyword density.
- [ ] Link related guides and product reports.
- [ ] Avoid duplicate product descriptions.
- [ ] Add sources for factual claims.
- [ ] Keep update dates accurate.
- [ ] Avoid publishing content solely to target high-value ad keywords.

---

## 9. Recommended Technical Architecture

The current project uses React 18, Vite, Tailwind CSS, and React Router. It can be improved without an immediate framework migration.

### Option A: Keep React + Vite

- Add dedicated routes for product reports, categories, and guides.
- Add route-aware metadata management.
- Add prerendering or static generation for important content pages.
- Generate the sitemap from the content source.
- Configure hosting fallback and correct 404 behavior.
- Test rendered HTML and crawlability.

### Option B: Migrate to Next.js

Consider migration if the site is expected to become a large content publication and static generation/server rendering would simplify SEO, metadata, routing, and content delivery.

Migration is a technical choice, not an AdSense or RevBid approval requirement. Do not migrate unless the benefits justify the work.

### Suggested project structure

```text
src/
├── app-or-pages/
│   ├── Home
│   ├── Products
│   ├── ProductDetail
│   ├── Categories
│   ├── CategoryDetail
│   ├── Guides
│   ├── GuideDetail
│   ├── About
│   ├── Methodology
│   ├── Contact
│   ├── PrivacyPolicy
│   └── Terms
├── components/
│   ├── Navbar
│   ├── Footer
│   ├── ProductCard
│   ├── ResearchReport
│   ├── SourceList
│   ├── ArticleCard
│   └── Breadcrumbs
├── data/
│   ├── products/
│   ├── guides/
│   └── categories/
├── lib/
│   ├── seo
│   ├── sitemap
│   ├── validation
│   └── content
└── styles/
```

Use the project's existing conventions where possible. The structure above is a target architecture, not a requirement to rename every file exactly as shown.

---

## 10. Implementation Roadmap

### Phase 1 — Brand and cleanup

1. Confirm HuntMora's final purpose and positioning.
2. Replace pharmacy branding and all pharmacy-specific copy.
3. Replace the logo, favicon, title, and global metadata.
4. Remove unrelated phone, WhatsApp, map, hours, and pharmacy content.
5. Rename project metadata and documentation.
6. Search the entire repository for old brand terms and placeholders.

**Completion condition:** Every visible page consistently represents HuntMora.

### Phase 2 — Content foundation

1. Define product categories.
2. Create the product research data model.
3. Convert existing product entries only if they are relevant to HuntMora and can be properly researched; otherwise remove them.
4. Create individual product research pages.
5. Add sources, research dates, limitations, and editorial conclusions.
6. Create the educational guide structure.

**Completion condition:** Visitors can read useful, original research rather than only short product cards.

### Phase 3 — Trust and functionality

1. Build About and Methodology pages.
2. Build Privacy Policy and Terms routes.
3. Fix footer links.
4. Build a working Contact page or provide a verified contact method.
5. Remove fake success states and placeholder information.
6. Test every navigation link and form.

**Completion condition:** All trust and contact pages are genuine, accessible, and functional.

### Phase 4 — SEO and technical quality

1. Implement route-specific metadata.
2. Add canonical URLs.
3. Expand the XML sitemap.
4. Review robots.txt.
5. Add appropriate structured data.
6. Check nested route behavior on the live host.
7. Test mobile responsiveness, accessibility, performance, and console errors.
8. Verify Search Console indexing.

**Completion condition:** Important pages are technically accessible, useful, and correctly represented to search engines.

### Phase 5 — Monetization readiness

1. Review current RevBid feedback and request clarification.
2. Review current AdSense and RevBid policies.
3. Check privacy, consent, and affiliate disclosures.
4. Verify all content and image rights.
5. Confirm `ads.txt` only with the exact network-provided record.
6. Keep ad placements disabled until authorized.
7. Request a review only when the site is complete and the network confirms the appropriate next step.

**Completion condition:** The site is prepared for a policy-compliant review. Approval is not guaranteed.

---

## 11. Final Quality Assurance Checklist

### Brand
- [ ] HuntMora name and logo used consistently.
- [ ] No AZ Pharmacy branding remains.
- [ ] No pharmacy-only content remains.
- [ ] Homepage explains the site's real purpose.
- [ ] Contact details are genuine and verified.

### Content
- [ ] Product pages contain specific research.
- [ ] No generic repeated descriptions.
- [ ] No invented statistics or claims.
- [ ] Research sources are listed and relevant.
- [ ] Data limitations are explained.
- [ ] Educational articles solve real reader questions.
- [ ] Author information is truthful.
- [ ] Publication and update dates are accurate.

### Pages and functionality
- [ ] Product detail URLs work directly.
- [ ] Category pages work.
- [ ] Guide pages work.
- [ ] About page works.
- [ ] Methodology page works.
- [ ] Contact method works.
- [ ] Privacy Policy route works.
- [ ] Terms route works.
- [ ] Footer links are correct.
- [ ] No fake form success messages.
- [ ] No broken buttons or links.

### SEO and performance
- [ ] Unique metadata on important pages.
- [ ] Canonical URLs are correct.
- [ ] Sitemap includes all intended indexable pages.
- [ ] Robots.txt is correct.
- [ ] No important content is accidentally blocked.
- [ ] Mobile layout is usable.
- [ ] Images are optimized and appropriately licensed.
- [ ] No serious console or production build errors.

### Monetization
- [ ] Current RevBid feedback has been clarified where possible.
- [ ] Current advertising policies have been reviewed.
- [ ] Privacy policy reflects actual advertising and analytics.
- [ ] Consent requirements have been assessed.
- [ ] Affiliate disclosures are present if needed.
- [ ] No invalid traffic or click incentives.
- [ ] No deceptive ad placements.
- [ ] `ads.txt` uses only the exact network-supplied entry.
- [ ] No claim of guaranteed approval is made.

---

## 12. Instructions for the Developer / Antigravity

Use this document as the implementation specification.

1. Inspect the existing repository before editing.
2. Treat HuntMora as the intended brand and product research website.
3. Do not preserve pharmacy functionality unless the owner explicitly confirms it is relevant.
4. Do not perform a blind global replacement that could damage CSS classes, imports, or unrelated code.
5. Work in small phases and keep the project buildable after each phase.
6. Preserve useful existing components where appropriate, but redesign content and routes to fit HuntMora.
7. Never invent market data, authors, sources, reviews, credentials, or contact details.
8. Do not add advertising scripts, publisher IDs, or `ads.txt` records that have not been supplied by the relevant advertising network.
9. Do not claim that a change guarantees RevBid or AdSense approval.
10. At the end, provide a report listing files changed, features implemented, tests run, remaining owner decisions, and any unresolved issues.

**Final objective:** Build HuntMora into a clear, trustworthy, useful, content-rich product research publication with technically sound pages and a policy-conscious monetization setup.
