export type RepoLink =
  | { kind: 'public'; url: string }
  | { kind: 'private' }

export interface ArchitectureStep {
  id: string
  label: string
  sublabel: string
  detail: string
}

export interface ProjectItem {
  slug: string
  index: string
  title: string
  stackLine: string
  year: string
  role: string
  repo: RepoLink
  demo?: { url: string; label: string }
  overview: string
  problem: string
  decisions: { title: string; detail: string }[]
  outcomes: string[]
  revisit: string
  architecture: ArchitectureStep[]
}

export interface SecondaryBuild {
  title: string
  stack: string
  summary: string
  repoUrl: string
}

export interface ExperienceEntry {
  period: string
  role: string
  org: string
  summary: string
  tags: string[]
}

export interface CapabilityLane {
  index: string
  title: string
  skills: string
}

export const profile = {
  name: 'Parsha Venkata Vas',
  email: 'venkatavas467@gmail.com',
  githubUrl: 'https://github.com/venkatavas',
  linkedinUrl: 'https://www.linkedin.com/in/venkatavas',
  resumeUrl: '/resume.pdf',
} as const

export const flagshipProjects: readonly ProjectItem[] = [
  {
    slug: 'rtgs-governance-analytics',
    index: '01',
    title: 'RTGS Governance Analytics',
    stackLine: 'Python 3.11+ · 5-Agent ETL · Groq LLM',
    year: '2025',
    role: 'Backend & ML Pipeline',
    repo: { kind: 'public', url: 'https://github.com/venkatavas/AI-Analyst' },
    demo: {
      url: 'https://drive.google.com/file/d/133J2FJHBIn4Cn56Kdl9lOTDmdV62KpCx/view?usp=sharing',
      label: 'Watch 2-min demo',
    },
    overview:
      'Command-line governance analytics platform automating ingestion, cleaning, transformation, 5-cluster ML, IQR anomaly detection, and narrative reporting across five regional CSV datasets.',
    problem:
      'Reviewing hundreds of ward records manually made outliers slow to catch, while single-script LLM wrappers broke whenever external API access was unavailable.',
    decisions: [
      {
        title: 'Five isolated pipeline agents',
        detail:
          'Split execution across Ingestion, Cleaning, Transformation, Insights, and SimpleMl agents with per-dataset backups for repeatable runs.',
      },
      {
        title: 'Groq LLM paired with pure-Python fallback',
        detail:
          'Uses llama-3.3-70b-versatile for readable narrative briefs and falls back to local statistical computation when the LLM is offline.',
      },
      {
        title: '5-cluster ML & IQR anomaly flagging',
        detail:
          'Combines interquartile-range thresholds and unsupervised clustering to surface critical wards automatically (29 flagged in the Khammam sample).',
      },
    ],
    outcomes: [
      'Processed 687+ governance records and 630+ ward-level units across 5 datasets in under 5 minutes.',
      'Flagged 29 critical wards and 59.7% female illiteracy rate inside the Khammam sample dataset.',
      'Exported HTML, JSON, Markdown, and CSV reports alongside per-dataset backup folders.',
    ],
    revisit:
      'Add async per-dataset streaming and cache repeated Groq briefs by input hash so unchanged re-runs skip redundant API calls.',
    architecture: [
      { id: 'ingest', label: 'Ingestion', sublabel: '5 CSV datasets', detail: 'Reads 5 raw governance CSVs and validates column schemas.' },
      { id: 'clean', label: 'Cleaning', sublabel: 'Null & dedup audit', detail: 'Removes duplicates, checks missing values, and stores clean copies.' },
      { id: 'transform', label: 'Transform', sublabel: '630+ ward units', detail: 'Aggregates derived ratios and ward-level features.' },
      { id: 'insights', label: 'Insights & ML', sublabel: 'Groq or fallback', detail: 'Generates llama-3.3-70b-versatile briefs with pure-Python statistical fallback.' },
      { id: 'reports', label: 'Reports', sublabel: 'HTML · JSON · MD · CSV', detail: 'Writes structured exports, IQR outliers, and backups in under 5 min.' },
    ],
  },
  {
    slug: 'ehr-integration-dashboard',
    index: '02',
    title: 'EHR Integration Dashboard',
    stackLine: 'Next.js 15 · TypeScript · FHIR R4 · OAuth 2.0',
    year: '2025',
    role: 'Full-Stack Healthcare UI',
    repo: { kind: 'public', url: 'https://github.com/venkatavas/EHR-dashboard' },
    overview:
      'Responsive Electronic Health Records dashboard built with Next.js 15, TypeScript, TanStack Query, and Tailwind CSS implementing end-to-end FHIR R4 workflows with safe Demo Mode fallback.',
    problem:
      'Testing real healthcare APIs requires OAuth 2.0 lifecycle handling, conflict-free appointment checks, and safe review environments without live clinical credentials.',
    decisions: [
      {
        title: 'Dual Demo Mode & Oracle Health sandbox',
        detail:
          'Switches cleanly between local mock fixtures and open Cerner/Oracle Health FHIR R4 endpoints behind one typed client wrapper.',
      },
      {
        title: 'OAuth 2.0 with JWT auto-refresh',
        detail:
          'Centralizes session renewal and request validation in the FHIR client before clinical reads or scheduling mutations leave the browser.',
      },
      {
        title: 'Spec-first delivery & automated tests',
        detail:
          'Accompanied by an API Discovery Document, Postman collection, and Jest + React Testing Library unit coverage.',
      },
    ],
    outcomes: [
      'Shipped full CRUD across Patients, Scheduling (conflict detection), Clinical ops, and Billing.',
      'Synchronized cached clinical queries cleanly with TanStack Query.',
      'Validated core client paths with Jest and React Testing Library suites.',
    ],
    revisit:
      'Proxy OAuth tokens through an HttpOnly server session and extend scheduling conflict checks to recurring slot rules.',
    architecture: [
      { id: 'ui', label: 'Clinical UI', sublabel: 'Next.js 15', detail: 'Four typed views covering Patients, Scheduling, Clinical ops, and Billing.' },
      { id: 'query', label: 'Query Cache', sublabel: 'TanStack Query', detail: 'Coordinates optimistic reads, stale invalidation, and error handling.' },
      { id: 'auth', label: 'OAuth 2.0', sublabel: 'JWT auto-refresh', detail: 'Handles FHIR token lifecycle and renews sessions transparently.' },
      { id: 'client', label: 'FHIR Client', sublabel: 'Schema validation', detail: 'Guards scheduling conflicts and R4 payloads across Demo and Sandbox.' },
      { id: 'endpoint', label: 'Endpoint', sublabel: 'Oracle R4 / Mock', detail: 'Targets open Oracle Health sandbox or local fixtures without config drift.' },
    ],
  },
  {
    slug: 'markdown-renderer',
    index: '03',
    title: 'Markdown Renderer',
    stackLine: 'React · unified() · rehype-sanitize · KaTeX',
    year: '2026',
    role: 'Frontend Systems',
    repo: { kind: 'public', url: 'https://github.com/venkatavas/Markdown_renderer' },
    overview:
      'Client-only React app engineered to render untrusted, raw-HTML-mixed AI markdown safely and copy rich inline-styled HTML that survives pastes into Word, Google Docs, and Notion.',
    problem:
      'Standard markdown previews either drop styles on clipboard copy or risk XSS injection and UI freezes when fed huge, malformed LLM outputs.',
    decisions: [
      {
        title: 'Dual pipelines, one plugin registry',
        detail:
          'Screen rendering (react-markdown) and clipboard compilation (unified() with inline styles) share a single plugin config so output never drifts.',
      },
      {
        title: 'Defense-in-depth sanitization & caps',
        detail:
          'Chains rehype-raw with rehype-sanitize schemas, caps Prism syntax highlighting at 2,000 lines / 300 blocks, and isolates crashes with dual error boundaries.',
      },
      {
        title: 'Race-free FileReader state machine',
        detail:
          'Aborts stale in-flight file reads so an older slow upload cannot overwrite a newer selection, paired with aria-live status announcements.',
      },
    ],
    outcomes: [
      'Preserves rich formatting across Word, Google Docs, and Notion via multi-MIME ClipboardItem export.',
      'Blocks unsafe script tags and inline event handlers before DOM mount.',
      'Supports KaTeX math, callouts, and keyboard-accessible drag-and-drop uploads.',
    ],
    revisit:
      'Move unified() parsing into a Web Worker so documents near the 300 KB cap never contend with main-thread input.',
    architecture: [
      { id: 'upload', label: 'Input Guard', sublabel: '300 KB · FileReader', detail: 'Enforces 300 KB limit and cancels stale FileReader races.' },
      { id: 'registry', label: 'Plugin Registry', sublabel: 'GFM · KaTeX', detail: 'Shares one plugin config between screen and clipboard export.' },
      { id: 'sanitize', label: 'Sanitizer', sublabel: 'rehype-sanitize', detail: 'Strips <script> and unsafe attributes from rehype-raw AST.' },
      { id: 'screen', label: 'Preview', sublabel: 'Prism capped', detail: 'Caps highlighting at 2,000 lines / 300 blocks inside error boundaries.' },
      { id: 'clipboard', label: 'Export', sublabel: 'Inline HTML', detail: 'Writes inline-styled HTML so pastes survive Word, Docs, and Notion.' },
    ],
  },
  {
    slug: 'ai-support-assistant',
    index: '04',
    title: 'AI Support Assistant',
    stackLine: 'Python · Flask · React · MongoDB',
    year: '2025',
    role: 'Backend & Integration',
    repo: { kind: 'private' },
    overview:
      'Full-stack support chatbot connecting a React interface, Flask route layer, and MongoDB persistence behind strict request validation and traceable error paths.',
    problem:
      'Multi-service chatbot endpoints fail silently when downstream payload shapes change or invalid user inputs slip past route handlers.',
    decisions: [
      {
        title: 'Boundary schema validation',
        detail:
          'Validates every incoming REST payload before invoking service routing or MongoDB persistence.',
      },
      {
        title: 'Structured error handling & logs',
        detail:
          'Returns consistent JSON error envelopes paired with diagnostic logs to shorten defect reproduction.',
      },
    ],
    outcomes: [
      'Stabilized conversational flows between React UI, Flask APIs, and MongoDB.',
      'Improved fault visibility across happy-path and malformed-input test runs.',
    ],
    revisit:
      'Add rate limiting, correlation IDs across Flask and MongoDB logs, and contract tests covering error envelopes.',
    architecture: [
      { id: 'client', label: 'React UI', sublabel: 'Chat client', detail: 'Renders session messages, loading indicators, and error prompts.' },
      { id: 'flask', label: 'Flask API', sublabel: 'REST routes', detail: 'Coordinates chat dispatch and normalizes JSON response shapes.' },
      { id: 'guard', label: 'Validator', sublabel: 'Strict schema', detail: 'Rejects malformed payloads with clear diagnostic codes.' },
      { id: 'mongo', label: 'MongoDB', sublabel: 'Persistence', detail: 'Stores session state and conversation records.' },
    ],
  },
  {
    slug: 'movie-review-system',
    index: '05',
    title: 'Movie Review System',
    stackLine: 'Spring Boot · React · MongoDB · RBAC',
    year: '2024',
    role: 'Full-Stack Java',
    repo: { kind: 'private' },
    overview:
      'Full-stack Java and React application managing movie catalogs and user reviews behind Spring Boot role-based access control and MongoDB storage.',
    problem:
      'Shared review endpoints need explicit permission boundaries separating public readers, authenticated reviewers, and admin moderators.',
    decisions: [
      {
        title: 'Role-based access control',
        detail:
          'Restricts read, create, and moderation routes explicitly by role across the Spring Boot API layer.',
      },
      {
        title: 'Integration test coverage',
        detail:
          'Verifies protected and public routes end to end against malformed requests and unauthorized roles.',
      },
    ],
    outcomes: [
      'Separated public browsing, authenticated review posting, and admin actions cleanly.',
      'Validated API behavior across integration tests before delivery.',
    ],
    revisit:
      'Centralize Spring Security method guards, paginate review lists, and add MongoDB indexes on lookup keys.',
    architecture: [
      { id: 'react', label: 'React Client', sublabel: 'Catalog & reviews', detail: 'Surfaces movie views and role-aware editing controls.' },
      { id: 'spring', label: 'Spring Boot', sublabel: 'REST controllers', detail: 'Exposes catalog, auth, and review endpoints.' },
      { id: 'rbac', label: 'RBAC Guard', sublabel: 'Role checks', detail: 'Enforces Guest, User, and Admin authorization per route.' },
      { id: 'mongo', label: 'MongoDB', sublabel: 'Documents', detail: 'Persists catalog entries, accounts, and reviews.' },
    ],
  },
] as const

export const secondaryBuilds: readonly SecondaryBuild[] = [
  {
    title: 'Kanban Board',
    stack: 'React · TypeScript · Redux Toolkit · MUI',
    summary: 'Task board with drag-and-drop workflow stages and filtering.',
    repoUrl: 'https://github.com/venkatavas/Kanban-board',
  },
  {
    title: 'Tinypal',
    stack: 'React Native',
    summary: 'Mobile app delivering parenting articles and flashcards.',
    repoUrl: 'https://github.com/venkatavas/tiny',
  },
] as const

export const experience: readonly ExperienceEntry[] = [
  {
    period: 'Jun 2025 – Aug 2025',
    role: 'Software Developer Intern',
    org: 'Multiplier AI',
    summary:
      'Built and validated Python REST APIs, automated operational workflows, and ran SQL validation, log analysis, defect reproduction, root-cause investigation, and integration/regression testing across SDLC phases.',
    tags: ['Python', 'REST APIs', 'SQL'],
  },
  {
    period: 'May 2024 – Jun 2024',
    role: 'Summer Research Intern',
    org: 'Research Centre Imarat (RCI), DRDO',
    summary:
      'Built a standalone Python system-auditing tool integrated with the Windows Registry, validated across multiple lab environments.',
    tags: ['Python', 'Windows Registry'],
  },
] as const

export const education = {
  period: '2021 – 2025',
  degree: 'B.Tech in Information Technology',
  school: 'Gokaraju Rangaraju Institute of Technology',
  summary:
    'No active backlogs. Coordinated 15-member teams for college events and sustainability initiatives; secured sponsorships exceeding INR 25,000.',
  tags: ['15-member teams', 'INR 25,000+ sponsorships'],
} as const

export const capabilityLanes: readonly CapabilityLane[] = [
  {
    index: '01',
    title: 'Backend',
    skills: 'Python · Java · Spring Boot · Flask · REST APIs',
  },
  {
    index: '02',
    title: 'Data',
    skills: 'SQL · MongoDB · FHIR R4 · ETL pipelines',
  },
  {
    index: '03',
    title: 'Frontend',
    skills: 'React · Next.js · TypeScript · Tailwind',
  },
  {
    index: '04',
    title: 'Testing',
    skills: 'Jest · Postman · Integration & RCA',
  },
] as const
