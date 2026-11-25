# HuntMora Website Architecture

```text
huntmora-website/
│
├── public/
│   ├── robots.txt            # Search crawler directives
│   └── sitemap.xml           # Canonical XML sitemap covering all products, categories, guides
│
├── src/
│   ├── main.jsx              # React root entry
│   ├── App.jsx               # Application route provider
│   ├── index.css             # Tailwind utilities & custom styles
│   │
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky navigation with mobile drawer
│   │   ├── Footer.jsx        # Publication footer with legal links & disclaimers
│   │   ├── ProductCard.jsx   # Research report card component
│   │   ├── ArticleCard.jsx   # Educational guide card component
│   │   ├── Breadcrumbs.jsx   # Dynamic breadcrumb navigation
│   │   ├── SEO.jsx           # Per-route document title and meta manager
│   │   └── Icons.jsx         # SVG icon collection
│   │
│   ├── data/
│   │   └── huntmoraData.js   # Centralized editorial dossiers, categories, guides, methodology
│   │
│   └── pages/
│       ├── HomePage.jsx          # Hero, category grid, featured reports, methodology preview
│       ├── ProductsPage.jsx      # Searchable, filterable product research database
│       ├── ProductDetailPage.jsx  # In-depth multi-section research dossier
│       ├── CategoriesPage.jsx    # Sector index
│       ├── CategoryDetailPage.jsx# Sector-filtered product listings & market context
│       ├── GuidesPage.jsx        # Educational guides index with search & filters
│       ├── GuideDetailPage.jsx   # Long-form article reading view with table of contents
│       ├── MethodologyPage.jsx   # 4-pillar research framework and data verification standards
│       ├── AboutPage.jsx         # Publication mission, ethics, and audience
│       ├── ContactPage.jsx       # Editorial desk inquiry form & contact methods
│       ├── PrivacyPolicyPage.jsx # Ad network & data privacy disclosures
│       └── TermsPage.jsx         # Research disclaimers & acceptable use terms
│
├── index.html                # HTML5 entry with metadata & favicon
├── package.json              # Project dependencies & scripts
├── tailwind.config.js        # HuntMora brand palette & design tokens
└── vite.config.js            # Vite build configuration
```
