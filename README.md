# HuntMora — Ecommerce Product Discovery & Market Research Publication

A modern, fast, and authoritative product research publication for **HuntMora**, built with **React 18**, **Vite**, **Tailwind CSS**, and **React Router v7**.

HuntMora helps entrepreneurs, ecommerce retailers, direct-to-consumer (DTC) brands, and product researchers investigate consumer product ideas with verified specifications, genuine competitor benchmarking, unit economic modeling, demand signals, and transparent evidence tiering.

---

## 🚀 Features & Research Architecture

### 1. Evidence-Based Product Dossiers (`/products/:slug`)
Each flagship report contains exhaustive, verifiable market data:
- **Research Metadata Bar:** Displays target geography (e.g., US / North America), reporting currency (USD), initial publication date, last verification date (Nov 20–24, 2026), and category price volatility warnings.
- **Explicit Evidence Tiering Badges:**
  - `[Verified]`: Confirmed against manufacturer spec sheets, laboratory certifications (FCC, CE, FDA-grade), or government import records.
  - `[Observed]`: Live marketplace pricing, real customer review patterns, and public seller listing records.
  - `[Estimated]`: Modeled landed costs, freight estimates, customs tariffs, and fulfillment assumptions.
  - `[Editorial analysis]`: Qualitative market assessments, brand differentiation strategy, and risk factors.
- **Verified Technical Specifications:** Component-level details (sensors, materials, battery ratings, packaging dimensions, net weight, regulatory standards).
- **Genuine Competitor Benchmark Matrix:** Real brand competitors with direct product URLs, active marketplace names (Amazon US, Direct DTC), checked retail prices in USD, verification dates, and engineering/feature differences.
- **Unit Economics & Landed Cost Breakdown:** Step-by-step mathematical breakdown including factory FOB cost, ocean freight, HTS import duties, 3PL pick/pack, parcel delivery, payment gateway fees, return reserves, and estimated contribution margin.
- **Differentiation Angles vs. Operational Risks:** Concrete manufacturing and marketing opportunities balanced with fragility, returns, battery regulations, and supplier concentration risks.
- **Explicit Research Limitations:** Discloses batch-dependent quotation limits, seasonality effects, and platform policy volatility.

### 2. Category Deep-Dives (`/categories/:slug`)
Structured sector views covering 6 primary consumer categories:
- **Smart Home & Living:** Connected air quality, automation, energy efficiency.
- **Active Recovery & Wellness:** Percussion therapy, ergonomic support, mobility tools.
- **Kitchen Innovations:** High-torque culinary tools, modular coffee gear, food preservation.
- **Workspace Productivity:** Asymmetric monitor illumination, cable ergonomics, posture aids.
- **Sustainable & Eco Goods:** Platinum silicone food storage, zero-waste lifestyle essentials.
- **Travel & Outdoor Utility:** High-density compression packing gear, modular hydration.

### 3. Practical Educational Guides (`/guides/:slug`)
Actionable, long-form frameworks designed to teach repeatable analytical skills:
- **Who This Guide Is For & Core Skills Learned:** Clear target audience profiling and executive takeaways.
- **Step-by-Step Methodologies:** Review-mining protocols, demand validation frameworks, and competitor feature-matrix benchmarking.
- **Working Calculation Templates:** Real formulas for Landed Unit Cost (LUC), Total Cost of Goods Sold (COGS), Contribution Margin, and Break-Even Return on Ad Spend (ROAS).
- **Common Mistakes & How to Avoid Them:** Side-by-side callout boxes contrasting frequent pitfalls with practical correction protocols.
- **Authoritative Source References:** Direct citations to government trade data (USITC HTS), patent databases (USPTO), search analytics, and carrier dimensional weight guidelines.

### 4. Transparent Methodology & Data Governance (`/methodology`)
- Comprehensive overview of HuntMora's 4-pillar evaluation process: **Demand Signals**, **Competitive Density**, **Unit Economics Feasibility**, and **Logistical & Regulatory Constraints**.
- Explicit disclosure of data tiers and analytical boundaries.

### 5. Trust & Legal Compliance
- **About (`/about`):** Editorial independence, research ethics, and publication scope.
- **Contact (`/contact`):** Verified editorial desk details (Email: `ssager348@gmail.com`, Phone: `+92 332 5479257`) with functional inquiry form.
- **Privacy Policy (`/privacy-policy`):** Fully compliant with GDPR, CCPA/CPRA, and advertising network requirements (cookies, web beacons, programmatic ad partners).
- **Terms of Service (`/terms`):** Clear research disclaimers, intellectual property guidelines, and limitation of liability.

---

## 📁 Project Structure

```text
huntmora-website/
├── public/
│   ├── robots.txt            # Search crawler directives
│   └── sitemap.xml           # Canonical XML sitemap matching all active routes
├── src/
│   ├── main.jsx              # React mount entry point
│   ├── App.jsx               # Application route configuration (React Router v7)
│   ├── index.css             # Tailwind directives & design system utilities
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky navigation with mobile drawer & quick links
│   │   ├── Footer.jsx        # Publication footer with legal links & contact info
│   │   ├── ProductCard.jsx   # Research report card with category & verification badges
│   │   ├── ArticleCard.jsx   # Educational guide card component
│   │   ├── Breadcrumbs.jsx   # Route breadcrumb navigation
│   │   ├── SEO.jsx           # Dynamic document title & Open Graph meta tag manager
│   │   └── Icons.jsx         # Lightweight SVG icon collection
│   ├── data/
│   │   └── huntmoraData.js   # Flagship research dossiers, categories, guides & methodology
│   └── pages/
│       ├── HomePage.jsx          # Hero, category grid, 6 flagship reports, methodology preview
│       ├── ProductsPage.jsx      # Searchable, filterable product research database
│       ├── ProductDetailPage.jsx # In-depth evidence dossier with competitor & economics tables
│       ├── CategoriesPage.jsx    # Sector index
│       ├── CategoryDetailPage.jsx# Sector-filtered product listings & market context
│       ├── GuidesPage.jsx        # Educational guides index with search & filters
│       ├── GuideDetailPage.jsx   # Long-form article reading view with TOC & calculation boxes
│       ├── MethodologyPage.jsx   # 4-pillar research framework and data verification standards
│       ├── AboutPage.jsx         # Publication mission, ethics, and audience
│       ├── ContactPage.jsx       # Editorial desk inquiry form & verified contact methods
│       ├── PrivacyPolicyPage.jsx # Ad network & data privacy disclosures
│       └── TermsPage.jsx         # Research disclaimers & acceptable use terms
├── index.html                # HTML5 entry with metadata & favicon
├── package.json              # Project dependencies & scripts
├── tailwind.config.js        # HuntMora brand palette & design tokens
└── vite.config.js            # Vite build configuration
```

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (version 18 or newer recommended)
- npm or yarn

### Installation & Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The local development server runs at `http://localhost:3000/`.

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview the production build:**
   ```bash
   npm run preview
   ```

---

## ⚖️ Research Disclaimer

HuntMora publishes market research, product overviews, and educational frameworks for informational and educational purposes only. Listing or analyzing a product does not constitute commercial endorsement, investment advice, or a guarantee of commercial sales, customer demand, or profitability. Real market results depend on independent execution, pricing, supplier stability, and macroeconomic conditions.
