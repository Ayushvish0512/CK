import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RESUME_TEXT } from '../data/portfolioData';
import { TickerBar } from './TickerBar';

export function AboutPage() {
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleDownloadResume = () => {
    const blob = new Blob([RESUME_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ayush_Vishwakarma_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setResumeNotice(true);
    setTimeout(() => setResumeNotice(false), 4000);
  };

  return (
    <main>
      <TickerBar />
      {/* Hero / Positioning */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-16 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-block bg-[#F5C400] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs md:text-sm uppercase tracking-wider text-[#1A1A1A]">
              ABOUT AYUSH VISHWAKARMA // BUSINESS EXCELLENCE &amp; DATA ANALYTICS
            </div>
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[1.02] text-[#1A1A1A] [text-wrap:balance]">
              Bridging CEO Vision, Data Analytics, and 0-to-1 Execution.
            </h1>
            <p className="font-body text-lg md:text-xl text-[#4A4A4A] max-w-3xl leading-relaxed">
              I don&apos;t just build dashboards—I partner with leadership to revamp operational
              processes, eliminate financial leakage, and ship MVPs that scale.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/philosophy"
                className="inline-flex items-center gap-2 bg-white border-2 border-[#1A1A1A] px-4 py-2.5 font-headline font-bold text-xs uppercase brutal-shadow-sm brutal-shadow-hover hover:bg-[#F5C400] transition-all cursor-pointer"
              >
                <span>Read Operating Philosophy</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
              <Link
                to="/mvps"
                className="inline-flex items-center gap-2 bg-white border-2 border-[#1A1A1A] px-4 py-2.5 font-headline font-bold text-xs uppercase brutal-shadow-sm brutal-shadow-hover hover:bg-[#0047FF] hover:text-white transition-all cursor-pointer"
              >
                <span>Inspect 0-to-1 MVPs</span>
                <span className="material-symbols-outlined text-base">deployed_code</span>
              </Link>
            </div>
          </div>

          {/* Bauhaus Geometric Accent Block */}
          <div className="lg:col-span-4 bg-white border-2 border-[#1A1A1A] p-6 brutal-shadow-lg">
            <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-3 mb-4">
              <span className="font-headline font-bold uppercase text-sm tracking-wider">
                Impact Snapshot
              </span>
              <span className="material-symbols-outlined text-[#E52421]">analytics</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F5C400] border-2 border-[#1A1A1A] p-3">
                <div className="font-headline font-extrabold text-2xl text-[#1A1A1A] tabular-nums">
                  ₹3L+/mo
                </div>
                <div className="font-body text-xs font-semibold text-[#1A1A1A] mt-1">
                  Ops Cost Saved
                </div>
              </div>
              <div className="bg-[#0047FF] border-2 border-[#1A1A1A] p-3 text-white">
                <div className="font-headline font-extrabold text-2xl tabular-nums">2×</div>
                <div className="font-body text-xs font-semibold mt-1">Revenue Growth</div>
              </div>
              <div className="bg-[#E52421] border-2 border-[#1A1A1A] p-3 text-white">
                <div className="font-headline font-extrabold text-2xl tabular-nums">95%</div>
                <div className="font-body text-xs font-semibold mt-1">Loss Reduction</div>
              </div>
              <div className="bg-white border-2 border-[#1A1A1A] p-3">
                <div className="font-headline font-extrabold text-2xl text-[#1A1A1A] tabular-nums">
                  25+
                </div>
                <div className="font-body text-xs font-semibold text-[#4A4A4A] mt-1">
                  n8n/API Flows
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Facts Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-[#1A1A1A] bg-white brutal-shadow">
          <div className="p-4 border-b-2 lg:border-b-0 sm:border-r-2 border-[#1A1A1A] flex items-center gap-3">
            <span className="material-symbols-outlined text-[#F5C400]">location_on</span>
            <span className="font-headline font-bold text-sm uppercase tracking-tight">
              Gurugram, India
            </span>
          </div>
          <div className="p-4 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A] flex items-center gap-3">
            <span className="material-symbols-outlined text-[#0047FF]">work_history</span>
            <span className="font-headline font-bold text-sm uppercase tracking-tight">
              3+ Yrs Domain Experience
            </span>
          </div>
          <div className="p-4 border-b-2 sm:border-b-0 sm:border-r-2 border-[#1A1A1A] flex items-center gap-3">
            <span className="material-symbols-outlined text-[#E52421]">terminal</span>
            <span className="font-headline font-bold text-sm uppercase tracking-tight">
              4+ Yrs Technical Delivery
            </span>
          </div>
          <div className="p-4 bg-[#F5C400] flex items-center gap-3">
            <span className="material-symbols-outlined text-[#1A1A1A]">bolt</span>
            <span className="font-headline font-bold text-sm uppercase tracking-tight text-[#1A1A1A]">
              Available for Impact Roles &amp; Advisory
            </span>
          </div>
        </div>
      </section>

      {/* Experience & Process Revamp Track Record */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="font-headline font-bold text-xs uppercase tracking-widest text-[#E52421]">
              01 // TRACK RECORD
            </span>
            <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight mt-1">
              Experience Working With CEOs &amp; Scaling Operations
            </h2>
          </div>
          <div className="font-headline font-bold text-sm uppercase border-2 border-[#1A1A1A] px-3 py-1 bg-white self-start md:self-auto tabular-nums">
            2022 — Present
          </div>
        </div>

        <div className="space-y-8 relative">
          {/* Card 1: BigBox International */}
          <article className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 border-b-2 border-[#1A1A1A] pb-4 mb-5">
              <div>
                <h3 className="font-headline font-extrabold text-xl md:text-2xl uppercase tracking-tight text-[#1A1A1A]">
                  BigBox International Private Limited — Assistant Manager, Business Analyst
                </h3>
              </div>
              <span className="inline-block bg-[#F5C400] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase tracking-wider self-start lg:self-auto whitespace-nowrap">
                May 2026 – Present
              </span>
            </div>
            <p className="font-body text-[#4A4A4A] leading-relaxed">
              Managed ₹ lakhs in activity expenses, variance analysis across bank statements &amp;
              vendor payments, built internal web portal for field teams, and created CEO/COO
              dashboards + Python Telegram D-1 expense bot.
            </p>
          </article>

          {/* Card 2: Laiqa Wellness */}
          <article className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 border-b-2 border-[#1A1A1A] pb-4 mb-5">
              <div>
                <h3 className="font-headline font-extrabold text-xl md:text-2xl uppercase tracking-tight text-[#1A1A1A]">
                  Laiqa Wellness — Business Analyst
                </h3>
              </div>
              <span className="inline-block bg-[#0047FF] text-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase tracking-wider self-start lg:self-auto whitespace-nowrap">
                Apr 2025 – May 2026
              </span>
            </div>
            <p className="font-body text-[#4A4A4A] leading-relaxed">
              Owned marketing, sales &amp; ops analytics (SQL, Python, GA4, CRM). Built 25+ n8n/API
              workflows reducing manual effort by 90% and saving ₹3L/month. Integrated WordPress,
              Razorpay, Meta Ads, Shopify, driving 2× revenue growth and +28% conversion.
            </p>
          </article>

          {/* Card 3: Flipkart */}
          <article className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 border-b-2 border-[#1A1A1A] pb-4 mb-5">
              <div>
                <h3 className="font-headline font-extrabold text-xl md:text-2xl uppercase tracking-tight text-[#1A1A1A]">
                  Flipkart — Executive Data Analyst
                </h3>
              </div>
              <span className="inline-block bg-[#E52421] text-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase tracking-wider self-start lg:self-auto whitespace-nowrap">
                Apr 2024 – Apr 2025
              </span>
            </div>
            <p className="font-body text-[#4A4A4A] leading-relaxed">
              Processed 5+ lakh rows/day, automated reporting saving 4 hrs/day, cut shipment losses
              from ₹1Cr to ₹5L, and lifted CSAT from 6.4 to 9.3/10.
            </p>
          </article>

          {/* Card 4: Webmobi360 & Sharp Programmer Technology */}
          <article className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 border-b-2 border-[#1A1A1A] pb-4 mb-5">
              <div>
                <h3 className="font-headline font-extrabold text-xl md:text-2xl uppercase tracking-tight text-[#1A1A1A]">
                  Webmobi360 &amp; Sharp Programmer Technology
                </h3>
              </div>
              <span className="inline-block bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase tracking-wider self-start lg:self-auto whitespace-nowrap">
                2022 – 2024
              </span>
            </div>
            <p className="font-body text-[#4A4A4A] leading-relaxed">
              Delivered 50+ BA projects in 4 months (-25% turnaround time) and mentored 4+
              programming batches.
            </p>
          </article>
        </div>
      </section>

      {/* Technical & Business Excellence Matrix */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mb-10">
          <span className="font-headline font-bold text-xs uppercase tracking-widest text-[#0047FF]">
            02 // CAPABILITIES
          </span>
          <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight mt-1">
            Core Capabilities &amp; Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Box 1: Data & BI */}
          <div className="bg-white border-2 border-[#1A1A1A] p-6 brutal-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-3 mb-4">
                <h3 className="font-headline font-extrabold text-xl uppercase tracking-tight">
                  Data &amp; BI
                </h3>
                <span className="material-symbols-outlined text-[#F5C400]">bar_chart</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#F5C400] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Python
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  SQL
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Power BI
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Tableau
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  GA4
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Metabase
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  MS Excel
                </span>
              </div>
            </div>
          </div>

          {/* Box 2: Automation & Backend */}
          <div className="bg-white border-2 border-[#1A1A1A] p-6 brutal-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-3 mb-4">
                <h3 className="font-headline font-extrabold text-xl uppercase tracking-tight">
                  Automation &amp; Backend
                </h3>
                <span className="material-symbols-outlined text-[#0047FF]">settings_suggest</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#0047FF] text-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  n8n
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Zapier
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  FastAPI
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  PostgreSQL
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  REST APIs
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Webhooks
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Docker
                </span>
              </div>
            </div>
          </div>

          {/* Box 3: AI & Machine Learning */}
          <div className="bg-white border-2 border-[#1A1A1A] p-6 brutal-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-3 mb-4">
                <h3 className="font-headline font-extrabold text-xl uppercase tracking-tight">
                  AI &amp; Machine Learning
                </h3>
                <span className="material-symbols-outlined text-[#E52421]">psychology</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#E52421] text-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Generative AI
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Agentic AI
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  NLP (NLTK, spaCy)
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Scikit-Learn
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Pandas
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  NumPy
                </span>
              </div>
            </div>
          </div>

          {/* Box 4: Business Excellence */}
          <div className="bg-white border-2 border-[#1A1A1A] p-6 brutal-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-3 mb-4">
                <h3 className="font-headline font-extrabold text-xl uppercase tracking-tight">
                  Business Excellence
                </h3>
                <span className="material-symbols-outlined text-[#F5C400]">verified</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Financial Reconciliation
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Cost Control
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  SOPs
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  BRD/FRD
                </span>
                <span className="bg-white border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase">
                  Funnel Optimization
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Credentials */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="mb-10">
          <span className="font-headline font-bold text-xs uppercase tracking-widest text-[#F5C400]">
            03 // CREDENTIALS
          </span>
          <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight mt-1">
            Education &amp; Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow">
            <div className="bg-[#F5C400] border-2 border-[#1A1A1A] w-10 h-10 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-[#1A1A1A]">school</span>
            </div>
            <h3 className="font-headline font-bold text-base md:text-lg uppercase tracking-tight mb-2 leading-snug">
              Post Graduation in Analytics &amp; Machine Learning
            </h3>
            <p className="font-body text-sm text-[#1A1A1A] font-medium">Imarticus Learning, Lucknow</p>
          </div>

          <div className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow">
            <div className="bg-[#0047FF] border-2 border-[#1A1A1A] w-10 h-10 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-white">account_balance</span>
            </div>
            <h3 className="font-headline font-bold text-base md:text-lg uppercase tracking-tight mb-2 leading-snug">
              Bachelor of Commerce
            </h3>
            <p className="font-body text-sm text-[#1A1A1A] font-medium">DAV PG College, Kanpur</p>
          </div>

          <div className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow">
            <div className="bg-[#E52421] border-2 border-[#1A1A1A] w-10 h-10 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-white">workspace_premium</span>
            </div>
            <h3 className="font-headline font-bold text-base md:text-lg uppercase tracking-tight mb-2 leading-snug">
              Technical &amp; Financial Certifications
            </h3>
            <p className="font-body text-sm text-[#1A1A1A] font-medium">O Level, CCC, Tally ERP 9</p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 bg-[#F4F3EF]">
        <div className="bg-[#F5C400] border-2 border-[#1A1A1A] p-8 md:p-12 brutal-shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-[#1A1A1A]">
              Let's Solve Your Next Operational Challenge
            </h2>
            <p className="font-body text-base md:text-lg text-[#1A1A1A] mt-3 font-medium">
              Available for high-impact Business &amp; Data Analytics roles, operational revamps,
              and 0-to-1 MVP execution.
            </p>
            {resumeNotice && (
              <p className="mt-3 font-headline font-bold text-xs uppercase text-[#1A1A1A] bg-white border-2 border-[#1A1A1A] inline-block px-3 py-1">
                Resume downloaded (Ayush_Vishwakarma_Resume.txt)
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => document.getElementById('book-call-modal')?.click()}
              className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-6 py-3 font-headline font-bold uppercase text-sm tracking-tight brutal-shadow hover:bg-white hover:text-[#1A1A1A] active:translate-x-0.5 active:translate-y-0.5 transition-all duration-100 flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">call</span>
              <span>Book a Call</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadResume}
              className="bg-white text-[#1A1A1A] border-2 border-[#1A1A1A] px-6 py-3 font-headline font-bold uppercase text-sm tracking-tight brutal-shadow hover:bg-[#F5C400] active:translate-x-0.5 active:translate-y-0.5 transition-all duration-100 flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">download</span>
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}