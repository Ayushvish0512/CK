import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BookCallModal } from '../components/BookCallModal';
import { BottomLinks } from '../components/BottomLinks';
import { TickerBar } from '../components/TickerBar';

type Metric = { label: string; value: string };

type Project = {
  id: number;
  title: string;
  short: string;
  tagline: string;
  category: string;
  description: string;
  metrics: Metric[];
  tech: string[];
  color: string;
  status: 'Production' | 'Case Study';
  link: string;
  featured: boolean;
  icon: string;
};

const ink = '#1A1A1A';
const yellow = '#F5C400';
const blue = '#0047FF';
const red = '#E52421';
const canvas = '#F4F3EF';
const muted = '#E8E6DF';
const secondary = '#4A4A4A';

const routinsyncUrl =
  (import.meta.env.VITE_ROUTINSYNC_URL as string | undefined) || 'https://routine-sync.netlify.app/';

const heroLinks = [
  { label: 'Weather ML', href: '/weather', meta: 'Live app', live: true, internal: true },
  { label: 'SpeakBetter', href: '/speakbetter', meta: 'Live app', live: true, internal: true },
  { label: 'TinyLLM', href: '/tinyllm', meta: 'Live app', live: true, internal: true },
  { label: 'RoutineSync', href: routinsyncUrl, meta: 'Live app', live: true, internal: false },
  { label: 'Wellness AI', href: '/wellness-ai', meta: 'Local · demo unavailable', live: false, internal: true },
  { label: 'Meta Ads AI', href: '/meta-ads-performance', meta: 'Local · demo unavailable', live: false, internal: true },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const projects: Project[] = [
  {
    id: 1,
    title: 'Business Process Automation Engine',
    short: 'Automation Engine',
    tagline: 'Daily reconciliation & invoice chasing eliminated',
    category: 'Automation',
    description:
      'End-to-end automation system for daily sales/payment reconciliation, monthly closing, and expense approvals. Built with Python, SQL, and n8n workflows.',
    metrics: [
      { label: 'Manual Hours Saved', value: '4 hrs/day' },
      { label: 'Workflows Automated', value: '25+' },
      { label: 'Cost Savings', value: '₹3L/month' },
    ],
    tech: ['Python', 'SQL', 'n8n', 'PostgreSQL', 'FastAPI'],
    color: yellow,
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: true,
    icon: 'settings_suggest',
  },
  {
    id: 2,
    title: 'CEO Command Center — Business Intelligence',
    short: 'CEO Dashboard',
    tagline: 'Consolidated dashboard replacing 15+ spreadsheets',
    category: 'Analytics',
    description:
      'Real-time business health dashboard with CEO-level visibility into margins, sales trends, customer retention, and operational KPIs.',
    metrics: [
      { label: 'Data Sources', value: '8+' },
      { label: 'Refresh Rate', value: 'Real-time' },
      { label: 'Report Generation', value: 'Instant' },
    ],
    tech: ['Power BI', 'SQL', 'PostgreSQL', 'Python', 'n8n'],
    color: blue,
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: false,
    icon: 'analytics',
  },
  {
    id: 3,
    title: 'Marketing Attribution System',
    short: 'Attribution',
    tagline: 'Campaign-to-revenue tracking with UTM governance',
    category: 'Marketing Intelligence',
    description:
      'Complete marketing measurement infrastructure: UTM enforcement, Meta Ads + GA4 + Shopify + CRM integration, funnel optimization.',
    metrics: [
      { label: 'Conversion Improvement', value: '+28%' },
      { label: 'Campaigns Tracked', value: '50+' },
      { label: 'ROI Visibility', value: '100%' },
    ],
    tech: ['Meta Ads API', 'GA4', 'Shopify', 'SQL', 'n8n', 'Razorpay'],
    color: red,
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: false,
    icon: 'trending_up',
  },
  {
    id: 4,
    title: 'Private Business Stack — Self-Hosted Infrastructure',
    short: 'Private Stack',
    tagline: 'Full ownership: CRM, dashboards, VPS, backups',
    category: 'Infrastructure',
    description:
      'Private technology stack deployed on client-owned VPS: self-hosted CRM, internal dashboards, automated backups, remote access, zero SaaS lock-in.',
    metrics: [
      { label: 'Monthly Cost vs SaaS', value: '-85%' },
      { label: 'Data Ownership', value: '100%' },
      { label: 'Uptime', value: '99.9%' },
    ],
    tech: ['Docker', 'Linux', 'Nginx', 'PostgreSQL', 'Redis', 'PM2'],
    color: ink,
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: false,
    icon: 'lock',
  },
  {
    id: 5,
    title: 'Payment OCR — Automated Reconciliation',
    short: 'Payment OCR',
    tagline: 'Receipt-to-ledger in seconds, not hours',
    category: 'FinTech',
    description:
      'OCR-powered payment reconciliation: upload receipts → auto-extract → match against bank/ledger → exception reports. Deployed for ₹1Cr+ monthly volumes.',
    metrics: [
      { label: 'Processing Time', value: '< 30 sec' },
      { label: 'Accuracy', value: '99.2%' },
      { label: 'Monthly Volume', value: '10K+ receipts' },
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Tesseract', 'Render', 'Docker'],
    color: yellow,
    status: 'Production',
    link: '/payment-ocr',
    featured: true,
    icon: 'receipt_long',
  },
  {
    id: 6,
    title: 'Capstone Project: YouTube NLP Analysis',
    short: 'NLP Capstone',
    tagline: '2,847 comments analyzed for sentiment & topics',
    category: 'Data Science',
    description:
      'NLP pipeline for YouTube comment analysis: VADER sentiment, LDA topic modeling, NER entity extraction, engagement correlation. Deadpool & Wolverine teaser case study.',
    metrics: [
      { label: 'Comments Processed', value: '2,847' },
      { label: 'Topics Extracted', value: '5' },
      { label: 'Entities Identified', value: '84' },
    ],
    tech: ['Python', 'NLTK', 'VADER', 'scikit-learn', 'spaCy', 'Pandas'],
    color: blue,
    status: 'Case Study',
    link: '/capstone-project-2',
    featured: false,
    icon: 'psychology',
  },
  {
    id: 7,
    title: 'UI/UX Time Picker — Analog Clock Dial',
    short: 'Time Picker',
    tagline: 'Tactile clock-dial date and time selection',
    category: 'UI/UX',
    description:
      'Custom React + Tailwind date and time picker with an interactive analog clock dial, AM/PM toggle, week strip, month calendar, and quick-select presets. Smooth Framer Motion interactions with a focused hours/minutes mode.',
    metrics: [
      { label: 'Picker Modes', value: '2' },
      { label: 'Calendar Views', value: '2' },
      { label: 'Animation', value: 'Smooth' },
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide'],
    color: ink,
    status: 'Case Study',
    link: '/picktime',
    featured: false,
    icon: 'schedule',
  },
  {
    id: 8,
    title: 'SpeakBetter — AI Voice Coach',
    short: 'Voice Coach',
    tagline: 'Real-time English speech coaching with streaks',
    category: 'AI Voice',
    description:
      'Multimodal English speech coach with microphone-based tasks, instant pronunciation and fluency feedback, adaptive prompts, streak tracking, and progress stats. Built for learners who need private, structured speaking practice.',
    metrics: [
      { label: 'Feedback', value: 'Real-time' },
      { label: 'Streaks', value: 'Tracked' },
      { label: 'Sessions', value: 'Adaptive' },
    ],
    tech: ['React', 'TypeScript', 'MediaRecorder API', 'Framer Motion', 'Tailwind CSS'],
    color: red,
    status: 'Production',
    link: '/speakbetter',
    featured: false,
    icon: 'record_voice_over',
  },
  {
    id: 9,
    title: 'Meta Ads AI Agent — Performance Intelligence System',
    short: 'Meta Ads Intelligence',
    tagline: 'Local-first Meta Ads pipeline + analytics dashboard',
    category: 'AI Agent',
    description:
      'Python ingests campaign-level Meta Graph API insights, validates fields, stores raw JSON plus normalized native/calculated metrics in SQLite, and powers a Next.js dashboard with KPIs, funnel, engagement, revenue, efficiency, health, and CSV export. Runs locally; no campaign data is published.',
    metrics: [
      { label: 'Source', value: 'Meta Graph' },
      { label: 'Storage', value: 'SQLite' },
      { label: 'Frontend', value: 'Next.js' },
    ],
    tech: ['Python', 'SQLite', 'Meta Graph API', 'Next.js', 'TypeScript'],
    color: blue,
    status: 'Production',
    link: '/meta-ads-performance',
    featured: false,
    icon: 'smart_toy',
  },
  {
    id: 10,
    title: 'Weather Prediction ML — Hourly Forecast',
    short: 'Weather ML',
    tagline: 'FastAPI forecasting on 54k hourly observations',
    category: 'ML / Data',
    description:
      'FastAPI service forecasting the next hour of weather from 54,000 Open-Meteo observations with gradient-boosted models over 26 engineered features. A webhook scheduler feeds the training loop, PostgreSQL stores raw readings and predictions, and a leakage-aware benchmark compares seven models. Trained and evaluated locally; no live API keys are required by the page.',
    metrics: [
      { label: 'Observations', value: '54k' },
      { label: 'Features', value: '26' },
      { label: 'Models', value: '7' },
    ],
    tech: ['Python', 'FastAPI', 'scikit-learn', 'XGBoost', 'PostgreSQL', 'Open-Meteo'],
    color: yellow,
    status: 'Case Study',
    link: '/weather-prediction',
    featured: false,
    icon: 'wb_sunny',
  },
  {
    id: 11,
    title: 'Local-First Voice AI — TTS/STT in Browser',
    short: 'Voice AI Local',
    tagline: 'Text-to-Speech & Speech-to-Text running entirely client-side',
    category: 'AI Voice',
    description:
      'Privacy-first voice stack using WebAssembly models (Whisper.cpp for STT, Piper/StyleTTS2 for TTS) running directly in the browser. Zero server round-trips, offline-capable, no audio leaves the device. Built for voice interfaces that respect user data sovereignty.',
    metrics: [
      { label: 'Model Size (STT)', value: '~39 MB' },
      { label: 'Model Size (TTS)', value: '~15 MB' },
      { label: 'Latency (STT)', value: '< 1.5s' },
      { label: 'Latency (TTS)', value: '< 300ms' },
    ],
    tech: ['WebAssembly', 'Whisper.cpp', 'Piper TTS', 'Web Audio API', 'TypeScript', 'React', 'ONNX Runtime Web'],
    color: red,
    status: 'Case Study',
    link: '/voice-ai-local',
    featured: false,
    icon: 'record_voice_over',
  },
];

const categories = ['All', ...new Set(projects.map((project) => project.category))];

const operations = [
  { name: 'Reconciliation Engine', detail: 'n8n + Python + SQL', value: '4 hrs/day', color: yellow },
  { name: 'CEO Command Center', detail: '8 data sources / real-time', value: 'Real-time', color: blue },
  { name: 'Payment OCR', detail: '10K+ receipts / month', value: '<30 sec', color: red },
];

const phases = [
  {
    phase: 'Phase 01',
    title: 'One-Time Implementation',
    desc: 'Architect, build, and launch your core operational system in weeks, not months. Includes discovery, architecture, development, testing, and deployment.',
    color: yellow,
    icon: 'rocket_launch',
  },
  {
    phase: 'Phase 02',
    title: 'Monthly Management',
    desc: 'Systems stay running, reconciled, backed up, and accurate — zero maintenance burden on your team. Monitoring, updates, and incident response included.',
    color: blue,
    icon: 'settings_suggest',
  },
  {
    phase: 'Phase 03',
    title: 'Advisory Engagement',
    desc: 'Continuous workflow improvement, KPI refinement, and automation expansion. Quarterly reviews, roadmap planning, and strategic guidance.',
    color: red,
    icon: 'trending_up',
  },
];

const onColor = (color: string) => {
  if (color === yellow) return ink;
  if (color === ink) return yellow;
  return '#FFFFFF';
};

const accentText = (color: string) => (color === yellow ? ink : color);

const ProjectsPage = () => {
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [bookOpen, setBookOpen] = useState(false);

  useEffect(() => {
    document.title = 'How We Deliver | Ayush Vishwakarma — Business Automation & AI Systems';
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'Explore ten production-grade business systems: process automation, AI payment OCR, executive analytics, marketing attribution, self-hosted infrastructure, NLP analysis, a UI/UX time picker, an AI voice coach, a Meta Ads intelligence pipeline, and a weather forecasting ML service. See outcomes, tech stacks, and delivery model.',
      );
    }
  }, []);

  const filtered = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);
  const featured = filtered.filter((p) => p.featured);
  const roster = filtered.filter((p) => !p.featured);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: reduce ? 0 : 0.05 } },
  };

  const fadeUp: Variants = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.55, ease: EASE },
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F3EF] text-[#1A1A1A] font-body">
      <Header onOpenBookModal={() => setBookOpen(true)} />
      <main className="flex-1 overflow-x-hidden">
        <TickerBar />

        <section className="relative overflow-hidden border-b-2 border-[#1A1A1A]">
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
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="lg:col-span-7"
              >
                <motion.div
                  variants={fadeUp}
                  className="mb-6 inline-flex border-2 border-[#1A1A1A] bg-[#F5C400] px-3 py-1.5 font-headline text-xs font-bold uppercase tracking-widest brutal-shadow-sm"
                >
                  How We Deliver / 10 Systems Deployed
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-headline text-4xl font-black uppercase leading-[0.95] tracking-tighter [text-wrap:balance] sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  Production systems that run{' '}
                  <span className="inline-block bg-[#F5C400] px-2 md:px-3">themselves</span>.
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="mt-6 max-w-2xl text-base leading-relaxed text-[#4A4A4A] md:text-lg"
                >
                  Ten production-grade systems across e-commerce, logistics, wellness, services, learning, marketing operations, and weather forecasting. Each replaces
                  manual reconciliation, reporting, and admin with autonomous workflows — measurable outcomes and
                  zero maintenance burden.
                </motion.p>

                <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#flagship"
                    className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#F5C400] px-6 py-3.5 font-headline text-sm font-bold uppercase transition-all brutal-shadow brutal-shadow-hover hover:bg-[#1A1A1A] hover:text-white"
                  >
                    Browse the systems
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setBookOpen(true)}
                    className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-white px-6 py-3.5 font-headline text-sm font-bold uppercase transition-all brutal-shadow brutal-shadow-hover hover:bg-[#0047FF] hover:text-white"
                  >
                    Book a systems review
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      calendar_month
                    </span>
                  </button>
                </motion.div>

                <motion.div variants={fadeUp} className="mt-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-headline text-[10px] font-black uppercase tracking-widest text-[#4A4A4A]">
                      Project shortcuts
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                      4 live · 2 local
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {heroLinks.map((item) => {
                      const className =
                        'inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-white px-3 py-2 transition-all brutal-shadow-sm hover:bg-[#F5C400]';
                      const content = (
                        <>
                          <span
                            className={`h-2 w-2 flex-none border-2 border-[#1A1A1A] ${
                              item.live ? 'bg-emerald-500' : 'bg-[#F5A623]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="flex flex-col items-start leading-none">
                            <span className="font-headline text-[11px] font-black uppercase tracking-tight">
                              {item.label}
                            </span>
                            <span className="font-mono text-[9px] uppercase tracking-widest text-[#4A4A4A]">
                              {item.meta}
                            </span>
                          </span>
                          <span className="material-symbols-outlined text-base" aria-hidden="true">
                            {item.internal ? 'arrow_forward' : 'open_in_new'}
                          </span>
                        </>
                      );
                      return item.internal ? (
                        <Link
                          key={item.label}
                          to={item.href}
                          className={className}
                          aria-label={`${item.label} — local build, public demo unavailable; open case study`}
                        >
                          {content}
                        </Link>
                      ) : (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                          aria-label={`${item.label} — ${item.meta}`}
                        >
                          {content}
                        </a>
                      );
                    })}
                  </div>
                  <p className="mt-3 max-w-3xl text-[11px] leading-relaxed text-[#4A4A4A]">
                    Live projects open to their frontends. Those frontends call backend services through same-origin /api/{"{project}"} routes. Wellness AI and Meta Ads AI are local builds: their case studies are available, but no public demo link is published.
                  </p>
                </motion.div>

                <motion.dl
                  variants={fadeUp}
                  className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t-2 border-[#1A1A1A] pt-5"
                >
                  {[
                    { value: '10', label: 'systems deployed' },
                    { value: '25+', label: 'workflows automated' },
                    { value: '₹3L', label: 'saved every month' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-baseline gap-2">
                      <dt className="sr-only">{item.label}</dt>
                      <dd className="font-headline text-xl font-black tabular-nums">{item.value}</dd>
                      <dd className="font-headline text-[10px] font-bold uppercase tracking-wider text-[#4A4A4A]">
                        {item.label}
                      </dd>
                    </div>
                  ))}
                </motion.dl>
              </motion.div>

              <motion.div variants={fadeUp} className="relative lg:col-span-5">
                <div className="relative bg-white border-[3px] border-[#1A1A1A] brutal-shadow-lg">
                  <div className="flex items-center justify-between gap-3 border-b-2 border-[#1A1A1A] px-4 py-3">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                      <span className="inline-block h-2.5 w-2.5 border-2 border-[#1A1A1A] bg-[#E52421]" />
                      live overview
                    </div>
                    <span className="inline-flex items-center gap-1.5 border-2 border-[#1A1A1A] bg-[#F5C400] px-2 py-1 font-headline text-[10px] font-bold uppercase">
                      <span className="h-1.5 w-1.5 animate-pulse bg-[#1A1A1A]" />
                      online
                    </span>
                  </div>

                  <div className="space-y-3 p-4 md:p-5">
                    {operations.map((row, index) => (
                      <motion.div
                        key={row.name}
                        initial={reduce ? false : { opacity: 0, x: -12 }}
                        animate={reduce ? undefined : { opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.09, duration: reduce ? 0 : 0.45, ease: EASE }}
                        className="flex items-center gap-3 border-2 border-[#1A1A1A] bg-[#F4F3EF] px-3 py-2.5"
                      >
                        <span
                          className="h-3 w-3 flex-none border-2 border-[#1A1A1A]"
                          style={{ backgroundColor: row.color }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-headline text-xs font-bold uppercase">{row.name}</div>
                          <div className="truncate font-mono text-[10px] text-[#4A4A4A]">{row.detail}</div>
                        </div>
                        <span
                          className="flex-none font-headline text-sm font-black tabular-nums"
                          style={{ color: accentText(row.color) }}
                        >
                          {row.value}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t-2 border-[#1A1A1A] bg-[#1A1A1A] px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-white">
                    <span>10 systems / 0 manual steps</span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 bg-[#F5C400]" />
                      production
                    </span>
                  </div>
                </div>

                <motion.div
                  animate={reduce ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-5 -left-3 rotate-2 border-2 border-[#1A1A1A] bg-[#F5C400] px-3 py-2 font-headline text-[10px] font-bold uppercase brutal-shadow-sm md:-left-6"
                >
                  25+ workflows live
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        <section aria-labelledby="index-heading" className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
          <div className="mx-auto max-w-7xl px-6 py-10 md:px-12 md:py-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                  01 / The system bed
                </p>
                <h2
                  id="index-heading"
                  className="mt-2 font-headline text-2xl font-black uppercase tracking-tight md:text-3xl"
                >
                  Ten systems, one operating model.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4A4A4A]">
                Filter by discipline to jump straight to the capability you need. Flagship builds lead; the full
                roster follows.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t-2 border-[#1A1A1A] pt-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {categories.map((category) => {
                  const active = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={active}
                      className={`shrink-0 border-2 border-[#1A1A1A] px-3 py-2 font-headline text-xs font-bold uppercase transition-colors ${
                        active
                          ? 'bg-[#1A1A1A] text-white'
                          : 'bg-white text-[#1A1A1A] hover:bg-[#F5C400]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
              <p aria-live="polite" className="flex-none font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                Showing {filtered.length} of {projects.length} systems
              </p>
            </div>
          </div>
        </section>

        {featured.length > 0 && (
          <section
            id="flagship"
            aria-labelledby="flagship-heading"
            className="scroll-mt-24 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]"
          >
            <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                    02 / Flagship builds
                  </p>
                  <h2
                    id="flagship-heading"
                    className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
                  >
                    Flagship systems
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#4A4A4A]">
                  The two systems that carry the largest operational shift — and the strongest measurable outcomes.
                </p>
              </div>

              <div
                className={`grid grid-cols-1 gap-6 md:gap-8 ${
                  featured.length > 1 ? 'lg:grid-cols-2' : ''
                }`}
              >
                {featured.map((project) => (
                  <ProjectCard key={project.id} project={project} featured reduce={reduce} />
                ))}
              </div>
            </div>
          </section>
        )}

        {roster.length > 0 && (
          <section
            id="work"
            aria-labelledby="roster-heading"
            className="scroll-mt-24 bg-[#F4F3EF]"
          >
            <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#0047FF]">
                    03 / Full roster
                  </p>
                  <h2
                    id="roster-heading"
                    className="mt-2 font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
                  >
                    All other systems
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#4A4A4A]">
                  Every additional build, from executive analytics and marketing attribution to self-hosted
                  infrastructure and the NLP capstone.
                </p>
              </div>

              <motion.div
                key={activeCategory}
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
              >
                {roster.map((project) => (
                  <ProjectCard key={project.id} project={project} featured={false} reduce={reduce} />
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {roster.length === 0 && featured.length === 0 && (
          <section className="bg-[#F4F3EF]">
            <div className="mx-auto max-w-7xl px-6 py-20 md:px-12">
              <div className="border-2 border-[#1A1A1A] bg-white p-10 text-center brutal-shadow md:p-16">
                <p className="font-headline text-lg font-bold uppercase md:text-2xl">
                  No systems in this category yet
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm text-[#4A4A4A]">
                  Try another filter, or view the full roster to see everything that is deployed.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('All')}
                  className="mt-6 inline-flex items-center gap-2 border-2 border-[#1A1A1A] bg-[#F5C400] px-5 py-3 font-headline text-xs font-bold uppercase transition-colors hover:bg-[#1A1A1A] hover:text-white"
                >
                  View all systems
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </section>
        )}

        <section
          aria-labelledby="delivery-heading"
          className="border-y-2 border-[#1A1A1A] bg-white"
        >
          <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
            <div className="mb-10 text-center">
              <p className="font-headline text-xs font-bold uppercase tracking-widest text-[#E52421]">
                04 / Engagement model
              </p>
              <h2
                id="delivery-heading"
                className="mx-auto mt-2 max-w-3xl font-headline text-3xl font-black uppercase tracking-tight md:text-4xl"
              >
                How delivery works — in three phases
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-[#4A4A4A]">
                One-time implementation, ongoing management, continuous advisory.
              </p>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8"
            >
              {phases.map((phase) => (
                <motion.div
                  key={phase.phase}
                  variants={fadeUp}
                  whileHover={reduce ? undefined : { y: -6 }}
                  className="relative flex min-h-[260px] flex-col border-2 border-[#1A1A1A] bg-[#F4F3EF] p-6 brutal-shadow md:p-8"
                >
                  <span
                    className="absolute -top-3 left-6 border-2 border-[#1A1A1A] px-3 py-1 font-headline text-xs font-bold uppercase"
                    style={{ backgroundColor: phase.color, color: onColor(phase.color) }}
                  >
                    {phase.phase}
                  </span>
                  <div className="flex flex-1 flex-col">
                    <div
                      className="mb-6 flex h-12 w-12 items-center justify-center border-2 border-[#1A1A1A] md:h-14 md:w-14"
                      style={{ backgroundColor: phase.color, color: onColor(phase.color) }}
                    >
                      <span className="material-symbols-outlined text-xl md:text-2xl" aria-hidden="true">
                        {phase.icon}
                      </span>
                    </div>
                    <h3 className="mb-3 flex-shrink-0 font-headline text-lg font-bold uppercase leading-tight md:text-xl">
                      {phase.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-[#4A4A4A]">{phase.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-24 bg-[#F5C400] border-t-2 border-[#1A1A1A]"
        >
          <div className="mx-auto max-w-4xl px-6 py-16 text-center md:px-12 md:py-24">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
              className="mb-6 inline-block border-2 border-[#1A1A1A] bg-[#1A1A1A] px-3 py-1 font-headline text-xs font-bold uppercase tracking-widest text-white"
            >
              Start a conversation
            </motion.p>
            <motion.h2
              id="contact-heading"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, delay: 0.08, ease: EASE }}
              className="font-headline text-3xl font-black uppercase leading-none tracking-tight md:text-5xl"
            >
              Have a business problem
              <br />
              <span className="text-[#0047FF]">slowing you down?</span>
            </motion.h2>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, delay: 0.16, ease: EASE }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#1A1A1A] md:text-lg"
            >
              Tell us what&apos;s eating your time. We&apos;ll review your current operations and map out the right
              system to fix it — no software pitch, just operational clarity.
            </motion.p>
            <motion.button
              type="button"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, delay: 0.24, ease: EASE }}
              onClick={() => setBookOpen(true)}
              className="mt-8 inline-flex items-center gap-3 border-2 border-[#1A1A1A] bg-[#1A1A1A] px-8 py-4 font-headline text-base font-bold uppercase tracking-wide brutal-shadow brutal-shadow-hover transition-colors hover:bg-white hover:text-[#1A1A1A]"
            >
              Request a systems review
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </motion.button>
          </div>
        </section>

        <BottomLinks />

        <Footer onOpenBookModal={() => setBookOpen(true)} />
      </main>

      <BookCallModal
        isOpen={bookOpen}
        onClose={() => setBookOpen(false)}
        initialScope="Systems Review & Process Revamp"
      />
    </div>
  );
};

type ProjectCardProps = {
  project: Project;
  featured: boolean;
  reduce: boolean;
};

const ProjectCard = ({ project, featured, reduce }: ProjectCardProps) => {
  const iconColor = onColor(project.color);
  const techLimit = featured ? 5 : 4;

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0 : 0.5, ease: EASE },
        },
      }}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group flex h-full flex-col border-2 border-[#1A1A1A] bg-white brutal-shadow transition-[box-shadow,border-color] duration-300 hover:border-[#F5C400] hover:shadow-[8px_8px_0_#1A1A1A]"
    >
      <Link
        to={project.link}
        className={`flex min-w-0 flex-1 flex-col p-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0047FF] md:p-6 ${
          featured ? 'md:p-8' : ''
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex border-2 border-[#1A1A1A] px-2.5 py-1 font-headline text-[10px] font-bold uppercase"
            style={{ backgroundColor: project.color, color: iconColor }}
          >
            {project.category}
          </span>
          <span
            className="flex-none border-2 border-[#1A1A1A] px-2 py-1 font-headline text-[10px] font-bold uppercase text-white"
            style={{ backgroundColor: project.status === 'Production' ? blue : red }}
          >
            {project.status}
          </span>
        </div>

        <div
          className={`mb-4 flex h-14 w-14 flex-none items-center justify-center border-2 border-[#1A1A1A] transition-transform duration-300 group-hover:-rotate-6 ${
            featured ? 'h-16 w-16 md:h-20 md:w-20' : ''
          }`}
          style={{ backgroundColor: project.color, color: iconColor }}
        >
          <span
            className={`material-symbols-outlined leading-none ${featured ? 'text-2xl md:text-3xl' : 'text-2xl'}`}
            aria-hidden="true"
          >
            {project.icon}
          </span>
        </div>

        <h3
          className={`mb-2 min-w-0 font-headline font-bold uppercase leading-tight break-words [text-wrap:balance] text-[#1A1A1A] ${
            featured
              ? project.title.length > 48
                ? 'text-lg md:text-2xl'
                : 'text-xl md:text-2xl'
              : project.title.length > 48
                ? 'text-sm md:text-lg'
                : 'text-lg md:text-xl'
          }`}
        >
          {project.title}
        </h3>

        <p className="mb-4 text-sm leading-relaxed text-[#4A4A4A]">{project.tagline}</p>

        {featured && <p className="mb-4 text-sm leading-relaxed text-[#4A4A4A]">{project.description}</p>}

        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, techLimit).map((tech) => (
            <span
              key={tech}
              className="border-2 border-[#1A1A1A] bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase text-[#1A1A1A]"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > techLimit && (
            <span className="border-2 border-[#1A1A1A] bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase text-[#4A4A4A]">
              +{project.tech.length - techLimit}
            </span>
          )}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t-2 border-[#1A1A1A] pt-4">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <div
                className="font-headline text-base leading-tight font-black break-words tabular-nums md:text-lg"
                style={{ color: accentText(project.color) }}
              >
                {metric.value}
              </div>
              <div className="mt-0.5 font-headline text-[9px] font-bold uppercase leading-snug tracking-wider text-[#4A4A4A] md:text-[10px]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <span className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#1A1A1A] pt-3 font-headline text-[11px] font-bold uppercase leading-snug md:text-xs">
          <span className="min-w-0">View {project.short} case study</span>
          <span
            className="material-symbols-outlined flex-none text-base transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </span>
      </Link>
    </motion.article>
  );
};

export default ProjectsPage;