import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { TickerBar } from './TickerBar';

export function HomePage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [challenge, setChallenge] = useState('');
  const [submittedDetails, setSubmittedDetails] = useState<{
    name: string;
    company: string;
  } | null>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: "Homepage inquiry",
          message: challenge || "No details provided",
          phone: "",
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Request failed with ${res.status}`);
      }

      setSubmittedDetails({ name: name.trim(), company: company.trim() });
      setName('');
      setCompany('');
      setChallenge('');
      setStatus({ type: "success", text: "Inquiry sent successfully. Ayush will respond shortly." });
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Could not send your inquiry. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <main id="home">
      <TickerBar />
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block bg-[#F5C400] text-[#1A1A1A] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs tracking-wider uppercase brutal-shadow">
              BUSINESS &amp; DATA ANALYST // 0-TO-1 MVP ARCHITECT
            </div>
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-tight text-[#1A1A1A] uppercase [text-wrap:balance]">
              Turning Operational Friction Into Scalable Business Systems.
            </h1>
            <p className="text-base md:text-lg text-[#4A4A4A] max-w-2xl leading-relaxed font-medium">
              I work directly with CEOs and founders to solve complex business problems with data,
              revamp broken processes, and build &amp; scale MVPs from 0 to 1.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => document.getElementById('book-call-modal')?.click()}
                className="inline-flex items-center gap-2 bg-[#F5C400] text-[#1A1A1A] font-headline font-bold uppercase text-sm px-6 py-3.5 border-2 border-[#1A1A1A] brutal-shadow brutal-shadow-hover hover:bg-[#1A1A1A] hover:text-white transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Book a Strategy Call</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
              <Link
                to="/mvps"
                className="inline-flex items-center gap-2 bg-white text-[#1A1A1A] font-headline font-bold uppercase text-sm px-6 py-3.5 border-2 border-[#1A1A1A] brutal-shadow brutal-shadow-hover hover:bg-[#0047FF] hover:text-white transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Explore 0-to-1 MVPs</span>
                <span className="material-symbols-outlined text-lg">deployed_code</span>
              </Link>
            </div>
          </div>

          {/* Right-side Neo-Brutalist Stat Block */}
          <div className="lg:col-span-5 bg-white border-[3px] border-[#1A1A1A] brutal-shadow-lg p-6 md:p-8">
            <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-3 mb-6">
              <span className="font-headline font-bold uppercase text-xs tracking-widest text-[#4A4A4A]">
                VERIFIED IMPACT METRICS
              </span>
              <span className="w-3 h-3 bg-[#E52421] border border-[#1A1A1A] inline-block" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F5C400] border-2 border-[#1A1A1A] p-4">
                <div className="font-headline font-extrabold text-2xl md:text-3xl text-[#1A1A1A] tabular-nums">
                  ₹3L/mo
                </div>
                <div className="font-headline font-bold text-xs uppercase tracking-tight mt-1 text-[#1A1A1A]">
                  Cost Savings
                </div>
              </div>
              <div className="bg-white border-2 border-[#1A1A1A] p-4">
                <div className="font-headline font-extrabold text-2xl md:text-3xl text-[#1A1A1A] tabular-nums">
                  90%
                </div>
                <div className="font-headline font-bold text-xs uppercase tracking-tight mt-1 text-[#4A4A4A]">
                  Manual Effort Cut
                </div>
              </div>
              <div className="bg-white border-2 border-[#1A1A1A] p-4">
                <div className="font-headline font-extrabold text-2xl md:text-3xl text-[#E52421] tabular-nums">
                  ₹1Cr → ₹5L
                </div>
                <div className="font-headline font-bold text-xs uppercase tracking-tight mt-1 text-[#4A4A4A]">
                  Loss Reduction
                </div>
              </div>
              <div className="bg-[#0047FF] text-white border-2 border-[#1A1A1A] p-4">
                <div className="font-headline font-extrabold text-2xl md:text-3xl tabular-nums">
                  25+
                </div>
                <div className="font-headline font-bold text-xs uppercase tracking-tight mt-1">
                  Workflows Automated
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Value Pillars */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]" id="about">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="font-headline font-bold text-xs uppercase tracking-widest text-[#0047FF]">
              01 // CAPABILITIES
            </span>
            <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-[#1A1A1A] mt-1">
              How I Drive Business Excellence
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-sm text-[#4A4A4A] max-w-md font-medium">
              Structured execution at the intersection of executive strategy, operational engineering,
              and rapid product delivery.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/about"
                className="font-headline font-bold text-xs uppercase text-[#0047FF] hover:underline cursor-pointer"
              >
                Full Track Record →
              </Link>
              <Link
                to="/philosophy"
                className="font-headline font-bold text-xs uppercase text-[#E52421] hover:underline cursor-pointer"
              >
                Operating Philosophy →
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1 */}
          <article className="bg-white border-2 border-[#1A1A1A] p-5 md:p-6 brutal-shadow flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="w-9 h-9 bg-[#F5C400] border-2 border-[#1A1A1A] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[#1A1A1A]">monitoring</span>
              </div>
              <h3 className="font-headline font-bold text-base md:text-lg uppercase leading-snug mb-2 text-[#1A1A1A]">
                Executive &amp; CEO Alignment
              </h3>
              <p className="text-xs md:text-sm text-[#4A4A4A] leading-relaxed">
                Translating founder vision into measurable KPIs, CEO/COO dashboards, and daily D-1
                decision intelligence.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#1A1A1A]">
              01 // STRATEGY
            </div>
          </article>

          {/* Pillar 2 */}
          <article className="bg-white border-2 border-[#1A1A1A] p-5 md:p-6 brutal-shadow flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="w-9 h-9 bg-[#E52421] text-white border-2 border-[#1A1A1A] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">account_tree</span>
              </div>
              <h3 className="font-headline font-bold text-base md:text-lg uppercase leading-snug mb-2 text-[#1A1A1A]">
                Process Revamp &amp; Implementation
              </h3>
              <p className="text-xs md:text-sm text-[#4A4A4A] leading-relaxed">
                Auditing operational bottlenecks, designing SOPs, and automating reconciliation,
                approvals, and CRM pipelines.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#1A1A1A]">
              02 // OPERATIONS
            </div>
          </article>

          {/* Pillar 3 */}
          <article className="bg-white border-2 border-[#1A1A1A] p-5 md:p-6 brutal-shadow flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="w-9 h-9 bg-[#0047FF] text-white border-2 border-[#1A1A1A] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">query_stats</span>
              </div>
              <h3 className="font-headline font-bold text-base md:text-lg uppercase leading-snug mb-2 text-[#1A1A1A]">
                Data-Driven Problem Solving
              </h3>
              <p className="text-xs md:text-sm text-[#4A4A4A] leading-relaxed">
                Root-cause variance analysis across finance, marketing funnels (GA4, Meta Ads,
                Shopify), and logistics.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#1A1A1A]">
              03 // ANALYTICS
            </div>
          </article>

          {/* Pillar 4 */}
          <article className="bg-white border-2 border-[#1A1A1A] p-5 md:p-6 brutal-shadow flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="w-9 h-9 bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">rocket_launch</span>
              </div>
              <h3 className="font-headline font-bold text-base md:text-lg uppercase leading-snug mb-2 text-[#1A1A1A]">
                0-to-1 MVP Building &amp; Scaling
              </h3>
              <p className="text-xs md:text-sm text-[#4A4A4A] leading-relaxed">
                Rapidly architecting and shipping functional AI, OCR, and internal web portals from
                scratch to production.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#1A1A1A]">
              04 // ENGINEERING
            </div>
          </article>
        </div>
      </section>

      {/* Featured 0-to-1 MVPs & Systems */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]" id="mvps">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="font-headline font-bold text-xs uppercase tracking-widest text-[#E52421]">
              02 // PRODUCT ARCHITECTURE
            </span>
            <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-[#1A1A1A] mt-1">
              MVPs Built &amp; Scaled From 0 to 1
            </h2>
          </div>
          <Link
            to="/mvps"
            className="inline-flex items-center gap-2 bg-white border-2 border-[#1A1A1A] px-4 py-2 font-headline font-bold text-xs uppercase brutal-shadow-sm brutal-shadow-hover hover:bg-[#F5C400] transition-all cursor-pointer"
          >
            <span>VIEW ALL 5 INTERACTIVE MVPS</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* MVP 1 */}
          <Link
            to="/mvps"
            className="bg-white border-[3px] border-[#1A1A1A] p-6 md:p-8 brutal-shadow-lg brutal-shadow-hover flex flex-col justify-between cursor-pointer text-decoration-none"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="bg-[#F5C400] text-[#1A1A1A] border-2 border-[#1A1A1A] px-2.5 py-0.5 font-headline font-bold text-xs uppercase">
                  FINTECH / OCR
                </span>
                <span className="material-symbols-outlined text-[#1A1A1A]">document_scanner</span>
              </div>
              <h3 className="font-headline font-extrabold text-2xl uppercase text-[#1A1A1A] mb-2">
                Payment OCR (Mirage Vision)
              </h3>
              <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed">
                Automated receipt-to-ledger extraction eliminating manual entry.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-[#1A1A1A] flex items-center justify-between font-headline text-xs font-bold uppercase">
              <span>ZERO MANUAL ENTRY</span>
              <span className="text-[#E52421]">PRODUCTION READY</span>
            </div>
          </Link>

          {/* MVP 2 */}
          <Link
            to="/mvps"
            className="bg-white border-[3px] border-[#1A1A1A] p-6 md:p-8 brutal-shadow-lg brutal-shadow-hover flex flex-col justify-between cursor-pointer text-decoration-none"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="bg-[#0047FF] text-white border-2 border-[#1A1A1A] px-2.5 py-0.5 font-headline font-bold text-xs uppercase">
                  LOCAL AI / API
                </span>
                <span className="material-symbols-outlined text-[#1A1A1A]">memory</span>
              </div>
              <h3 className="font-headline font-extrabold text-2xl uppercase text-[#1A1A1A] mb-2">
                TinyLLM (Private Local AI)
              </h3>
              <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed">
                Quantized Qwen1.5-0.5B FastAPI service running under 400MB RAM.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-[#1A1A1A] flex items-center justify-between font-headline text-xs font-bold uppercase">
              <span>&lt;400MB RAM FOOTPRINT</span>
              <span className="text-[#E52421]">FASTAPI SERVICE</span>
            </div>
          </Link>

          {/* MVP 3 */}
          <Link
            to="/mvps"
            className="bg-white border-[3px] border-[#1A1A1A] p-6 md:p-8 brutal-shadow-lg brutal-shadow-hover flex flex-col justify-between cursor-pointer text-decoration-none"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="bg-[#E52421] text-white border-2 border-[#1A1A1A] px-2.5 py-0.5 font-headline font-bold text-xs uppercase">
                  MULTIMODAL AI
                </span>
                <span className="material-symbols-outlined text-[#1A1A1A]">record_voice_over</span>
              </div>
              <h3 className="font-headline font-extrabold text-2xl uppercase text-[#1A1A1A] mb-2">
                SpeakBetter (AI Voice Coach)
              </h3>
              <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed">
                Multimodal English speech coach with real-time feedback &amp; streak tracking.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-[#1A1A1A] flex items-center justify-between font-headline text-xs font-bold uppercase">
              <span>REAL-TIME FEEDBACK</span>
              <span className="text-[#E52421]">STREAK ENGINE</span>
            </div>
          </Link>

          {/* MVP 4 */}
          <Link
            to="/mvps"
            className="bg-white border-[3px] border-[#1A1A1A] p-6 md:p-8 brutal-shadow-lg brutal-shadow-hover flex flex-col justify-between cursor-pointer text-decoration-none"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-2.5 py-0.5 font-headline font-bold text-xs uppercase">
                  AUTOMATION
                </span>
                <span className="material-symbols-outlined text-[#1A1A1A]">hub</span>
              </div>
              <h3 className="font-headline font-extrabold text-2xl uppercase text-[#1A1A1A] mb-2">
                Agentic AI &amp; n8n Workflows
              </h3>
              <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed">
                25+ autonomous workflows connecting Razorpay, Shopify, CRM, and Telegram bots.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-[#1A1A1A] flex items-center justify-between font-headline text-xs font-bold uppercase">
              <span>25+ WORKFLOWS LIVE</span>
              <span className="text-[#E52421]">END-TO-END SYNC</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Track Record Snapshot */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="font-headline font-bold text-xs uppercase tracking-widest text-[#4A4A4A]">
              03 // EXPERIENCE
            </span>
            <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-[#1A1A1A] mt-1">
              Proven Impact Across High-Growth Teams
            </h2>
          </div>
          <Link
            to="/impact"
            className="inline-flex items-center gap-2 font-headline font-bold text-xs uppercase text-[#0047FF] hover:underline cursor-pointer"
          >
            <span>See Impact &amp; Implementation Matrix</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* BigBox International */}
          <div className="bg-white border-2 border-[#1A1A1A] p-6 brutal-shadow">
            <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-2">
              ASSISTANT MANAGER - BUSINESS ANALYST
            </div>
            <h3 className="font-headline font-extrabold text-2xl uppercase text-[#1A1A1A] mb-3">
              BigBox International
            </h3>
            <p className="text-sm text-[#4A4A4A] leading-relaxed">
              Leading cross-functional process revamps, executive reporting, and 0-to-1 internal
              automation systems.
            </p>
          </div>

          {/* Laiqa Wellness */}
          <div className="bg-[#F5C400] border-2 border-[#1A1A1A] p-6 brutal-shadow">
            <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] mb-2">
              BUSINESS ANALYST
            </div>
            <h3 className="font-headline font-extrabold text-2xl uppercase text-[#1A1A1A] mb-3">
              Laiqa Wellness
            </h3>
            <p className="text-sm text-[#1A1A1A] font-medium leading-relaxed">
              Drove <strong>2x revenue growth</strong> and <strong>+28% conversion</strong> through
              funnel analytics and operational optimization.
            </p>
          </div>

          {/* Flipkart */}
          <div className="bg-white border-2 border-[#1A1A1A] p-6 brutal-shadow">
            <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-2">
              EXECUTIVE DATA ANALYST
            </div>
            <h3 className="font-headline font-extrabold text-2xl uppercase text-[#1A1A1A] mb-3">
              Flipkart
            </h3>
            <p className="text-sm text-[#4A4A4A] leading-relaxed">
              Processed <strong>5L+ rows/day</strong> at scale and elevated{' '}
              <strong>CSAT from 6.4 to 9.3</strong> via root-cause analytics.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 bg-[#F4F3EF]" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block bg-[#E52421] text-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
              LET&apos;S BUILD &amp; SCALE
            </span>
            <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-[#1A1A1A] leading-tight">
              Ready to Revamp Your Processes or Scale an MVP?
            </h2>
            <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed">
              Whether you need to untangle operational bottlenecks, build CEO-level decision
              intelligence, or ship a 0-to-1 AI MVP, let&apos;s talk.
            </p>
            <div className="space-y-3 pt-2">
              <a
                className="flex items-center gap-3 p-3 bg-white border-2 border-[#1A1A1A] brutal-shadow brutal-shadow-hover transition-all"
                href="mailto:ayushvishwakarma0512@gmail.com"
              >
                <span className="material-symbols-outlined text-[#E52421]">mail</span>
                <span className="font-headline font-bold text-sm text-[#1A1A1A] break-all">
                  ayushvishwakarma0512@gmail.com
                </span>
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  className="flex items-center justify-center gap-2 p-3 bg-white border-2 border-[#1A1A1A] brutal-shadow brutal-shadow-hover font-headline font-bold text-sm uppercase transition-all"
                  href="https://www.linkedin.com/in/ayushvishwakarma0512"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>LinkedIn</span>
                  <span className="material-symbols-outlined text-base">open_in_new</span>
                </a>
                <a
                  className="flex items-center justify-center gap-2 p-3 bg-white border-2 border-[#1A1A1A] brutal-shadow brutal-shadow-hover font-headline font-bold text-sm uppercase transition-all"
                  href="https://github.com/Ayushvish0512"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>GitHub</span>
                  <span className="material-symbols-outlined text-base">open_in_new</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white border-[3px] border-[#1A1A1A] p-6 md:p-8 brutal-shadow-lg">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  className="block font-headline font-bold text-xs uppercase tracking-wider text-[#1A1A1A] mb-2"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b-2 border-[#1A1A1A] px-0 py-2.5 text-[#1A1A1A] placeholder:text-[#4A4A4A] focus:outline-none focus:border-[#0047FF] font-body text-sm"
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label
                  className="block font-headline font-bold text-xs uppercase tracking-wider text-[#1A1A1A] mb-2"
                  htmlFor="company"
                >
                  Company
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b-2 border-[#1A1A1A] px-0 py-2.5 text-[#1A1A1A] placeholder:text-[#4A4A4A] focus:outline-none focus:border-[#0047FF] font-body text-sm"
                  id="company"
                  name="company"
                  placeholder="Company or startup name"
                  required
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <label
                  className="block font-headline font-bold text-xs uppercase tracking-wider text-[#1A1A1A] mb-2"
                  htmlFor="challenge"
                >
                  Challenge
                </label>
                <textarea
                  className="w-full bg-transparent border-0 border-b-2 border-[#1A1A1A] px-0 py-2.5 text-[#1A1A1A] placeholder:text-[#4A4A4A] focus:outline-none focus:border-[#0047FF] font-body text-sm resize-none"
                  id="challenge"
                  name="challenge"
                  placeholder="Briefly describe the process bottleneck or 0-to-1 MVP you want to build..."
                  required
                  rows={3}
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                />
              </div>
              <button
                className="w-full bg-[#F5C400] text-[#1A1A1A] font-headline font-extrabold uppercase text-sm py-4 border-2 border-[#1A1A1A] brutal-shadow brutal-shadow-hover hover:bg-[#1A1A1A] hover:text-white transition-all cursor-pointer"
                type="submit"
                disabled={sending}
              >
                {sending ? "Sending..." : "Submit Inquiry"}
              </button>
              {status && (
                <div
                  className={`p-4 rounded-lg text-xs font-headline font-bold uppercase transition-all ${
                    status.type === "success"
                      ? "bg-[#E52421]/10 border-2 border-[#E52421] text-[#E52421]"
                      : "bg-[#1A1A1A]/10 border-2 border-[#1A1A1A] text-[#1A1A1A]"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {status.text}
                </div>
              )}
              {submittedDetails && (
                <div className="bg-white border-2 border-[#1A1A1A] p-4 font-headline font-bold text-xs uppercase text-[#0047FF]">
                  Inquiry received from {submittedDetails.name} ({submittedDetails.company}). Ayush
                  will respond shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}