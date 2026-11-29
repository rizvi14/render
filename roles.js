// Every role on the page. Edit copy here; index.html only holds the shell.
//
// flows: one or more strips of stages, read left to right.
//   Each stage is a list of nodes: { name, note? }. `name` is a real system or
//   step (set in mono), `note` says what it held or did. No invented table names.
// next: planned work, shown on its own labelled line, never as a bullet.

export const roles = [
  {
    id: 'nova-credit',
    company: 'Nova Credit',
    title: 'Senior Product Analytics Manager',
    dates: 'Jul 2026 – present',
    short: 'Billing, GTM and repeat-user metrics defined once, in dbt on Redshift',
    bullets: [
      'Rebuilding Nova Credit’s data warehouse from scratch in dbt Core on AWS Redshift, the base layer for billing, GTM and product reporting',
      'Reconciling GTM’s metric definitions with the logic in code to create one source of truth for billing, and doing the same for repeat users: what counts as one, and how it’s measured',
      'Catching technical gaps in queries built by non-technical teams, like Grafana charts and AI-generated SQL pointed at the production database instead of the warehouse, and resolving them through canonical Redshift models every chart reads from',
      'Own full client data validations: getting client data up to spec for our attribute calculations, and cutting turnaround from 3 days to 1 by rebuilding the process in Python/Polars and DuckDB',
    ],
    flows: [
      {
        label: 'Source of truth',
        stages: [
          [{ name: 'Production DB', note: 'product & billing events' }, { name: 'GTM definitions', note: 'how the business counts' }],
          [{ name: 'AWS Redshift', note: 'warehouse' }],
          [{ name: 'dbt Core', note: 'canonical, tested models' }],
          [{ name: 'Grafana', note: 'monitoring' }, { name: 'GTM & Finance', note: 'reporting' }],
        ],
      },
      {
        label: 'Client validations',
        stages: [
          [{ name: 'Client data', note: 'as delivered' }],
          [{ name: 'Python · Polars · DuckDB', note: 'spec checks' }],
          [{ name: 'Spec-ready data', note: 'fit for our models' }],
          [{ name: 'Attribute calculations' }],
        ],
      },
    ],
    next: 'Latency, fill rate and conversion metrics on the same models.',
    stack: ['dbt Core', 'AWS Redshift', 'SQL', 'Python', 'Polars', 'DuckDB', 'Grafana'],
  },

  {
    id: 'oracle',
    company: 'Oracle',
    title: 'Principal Data Technical Program Manager',
    dates: 'Aug 2025 – Apr 2026',
    short: 'Cloud cost-savings reporting across ~200 services for ~30 SVPs',
    bullets: [
      'Built SVP/EVP reporting for Cost of Cloud, Oracle’s internal infrastructure-savings program: 12 recurring reviews with SVPs, EVPs and their chiefs of staff, used to identify savings opportunities and recap progress against them',
      'Designed suppression and deferral logic for ~200 services across ~30 SVPs. Each metric alerted on a volume or % threshold; a suppressed service was hidden entirely, a deferred one stayed visible without alerting',
      'Automated the MBR pipeline, turning a day of manual aggregation into always-current views in the Horizon Data Warehouse, blended in Oracle Analytics Cloud',
    ],
    flows: [
      {
        label: 'Suppression & deferral',
        stages: [
          [{ name: 'SharePoint', note: 'services to suppress or defer' }],
          [{ name: 'SQL Developer', note: 'import to table' }],
          [{ name: 'Horizon DW', note: 'imported list + service metrics' }],
          [{ name: 'PL/SQL jobs', note: 'suppressed vs. deferred mappings' }],
          [{ name: 'Oracle Analytics Cloud', note: 'SVP reviews & MBR' }],
        ],
      },
    ],
    stack: ['PL/SQL', 'SQL Developer', 'Horizon DW', 'Oracle Analytics Cloud', 'SharePoint'],
  },

  {
    id: 'evernest',
    company: 'Evernest',
    title: 'Senior Data Analyst',
    dates: 'Apr 2025 – Aug 2025',
    short: 'Occupancy and technician-time models in dbt on BigQuery',
    bullets: [
      'Owned dbt Cloud models on BigQuery for Operations and Sales, covering properties managed, leased and inspected, served in Metabase',
      'Raised occupancy reporting accuracy 8% by tracing units whose app records were overwritten or written out of chronological order, reconciling SQL Server app data against the models in Deepnote',
      'Modeled the daily time 30+ maintenance techs logged on their work ledgers against what should be billed each week, in dbt, surfaced to Operations in Metabase',
    ],
    flows: [
      {
        label: 'Operations & sales models',
        stages: [
          [{ name: 'SQL Server', note: 'app data, work ledgers' }],
          [{ name: 'dbt Cloud', note: 'models in BigQuery' }, { name: 'Deepnote', note: 'edge-case checks' }],
          [{ name: 'Metabase', note: 'Operations & Sales' }],
        ],
      },
    ],
    stack: ['dbt Cloud', 'BigQuery', 'SQL Server', 'Deepnote', 'Metabase'],
  },

  {
    id: 'stripe',
    company: 'Stripe',
    title: 'Senior Data Analyst',
    dates: 'Feb 2022 – Jan 2025',
    short: 'First account health model for 120 strategic accounts',
    bullets: [
      'Built Stripe’s first Customer Success account health model for 120 strategic accounts, combining 15+ product-usage and payments KPIs with qualitative inputs from CSMs via Google Sheets: Airflow → Presto SQL → Tableau Server',
      'Led the migration off the original GTM territory model, finding and replacing it in 20+ downstream places across analytics and engineering: Anaplan schema alignment, Salesforce table updates and column-level SQL changes',
      'Re-architected the methodology for identifying top users, from months to 2 weeks, with a reusable Presto SQL template strategy leadership re-runs each planning cycle',
    ],
    flows: [
      {
        label: 'Account health',
        stages: [
          [{ name: 'Product usage' }, { name: 'Payments KPIs' }, { name: 'Google Sheets', note: 'qualitative CSM inputs' }],
          [{ name: 'Airflow', note: 'orchestration' }],
          [{ name: 'Presto SQL', note: 'scoring model' }],
          [{ name: 'Tableau Server', note: 'Customer Success' }],
        ],
      },
      {
        label: 'Territory migration',
        stages: [
          [{ name: 'Original territory model' }],
          [{ name: '20+ downstream references', note: 'analytics & engineering' }],
          [{ name: 'Anaplan', note: 'schema alignment' }, { name: 'Salesforce', note: 'table updates' }, { name: 'SQL', note: 'column-level changes' }],
          [{ name: 'New territory model' }],
        ],
      },
    ],
    stack: ['Presto SQL', 'Airflow', 'Google Sheets', 'Tableau Server', 'Anaplan', 'Salesforce'],
  },

  {
    id: 'goodrx',
    earlier: true,
    company: 'GoodRx',
    title: 'Senior Business Intelligence Analyst',
    dates: 'Dec 2020 – Feb 2022',
    bullets: [
      'Delivered executive reporting on pricing and prescriptions across $10M+ in revenue for Finance, BI and Marketing, unifying replicated RxSaver data with GoodRx data in Redshift in a single SQL script',
      'Built self-serve Looker dashboards and standardized metric definitions, with custom SQL and LookML to bring in data by sales territory',
      'Identified and reallocated $200K+ in sales investment by analyzing vendor and territory performance',
    ],
    flows: [
      {
        stages: [
          [{ name: 'RxSaver', note: 'replicated' }, { name: 'GoodRx' }],
          [{ name: 'Redshift', note: 'one SQL script' }],
          [{ name: 'Looker', note: 'LookML, self-serve' }],
        ],
      },
    ],
    stack: ['Redshift', 'SQL', 'LookML', 'Looker'],
  },

  {
    id: 'ibm',
    earlier: true,
    company: 'IBM',
    title: 'Data Analytics Specialist',
    dates: 'Mar 2019 – Dec 2020',
    bullets: [
      'Created the first SQL data models for sales velocity and enablement metrics using SalesConnect',
      'Built reporting on seller engagement with content from Seismic data, written in IBM DB2 SQL and presented to GMSE leadership in Tableau',
    ],
    flows: [
      {
        stages: [
          [{ name: 'SalesConnect' }, { name: 'Seismic' }],
          [{ name: 'IBM DB2', note: 'SQL models' }],
          [{ name: 'Tableau', note: 'GMSE leadership' }],
        ],
      },
    ],
    stack: ['IBM DB2', 'SQL', 'Tableau'],
  },

  {
    id: 'expedia',
    earlier: true,
    company: 'Expedia Group',
    title: 'Senior Programmatic Analyst',
    dates: 'Jul 2015 – Mar 2019',
    bullets: [
      'Unified reporting from 9 supply-side platforms into one pipeline in Excel and Tableau, cutting reporting time from 2 days to 2 hours',
      'Built scenario analyses to evaluate 10+ ad tech partnerships for a $6M+ programmatic business',
    ],
    flows: [
      {
        stages: [
          [{ name: '9 SSPs', note: 'supply-side platforms' }],
          [{ name: 'Excel', note: 'one pipeline' }],
          [{ name: 'Tableau' }],
        ],
      },
    ],
    stack: ['Excel', 'Tableau'],
  },

  {
    id: 'facebook',
    earlier: true,
    company: 'Facebook',
    title: 'Advertising Analyst',
    dates: 'Jul 2013 – May 2015',
    bullets: [
      'Managed and optimized $11M+ in ad spend using performance data across Facebook and Instagram',
      'Wrote SQL to build 45+ custom audience segments for larger clients, teaching myself Presto and Hive along the way',
      'Supported the pilot of the Co-Branded Video ad product by documenting its technical requirements and workflow',
    ],
    stack: ['SQL', 'Presto', 'Hive'],
  },
];

// The logo wall, in order of name recognition (not chronology), four per row.
// `id` links the logo to its role panel. Every logo gets the same visual area,
// so height = area / sqrt(ratio): `ratio` is the mark's measured ink
// width ÷ height, and `weight` nudges marks that read heavier (<1) or lighter
// (>1) than their area suggests.
export const logos = [
  { id: 'facebook', src: 'logos/facebook.svg', ratio: 5.17, weight: 0.95 },
  { id: 'stripe', src: 'logos/stripe.svg', ratio: 2.4, weight: 0.95 },
  { id: 'oracle', src: 'logos/oracle.svg', ratio: 7.69, weight: 1.05 },
  { id: 'ibm', src: 'logos/ibm.svg', ratio: 2.68, weight: 1.05 },
  { id: 'expedia', src: 'logos/expedia.svg', ratio: 4.97, weight: 1 },
  { id: 'goodrx', src: 'logos/goodrx.svg', ratio: 4.9, weight: 0.95 },
  { id: 'nova-credit', src: 'logos/nova-credit.svg', ratio: 4.91, weight: 1.1 },
  { id: 'evernest', src: 'logos/evernest.png', ratio: 3.73, weight: 1.05 },
];
