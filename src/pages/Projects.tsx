import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

const projects = [
  {
    id: 1,
    title: 'Business Process Automation Engine',
    tagline: 'Daily reconciliation & invoice chasing eliminated',
    category: 'Automation',
    description: 'End-to-end automation system for daily sales/payment reconciliation, monthly closing, and expense approvals. Built with Python, SQL, and n8n workflows.',
    metrics: [
      { label: 'Manual Hours Saved', value: '4 hrs/day' },
      { label: 'Workflows Automated', value: '25+' },
      { label: 'Cost Savings', value: '₹3L/month' },
    ],
    tech: ['Python', 'SQL', 'n8n', 'PostgreSQL', 'FastAPI'],
    color: '#F5C400',
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: true,
  },
  {
    id: 2,
    title: 'CEO Command Center — Business Intelligence',
    tagline: 'Consolidated dashboard replacing 15+ spreadsheets',
    category: 'Analytics',
    description: 'Real-time business health dashboard with CEO-level visibility into margins, sales trends, customer retention, and operational KPIs.',
    metrics: [
      { label: 'Data Sources', value: '8+' },
      { label: 'Refresh Rate', value: 'Real-time' },
      { label: 'Report Generation', value: 'Instant' },
    ],
    tech: ['Power BI', 'SQL', 'PostgreSQL', 'Python', 'n8n'],
    color: '#0047FF',
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: false,
  },
  {
    id: 3,
    title: 'Marketing Attribution System',
    tagline: 'Campaign-to-revenue tracking with UTM governance',
    category: 'Marketing Intelligence',
    description: 'Complete marketing measurement infrastructure: UTM enforcement, Meta Ads + GA4 + Shopify + CRM integration, funnel optimization.',
    metrics: [
      { label: 'Conversion Improvement', value: '+28%' },
      { label: 'Campaigns Tracked', value: '50+' },
      { label: 'ROI Visibility', value: '100%' },
    ],
    tech: ['Meta Ads API', 'GA4', 'Shopify', 'SQL', 'n8n', 'Razorpay'],
    color: '#E52421',
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: false,
  },
  {
    id: 4,
    title: 'Private Business Stack — Self-Hosted Infrastructure',
    tagline: 'Full ownership: CRM, dashboards, VPS, backups',
    category: 'Infrastructure',
    description: 'Private technology stack deployed on client-owned VPS: self-hosted CRM, internal dashboards, automated backups, remote access, zero SaaS lock-in.',
    metrics: [
      { label: 'Monthly Cost vs SaaS', value: '-85%' },
      { label: 'Data Ownership', value: '100%' },
      { label: 'Uptime', value: '99.9%' },
    ],
    tech: ['Docker', 'Linux', 'Nginx', 'PostgreSQL', 'Redis', 'PM2'],
    color: '#1A1A1A',
    status: 'Production',
    link: '/how-its-make-payment-ocr',
    featured: false,
  },
  {
    id: 5,
    title: 'Payment OCR — Automated Reconciliation',
    tagline: 'Receipt-to-ledger in seconds, not hours',
    category: 'FinTech',
    description: 'OCR-powered payment reconciliation: upload receipts → auto-extract → match against bank/ledger → exception reports. Deployed for ₹1Cr+ monthly volumes.',
    metrics: [
      { label: 'Processing Time', value: '< 30 sec' },
      { label: 'Accuracy', value: '99.2%' },
      { label: 'Monthly Volume', value: '10K+ receipts' },
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Tesseract', 'Render', 'Docker'],
    color: '#F5C400',
    status: 'Production',
    link: '/payment-ocr',
    featured: true,
  },
  {
    id: 6,
    title: 'Capstone Project: YouTube NLP Analysis',
    tagline: '2,847 comments analyzed for sentiment & topics',
    category: 'Data Science',
    description: 'NLP pipeline for YouTube comment analysis: VADER sentiment, LDA topic modeling, NER entity extraction, engagement correlation. Deadpool & Wolverine teaser case study.',
    metrics: [
      { label: 'Comments Processed', value: '2,847' },
      { label: 'Topics Extracted', value: '5' },
      { label: 'Entities Identified', value: '84' },
    ],
    tech: ['Python', 'NLTK', 'VADER', 'scikit-learn', 'spaCy', 'Pandas'],
    color: '#0047FF',
    status: 'Case Study',
    link: '/capstone-project-2',
    featured: false,
  },
];

const categories = ['All', ...new Set(projects.map(p => p.category))];

const getIcon = (color: string) => {
  if (color === '#F5C400') return 'settings_suggest';
  if (color === '#0047FF') return 'analytics';
  if (color === '#E52421') return 'trending_up';
  if (color === '#1A1A1A') return 'lock';
  return 'receipt_long';
};

const getIconColor = (color: string) => color === '#1A1A1A' ? '#F5C400' : 'white';

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredProjects = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);
  const featuredProjects = projects.filter(p => p.featured);
  const regularProjects = filteredProjects.filter(p => !p.featured);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-[#1A1A1A] font-body">
      <Header onOpenBookModal={() => document.getElementById('book-call-modal')?.click()} />
      <main className="flex-1 overflow-x-hidden">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 border-b-2 border-[#1A1A1A]">
          <div className="text-center">
            <div className="inline-block bg-[#1A1A1A] text-white px-3 py-1 font-headline font-bold text-xs tracking-widest uppercase mb-6">
              PROJECTS & SYSTEMS
            </div>
            <h1 className="font-headline font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter leading-[0.95] [text-wrap:balance] mb-6">
              PRODUCTION SYSTEMS THAT RUN THEMSELVES
            </h1>
            <p className="font-body text-lg md:text-xl text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
              Six production-grade systems deployed across e-commerce, logistics, wellness, and services.
              Each replaces manual operations with autonomous workflows — measurable outcomes, zero maintenance burden.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-8 border-b-2 border-[#1A1A1A] overflow-x-auto">
          <div className="flex gap-3 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`border-2 border-[#1A1A1A] px-3 py-1.5 font-headline font-bold text-xs uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white text-[#1A1A1A] hover:bg-[#F5C400]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        {activeCategory === 'All' && featuredProjects.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-b-2 border-[#1A1A1A]">
            <div className="mb-10">
              <div className="inline-block bg-[#E52421] text-white px-3 py-1 font-headline font-bold text-xs tracking-widest uppercase mb-3">
                FEATURED
              </div>
              <h2 className="font-headline font-black text-3xl md:text-4xl uppercase tracking-tight">
                FLAGSHIP SYSTEMS
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {featuredProjects.map((project) => (
                <article key={project.id} className="bg-white border-2 border-[#1A1A1A] brutal-shadow-lg overflow-hidden flex flex-col min-h-[520px] md:min-h-[500px]">
                  <Link
                    to={project.link}
                    className="block p-6 md:p-8 flex flex-col h-full flex-1 min-h-0 text-decoration-none transition-colors hover:border-[#F5C400]"
                  >
                    <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 min-w-0">
                      <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 border-2 border-[#1A1A1A] flex items-center justify-center" style={{ backgroundColor: project.color }}>
                        <span className="material-symbols-outlined text-2xl md:text-3xl" style={{ color: getIconColor(project.color) }}>
                          {getIcon(project.color)}
                        </span>
                      </div>
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div className="min-w-0">
                          <div className="inline-flex items-center gap-2 px-3 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase mb-4 w-fit" style={{ backgroundColor: project.color, color: getIconColor(project.color) }}>
                            {project.category}
                          </div>
                          <h3 className="font-headline font-bold text-xl md:text-2xl uppercase leading-tight mb-3 text-[#1A1A1A] truncate">
                            {project.title}
                          </h3>
                          <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed mb-6 flex-1 min-h-[60px] overflow-hidden">
                            {project.description}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tech.slice(0, 5).map((t) => (
                            <span key={t} className="px-2.5 py-1 border-2 border-[#1A1A1A] bg-white text-[11px] font-mono font-bold uppercase text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-white whitespace-nowrap">
                              {t}
                            </span>
                          ))}
                          {project.tech.length > 5 && (
                            <span className="px-2.5 py-1 border-2 border-[#1A1A1A] bg-white text-[11px] font-mono font-bold uppercase text-[#4A4A4A] whitespace-nowrap">
                              +{project.tech.length - 5} more
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t-2 border-[#1A1A1A] flex-wrap gap-2">
                          <span className="px-3 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase tracking-wider whitespace-nowrap" style={{ backgroundColor: project.status === 'Production' ? '#0047FF' : '#E52421', color: 'white' }}>
                            {project.status}
                          </span>
                          <span className="font-headline font-bold text-sm uppercase text-[#4A4A4A] inline-flex items-center gap-1">
                            View Details
                            <span className="material-symbols-outlined">arrow_forward</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                  <div className="bg-[#E8E6DF] border-t-2 border-[#1A1A1A] p-4 md:p-6 grid grid-cols-3 gap-2 md:gap-4 flex-shrink-0 min-h-[120px]">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="text-center min-w-0">
                        <div className="font-headline font-black text-2xl md:text-3xl tabular-nums mb-1" style={{ color: project.color }}>
                          {metric.value}
                        </div>
                        <div className="font-headline text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-[#4A4A4A] leading-snug whitespace-normal break-words">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Projects Grid */}
        <section id="projects" className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {regularProjects.map((project) => (
              <article key={project.id} className="bg-white border-2 border-[#1A1A1A] brutal-shadow overflow-hidden flex flex-col transition-all hover:border-[#F5C400] min-h-[400px] md:min-h-[380px] lg:min-h-[360px]">
                <Link
                  to={project.link}
                  className="block p-5 md:p-6 flex flex-col h-full flex-1 min-h-0"
                >
                  <div className="mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase mb-3 w-fit" style={{ backgroundColor: project.color, color: getIconColor(project.color) }}>
                      {project.category}
                    </div>
                    <div className="w-12 h-12 border-2 border-[#1A1A1A] flex items-center justify-center mb-4" style={{ backgroundColor: project.color }}>
                      <span className="material-symbols-outlined text-2xl" style={{ color: getIconColor(project.color) }}>
                        {getIcon(project.color)}
                      </span>
                    </div>
                    <h3 className="font-headline font-bold text-lg uppercase mb-2 text-[#1A1A1A] truncate">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#4A4A4A] mb-4 flex-1 leading-relaxed line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="px-2 py-1 border-2 border-[#1A1A1A] bg-white text-[10px] font-mono font-bold uppercase text-[#1A1A1A] whitespace-nowrap">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-2 py-1 border-2 border-[#1A1A1A] bg-white text-[10px] font-mono font-bold uppercase text-[#4A4A4A] whitespace-nowrap">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </Link>
                <div className="border-t-2 border-[#1A1A1A] p-3 bg-[#E8E6DF] flex items-center justify-between flex-wrap gap-2 flex-shrink-0 min-h-[80px]">
                  <div className="grid grid-cols-3 gap-2 text-center min-w-0 flex-1">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="min-w-0">
                        <div className="font-headline font-black text-lg tabular-nums" style={{ color: project.color }}>
                          {metric.value}
                        </div>
                        <div className="font-headline text-[8px] font-bold uppercase tracking-wider text-[#4A4A4A] leading-snug">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link
                    to={project.link}
                    className="font-headline font-bold text-xs uppercase text-[#4A4A4A] hover:text-[#1A1A1A] inline-flex items-center gap-1 transition-colors px-3 py-1.5 border-2 border-transparent hover:border-[#1A1A1A] whitespace-nowrap shrink-0"
                  >
                    View Details
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </Link>
                </div>
              </article>
            ))}
            {regularProjects.length === 0 && (
              <div className="col-span-full text-center py-20">
                <p className="text-[#4A4A4A]">No projects found in this category.</p>
              </div>
            )}
          </div>

          {/* Engagement Model */}
          <div className="mt-20 border-t-2 border-[#1A1A1A] pt-16">
            <div className="text-center mb-12">
              <div className="inline-block bg-[#1A1A1A] text-white px-3 py-1 font-headline font-bold text-xs tracking-widest uppercase mb-6">
                ENGAGEMENT MODEL
              </div>
              <h2 className="font-headline font-black text-3xl md:text-4xl uppercase tracking-tight mb-4">
                HOW WE DELIVER — IN THREE PHASES
              </h2>
              <p className="font-body text-lg text-[#4A4A4A] max-w-2xl mx-auto">
                One-time implementation, ongoing management, continuous advisory.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  phase: 'PHASE 01',
                  title: 'One-Time Implementation',
                  desc: 'Architect, build, and launch your core operational system in weeks, not months. Includes discovery, architecture, development, testing, and deployment.',
                  color: '#F5C400',
                  icon: 'rocket_launch',
                },
                {
                  phase: 'PHASE 02',
                  title: 'Monthly Management',
                  desc: 'Systems stay running, reconciled, backed up, and accurate — zero maintenance burden on your team. Monitoring, updates, and incident response included.',
                  color: '#0047FF',
                  icon: 'settings_suggest',
                },
                {
                  phase: 'PHASE 03',
                  title: 'Advisory Engagement',
                  desc: 'Continuous workflow improvement, KPI refinement, and automation expansion. Quarterly reviews, roadmap planning, and strategic guidance.',
                  color: '#E52421',
                  icon: 'trending_up',
                },
              ].map((phase) => (
                <article key={phase.phase} className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 md:p-8 relative min-w-0 overflow-hidden min-h-[200px] md:min-h-[220px] flex flex-col">
                  <div className="absolute -top-3 left-6 md:left-8 px-3 py-1 bg-white border-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase whitespace-nowrap" style={{ color: phase.color }}>
                    {phase.phase}
                  </div>
                  <div className="pt-4">
                    <div className="w-12 h-12 md:w-14 md:h-14 border-2 border-[#1A1A1A] flex items-center justify-center mb-6 flex-shrink-0" style={{ backgroundColor: phase.color }}>
                      <span className="material-symbols-outlined text-xl md:text-2xl" style={{ color: phase.color === '#1A1A1A' ? '#F5C400' : 'white' }}>
                        {phase.icon}
                      </span>
                    </div>
                    <h4 className="font-headline font-bold text-lg md:text-xl uppercase mb-3 text-[#1A1A1A]">{phase.title}</h4>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed">{phase.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="bg-[#F5C400] border-t-2 border-[#1A1A1A] py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center space-y-8">
            <div className="inline-block bg-[#1A1A1A] text-white px-3 py-1 font-headline font-bold text-xs tracking-widest uppercase">
              START A CONVERSATION
            </div>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tight leading-none text-[#1A1A1A]">
              HAVE A BUSINESS PROBLEM
              <br />
              <span style={{ color: '#0047FF' }}>SLOWING YOU DOWN?</span>
            </h2>
            <p className="font-body text-lg text-[#1A1A1A] max-w-2xl mx-auto">
              Tell us what&apos;s eating your time. We&apos;ll review your current operations
              and map out the right system to fix it — no software pitch, just operational clarity.
            </p>

            <button
              type="button"
              onClick={() => document.getElementById('book-call-modal')?.click()}
              className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-8 py-4 font-headline font-bold uppercase text-base tracking-wide brutal-shadow brutal-shadow-hover hover:bg-white hover:text-[#1A1A1A] transition-colors cursor-pointer"
            >
              <span>REQUEST A SYSTEMS REVIEW</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </section>

        <Footer onOpenBookModal={() => document.getElementById('book-call-modal')?.click()} />
      </main>
    </div>
  );
};

export default ProjectsPage;