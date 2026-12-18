import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const ink = '#1A1A1A';
const yellow = '#F5C400';
const blue = '#0047FF';
const red = '#E52421';
const canvas = '#F4F3EF';
const muted = '#E8E6DF';
const secondary = '#4A4A4A';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const pipeline = [
  { step: '01', title: 'Meta Graph API', detail: 'Campaign-level daily insights, v23.0, unified attribution.' },
  { step: '02', title: 'fetch.py', detail: 'Pagination, transform, dedupe, raw JSON, normalized rows.' },
  { step: '03', title: 'validate_fields.py', detail: 'Probe unsupported fields and keep a known-good schema.' },
  { step: '04', title: 'SQLite', detail: 'raw_insights, campaigns, sync_log, full precision.' },
  { step: '05', title: 'Next.js dashboard', detail: 'Read-only API routes, charts, tables, CSV export.' },
];

const capabilities = [
  {
    icon: 'download',
    title: 'Ingest',
    body: 'Pull campaign-level daily insights from the Meta Graph API with pagination, explicit date ranges, and a configurable sync mode.',
  },
  {
    icon: 'shield',
    title: 'Validate',
    body: 'Probe the live API for unsupported fields, migrate the schema when needed, and dedupe on campaign plus date before writing.',
  },
  {
    icon: 'database',
    title: 'Store',
    body: 'Keep the exact Meta payload in raw_insights and normalized metrics in campaigns, with a sync_log entry for every run.',
  },
  {
    icon: 'monitoring',
    title: 'Analyze',
    body: 'Serve read-only API routes that power KPIs, trends, funnel, engagement, revenue, efficiency tables, health checks, and CSV export.',
  },
];

const flow = [
  {
    step: '01',
    title: 'Connect',
    body: 'Store the Meta access token and ad account ID in a local .env file. Nothing secret is committed or rendered.',
  },
  {
    step: '02',
    title: 'Sync',
    body: 'Run auto for a rolling lookback or manual for an explicit backfill. Pagination follows Meta through every page of results.',
  },
  {
    step: '03',
    title: 'Normalize',
    body: 'Parse actions and action_values into leads, purchases, messaging, video, and engagement, then derive ratios and costs.',
  },
  {
    step: '04',
    title: 'Persist',
    body: 'Write raw JSON, UPSERT normalized campaign rows, and record the run in sync_log. A JSON mirror is written for convenience.',
  },
  {
    step: '05',
    title: 'Visualize',
    body: 'Next.js route handlers read SQLite read-only and return section payloads for the dashboard and CSV export.',
  },
];

const nativeMetrics = ['spend', 'impressions', 'reach', 'clicks', 'CTR', 'CPC / CPM', 'video retention', 'engagement', 'quality ranking'];

const calculatedMetrics = ['leads', 'purchases', 'cost per lead', 'cost per purchase', 'conversion rates', 'landing-page rate', 'messaging volume', 'video views'];

const backendFiles = [
  { name: 'fetch.py', note: 'API pagination, transform, dedupe, persistence, sync log' },
  { name: 'write_to_db.py', note: 'Schema, raw insights, campaigns UPSERT, sync log' },
  { name: 'create_db.py', note: 'Database bootstrap and schema' },
  { name: 'validate_fields.py', note: 'Live field probing and accepted/rejected report' },
  { name: 'requirements.txt', note: 'requests, python-dotenv' },
];

const frontendFiles = [
  { name: 'src/app/dashboard/page.tsx', note: 'Dashboard sections and layout' },
  { name: 'src/app/api/campaigns/*', note: 'Summary, rollup, trends, funnel, revenue, engagement, actions, health' },
  { name: 'src/components', note: 'KPIs, charts, funnel, tables, data health, CSV export' },
  { name: 'src/hooks/useDashboardData.ts', note: 'Staggered section fetching and state' },
  { name: 'src/lib/db.ts', note: 'Read-only SQLite access and query helpers' },
];

const integrity = [
  {
    title: 'Native metrics',
    body: 'Spend, impressions, reach, clicks, CTR, CPC/CPM, video retention, engagement, and quality ranking are stored as returned by Meta.',
    tone: yellow,
  },
  {
    title: 'Calculated metrics',
    body: 'Leads, purchases, cost per lead/purchase, conversion rates, landing-page rate, messaging, and video views are derived and marked as calculated.',
    tone: blue,
  },
  {
    title: 'Audit trail',
    body: 'Raw JSON, normalized rows, metric provenance, and sync runs are retained so a dashboard number can be traced back to its source.',
    tone: red,
  },
];

const privacyPoints = [
  'Credentials live in a local .env file and are never committed or displayed.',
  'Campaign data and raw payloads stay in local SQLite/JSON files.',
  'The dashboard reads the database read-only; there is no public demo or hosted instance.',
  'This case study publishes architecture and code links only, with no campaign names, metrics, or exports.',
];

const runSteps = [
  {
    title: 'Backend: prepare the pipeline',
    body: 'Create a virtual environment, install the two dependencies, add credentials to a local .env, then bootstrap and run the sync.',
    code: 'python -m venv .venv\n.venv\\Scripts\\activate\npip install -r requirements.txt\n\npython create_db.py\npython fetch.py auto',
  },
  {
    title: 'Frontend: run the dashboard',
    body: 'Install dependencies and start the Next.js app. The API routes read SQLite in read-only mode.',
    code: 'npm install\nnpm run dev',
  },
];

const scopeItems = [
  'Campaign-level daily data; breakdowns are disabled so rows match the Ads Manager campaign view.',
  'Attribution follows the unified setting used by Ads Manager.',
  'The build is a deterministic pipeline; it does not call an external LLM or generative model.',
  'Sync is manual or rolling. Scheduling (cron/Task Scheduler) is not included.',
  'A valid Meta token and ad-account access are required for live syncs.',
];

const repoLinks = [
  {
    title: 'Backend',
    repo: 'Meta-Ads-Performance-Intelligence-System',
    note: 'Python ingestion, schema, validation, and persistence.',
    url: 'https://github.com/Ayushvish0512/Meta-Ads-Performance-Intelligence-System',
    status: 'Private repo',
  },
  {
    title: 'Frontend',
    repo: 'Meta-ads-frontend',
    note: 'Next.js dashboard, API routes, charts, and export.',
    url: 'https://github.com/Ayushvish0512/Meta-ads-frontend',
    status: 'Public repo',
  },
];

const MetaAdsProject = () => {
  const reduce = useReducedMotion();

  useEffect(() => {
    document.title = 'Meta Ads AI Agent | Ayush Vishwakarma';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'Local-first Meta Ads performance intelligence system: Python ingestion, SQLite storage, and a Next.js dashboard. Architecture, data model, local run steps, and repository links. No campaign data is published.',
      );
    }
  }, []);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: reduce ? 0 : 0.04 } },
  };

  const fadeUp: Variants = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.5, ease: EASE },
    },
  };

  return (
    <main className="overflow-x-hidden">
      <section className="relative overflow-hidden border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(26,26,26,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,26,26,0.06) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-40 right-[-12%] h-[32rem] w-[32rem] rounded-full bg-[#0047FF]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-7">
              <motion.div
                variants={fadeUp}
                className="mb-6 inline-flex flex-wrap items-center gap-2 border-2 border-[#1A1A1A] bg-[#F5C400] px-3 py-1.5 font-headline text-xs font-bold uppercase tracking-widest brutal-shadow-sm"
              >
                <span>Case Study</span>
                <span className="h-2 w-2 border-2 border-[#1A1A1A] bg-white" />
                <span>Local-First</span>
                <span className="h-2 w-2 border-2 border-[#1A1A1A] bg-white" />
                <span>Meta Ads</span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-headline text-4xl font-black uppercase leading-[0.95] tracking-tighter [text-wrap:balance] sm:text-5xl md:text-6xl lg:text-7xl text-[#1A1A1A]"
              >
                Meta Ads <span className="inline-block bg-[#F5C400] px-2 md:px-3">AI Agent</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[#4A4A4A] md:text-lg"
              >
                An automated performance pipeline for Meta Ads. Python pulls campaign-level insights, validates the
                fields, stores raw and normalized data in SQLite, and feeds a Next.js dashboard. Campaign data stays
                local; no public demo or data is published.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <a
                  href={repoLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#1A1A1A] px-5 py-3.5 font-headline text-xs font-bold uppercase text-white transition-all brutal-shadow brutal-shadow-hover hover:bg-[#0047FF] md:text-sm"
                >
                  Backend code
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
                <a
                  href={repoLinks[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-white px-5 py-3.5 font-headline text-xs font-bold uppercase transition-all brutal-shadow brutal-shadow-hover hover:bg-[#F5C400] md:text-sm"
                >
                  Frontend code
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#F4F3EF] px-5 py-3.5 font-headline text-xs font-bold uppercase transition-all brutal-shadow brutal-shadow-hover hover:bg-white md:text-sm"
                >
                  Back to systems
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    arrow_back
                  </span>
                </Link>
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="mt-4 font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]"
              >
                Local deployment · No public demo · No campaign data published
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t-2 border-[#1A1A1A] pt-5 md:grid-cols-4"
              >
                {[
                  { value: 'Python', label: 'ETL pipeline' },
                  { value: 'SQLite', label: 'Local warehouse' },
                  { value: 'Next.js', label: 'Dashboard' },
                  { value: 'v23.0', label: 'Graph API' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="font-headline text-lg font-black md:text-xl text-[#1A1A1A]">{item.value}</div>
                    <div className="mt-0.5 font-headline text-[10px] font-bold uppercase leading-snug tracking-wider text-[#4A4A4A]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative lg:col-span-5">
              <div className="relative bg-white border-[3px] border-[#1A1A1A] brutal-shadow-lg">
                <div className="flex items-center justify-between gap-3 border-b-2 border-[#1A1A1A] px-4 py-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                    <span className="inline-block h-2.5 w-2.5 border-2 border-[#1A1A1A] bg-[#0047FF]" />
                    pipeline_graph.txt
                  </div>
                  <span className="inline-flex items-center gap-1.5 border-2 border-[#1A1A1A] bg-[#F5C400] px-2 py-1 font-headline text-[10px] font-bold uppercase">
                    <span className="h-1.5 w-1.5 animate-pulse bg-[#1A1A1A]" />
                    local
                  </span>
                </div>

                <div className="space-y-2 p-4 md:p-5">
                  {pipeline.map((row, index) => (
                    <motion.div
                      key={row.step}
                      initial={reduce ? false : { opacity: 0, x: 12 }}
                      animate={reduce ? undefined : { opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + index * 0.08, duration: reduce ? 0 : 0.4, ease: EASE }}
                      className="flex items-start gap-3 border-2 border-[#1A1A1A] bg-[#F4F3EF] px-3 py-2.5"
                    >
                      <span className="flex-none font-mono text-[10px] font-bold text-[#4A4A4A]">{row.step}</span>
                      <div className="min-w-0">
                        <div className="font-headline text-xs font-bold uppercase text-[#1A1A1A]">{row.title}</div>
                        <div className="mt-0.5 text-xs leading-snug text-[#4A4A4A]">{row.detail}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="border-t-2 border-[#1A1A1A] bg-[#1A1A1A] px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-white">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#F5C400]" aria-hidden="true">
                      lock
                    </span>
                    no campaign data leaves this machine
                  </span>
                </div>
              </div>

              <motion.div
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -left-3 rotate-2 border-2 border-[#1A1A1A] bg-[#0047FF] px-3 py-2 font-headline text-[10px] font-bold uppercase text-white brutal-shadow-sm md:-left-6"
              >
                read-only dashboard
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section aria-labelledby="capabilities-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                01 / What it does
              </p>
              <h2
                id="capabilities-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl text-[#1A1A1A]"
              >
                Four stages, one pipeline.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The system is deliberately split into ingest, validation, storage, and analysis so every dashboard
              number can be traced back to its source.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 md:gap-8">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className="flex flex-col border-2 border-[#1A1A1A] bg-[#F4F3EF] p-6 brutal-shadow transition-[box-shadow,border-color] duration-300 hover:border-[#F5C400] hover:shadow-[8px_8px_0_#1A1A1A]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center border-2 border-[#1A1A1A] bg-[#F5C400] text-[#1A1A1A]">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-headline text-lg font-black uppercase text-[#1A1A1A]">{item.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                    0{index + 1}
                  </span>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#4A4A4A]">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="flow-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                02 / Data flow
              </p>
              <h2
                id="flow-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl text-[#1A1A1A]"
              >
                From Meta response to dashboard.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              A single sync moves from the Graph API through transformation and persistence, then serves read-only
              views without touching the source data again.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="space-y-3 lg:col-span-7"
            >
              {flow.map((row) => (
                <motion.div
                  key={row.step}
                  variants={fadeUp}
                  className="flex gap-4 border-2 border-[#1A1A1A] bg-white p-4 brutal-shadow md:p-5"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center border-2 border-[#1A1A1A] bg-[#F5C400] font-mono text-xs font-black">
                    {row.step}
                  </span>
                  <div>
                    <h3 className="font-headline text-base font-black uppercase md:text-lg text-[#1A1A1A]">{row.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4A4A4A]">{row.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="space-y-6 lg:col-span-5">
              <div className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-headline text-lg font-black uppercase text-[#1A1A1A]">Native metrics</h3>
                  <span className="border-2 border-[#1A1A1A] bg-[#F5C400] px-2 py-1 font-headline text-[10px] font-bold uppercase">
                    Meta
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {nativeMetrics.map((metric) => (
                    <span
                      key={metric}
                      className="border-2 border-[#1A1A1A] bg-[#F4F3EF] px-2 py-1 font-mono text-[10px] font-bold uppercase text-[#1A1A1A]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#4A4A4A]">
                  Stored as-is at full precision. No rounding happens during ingestion.
                </p>
              </div>

              <div className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-headline text-lg font-black uppercase text-[#1A1A1A]">Calculated metrics</h3>
                  <span className="border-2 border-[#1A1A1A] bg-[#0047FF] px-2 py-1 font-headline text-[10px] font-bold uppercase text-white">
                    Derived
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {calculatedMetrics.map((metric) => (
                    <span
                      key={metric}
                      className="border-2 border-[#1A1A1A] bg-[#F4F3EF] px-2 py-1 font-mono text-[10px] font-bold uppercase text-[#1A1A1A]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#4A4A4A]">
                  Derived by the pipeline and tagged in metric_sources so provenance stays visible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="repos-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                03 / Repositories
              </p>
              <h2
                id="repos-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl text-[#1A1A1A]"
              >
                Two repos, one flow.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The Python repository owns ingestion and persistence. The Next.js repository owns the dashboard and
              read-only API routes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="flex flex-col border-2 border-[#1A1A1A] bg-[#F4F3EF] p-6 brutal-shadow md:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">Backend / Python</p>
                  <h3 className="mt-1 font-headline text-2xl font-black uppercase text-[#1A1A1A]">
                    Meta-Ads-Performance-Intelligence-System
                  </h3>
                </div>
                <span className="border-2 border-[#1A1A1A] bg-white px-2 py-1 font-headline text-[10px] font-bold uppercase">
                  Private repo
                </span>
              </div>

              <ul className="space-y-2">
                {backendFiles.map((file) => (
                  <li
                    key={file.name}
                    className="flex flex-col gap-1 border-2 border-[#1A1A1A] bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-mono text-xs font-bold text-[#1A1A1A]">{file.name}</span>
                    <span className="text-xs leading-snug text-[#4A4A4A]">{file.note}</span>
                  </li>
                ))}
              </ul>

              <a
                href={repoLinks[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-between gap-3 border-2 border-[#1A1A1A] bg-[#1A1A1A] px-4 py-3 font-headline text-xs font-bold uppercase text-white transition-colors hover:bg-[#0047FF]"
              >
                Open backend repository
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
              </a>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                Requires GitHub access to view
              </p>
            </div>

            <div className="flex flex-col border-2 border-[#1A1A1A] bg-[#F4F3EF] p-6 brutal-shadow md:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">Frontend / Next.js</p>
                  <h3 className="mt-1 font-headline text-2xl font-black uppercase text-[#1A1A1A]">Meta-ads-frontend</h3>
                </div>
                <span className="border-2 border-[#1A1A1A] bg-white px-2 py-1 font-headline text-[10px] font-bold uppercase">
                  Public repo
                </span>
              </div>

              <ul className="space-y-2">
                {frontendFiles.map((file) => (
                  <li
                    key={file.name}
                    className="flex flex-col gap-1 border-2 border-[#1A1A1A] bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-mono text-xs font-bold text-[#1A1A1A]">{file.name}</span>
                    <span className="text-xs leading-snug text-[#4A4A4A]">{file.note}</span>
                  </li>
                ))}
              </ul>

              <a
                href={repoLinks[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-between gap-3 border-2 border-[#1A1A1A] bg-[#F5C400] px-4 py-3 font-headline text-xs font-bold uppercase text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-white"
              >
                Open frontend repository
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  open_in_new
                </span>
              </a>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                Read-only dashboard code
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="integrity-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                04 / Integrity
              </p>
              <h2
                id="integrity-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl text-[#1A1A1A]"
              >
                Traceable by design.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The pipeline keeps the source payload and the derived row separate, so a number can be checked without
              guessing what was transformed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {integrity.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                initial="hidden"
                whileHover={reduce ? undefined : { y: -6 }}
                className="border-2 border-[#1A1A1A] bg-white p-6 brutal-shadow md:p-8"
              >
                <div
                  className="mb-5 h-3 w-16 border-2 border-[#1A1A1A]"
                  style={{ backgroundColor: item.tone }}
                />
                <h3 className="mb-3 font-headline text-xl font-black uppercase text-[#1A1A1A]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#4A4A4A]">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="privacy-heading" className="border-b-2 border-[#1A1A1A] bg-[#1A1A1A] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#F5C400]">
                05 / Privacy
              </p>
              <h2
                id="privacy-heading"
                className="mt-2 font-headline text-3xl font-black uppercase leading-tight tracking-tight md:text-4xl"
              >
                Campaign data stays local.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#D6D3CD]">
                This build is designed for a private, local workflow. The portfolio page documents the architecture
                and links only; it does not contain, display, or publish any campaign data.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 border-2 border-[#F5C400] bg-[#F5C400] px-3 py-2 font-headline text-xs font-bold uppercase text-[#1A1A1A]">
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  shield
                </span>
                No campaign data in this case study
              </div>
            </div>

            <ul className="space-y-3 lg:col-span-7">
              {privacyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 border-2 border-white/20 bg-white/5 p-4">
                  <span
                    className="material-symbols-outlined flex-none text-[#F5C400]"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="text-sm leading-relaxed text-[#E8E6DF]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="run-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                06 / Run locally
              </p>
              <h2
                id="run-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl text-[#1A1A1A]"
              >
                Start the stack.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              The pipeline and dashboard can run on one machine. Keep credentials local and point the dashboard at
              the generated SQLite file.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {runSteps.map((step, index) => (
              <div key={step.title} className="border-2 border-[#1A1A1A] bg-[#F4F3EF] p-5 brutal-shadow md:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-8 w-8 flex-none items-center justify-center border-2 border-[#1A1A1A] bg-[#1A1A1A] font-mono text-xs font-black text-white">
                    0{index + 1}
                  </span>
                  <h3 className="font-headline text-base font-black uppercase md:text-lg text-[#1A1A1A]">{step.title}</h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-[#4A4A4A]">{step.body}</p>
                <pre className="overflow-x-auto border-2 border-[#1A1A1A] bg-[#1A1A1A] p-4 font-mono text-[11px] leading-relaxed text-[#E8E6DF]">
                  <code>{step.code}</code>
                </pre>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="border-2 border-[#1A1A1A] bg-white p-4">
              <p className="font-headline text-xs font-bold uppercase text-[#1A1A1A]">Database path</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                The Python pipeline writes <span className="font-mono">Database/meta_ads.db</span>. The Next.js app
                reads <span className="font-mono">meta_ads.db</span> from its working directory in{' '}
                <span className="font-mono">src/lib/db.ts</span>; copy or sync the file into place.
              </p>
            </div>
            <div className="border-2 border-[#1A1A1A] bg-white p-4">
              <p className="font-headline text-xs font-bold uppercase text-[#1A1A1A]">Field probe</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                <span className="font-mono">validate_fields.py</span> probes the live API with a fixed sample range
                in the script. Update that range for your account and period before running it.
              </p>
            </div>
            <div className="border-2 border-[#1A1A1A] bg-white p-4">
              <p className="font-headline text-xs font-bold uppercase text-[#1A1A1A]">Scheduling</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A4A4A]">
                There is no scheduler in the repo. Run <span className="font-mono">fetch.py</span> manually or add
                cron/Task Scheduler for recurring syncs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                07 / Scope
              </p>
              <h2
                id="scope-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl text-[#1A1A1A]"
              >
                What this build does.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4A4A4A]">
                The focus is a reliable, auditable data pipeline and a fast local dashboard. It is not a hosted
                SaaS product, and it does not include a generative AI layer.
              </p>
            </div>

            <ul className="space-y-3 lg:col-span-7">
              {scopeItems.map((item) => (
                <li key={item} className="flex items-start gap-3 border-2 border-[#1A1A1A] bg-white p-4">
                  <span
                    className="material-symbols-outlined flex-none text-[#0047FF]"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span className="text-sm leading-relaxed text-[#4A4A4A]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="links-heading" className="border-b-2 border-[#1A1A1A] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                08 / Repository links
              </p>
              <h2
                id="links-heading"
                className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl text-[#1A1A1A]"
              >
                Code links.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
              Both links open GitHub in a new tab. The backend repository is private and requires GitHub access.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {repoLinks.map((link, index) => (
              <a
                key={link.repo}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-6 border-2 border-[#1A1A1A] bg-[#F4F3EF] p-6 brutal-shadow brutal-shadow-hover transition-all hover:bg-[#F5C400] md:p-8"
              >
                <span>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="border-2 border-[#1A1A1A] bg-white px-2 py-1 font-headline text-[10px] font-bold uppercase">
                      0{index + 1} / {link.title}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                      {link.status}
                    </span>
                  </div>
                  <h3 className="font-headline text-xl font-black uppercase leading-tight md:text-2xl text-[#1A1A1A]">
                    {link.repo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">{link.note}</p>
                  <p className="mt-4 break-all font-mono text-[11px] text-[#4A4A4A]">{link.url}</p>
                </span>
                <span className="inline-flex items-center justify-between gap-3 border-t-2 border-[#1A1A1A] pt-4 font-headline text-xs font-bold uppercase text-[#1A1A1A]">
                  View repository
                  <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    open_in_new
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="bg-[#F5C400] border-t-2 border-[#1A1A1A]">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center md:px-12 md:py-24">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
            className="mb-6 inline-block border-2 border-[#1A1A1A] bg-[#1A1A1A] px-3 py-1 font-headline text-xs font-bold uppercase tracking-widest text-white"
          >
            Next step
          </motion.p>
          <motion.h2
            id="cta-heading"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: 0.08, ease: EASE }}
            className="font-headline text-3xl font-black uppercase leading-none tracking-tight md:text-5xl text-[#1A1A1A]"
          >
            Build this pipeline
            <br />
            <span className="text-[#0047FF]">for your accounts</span>
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: 0.16, ease: EASE }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#1A1A1A] md:text-lg"
          >
            Tell me your ad account structure and reporting needs, and I will map the sync, schema, and dashboard
            views you need.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#1A1A1A] px-6 py-4 font-headline text-sm font-bold uppercase text-white brutal-shadow brutal-shadow-hover transition-colors hover:bg-white hover:text-[#1A1A1A]"
            >
              Back to systems
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default MetaAdsProject;