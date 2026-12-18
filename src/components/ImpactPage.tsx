import { useState } from 'react';
import { TickerBar } from './TickerBar';

const EXISTING_TOOLS = ['Google Sheets', 'Excel', 'PostgreSQL', 'Shopify', 'Razorpay', 'Zoho'];

const BUDGET_TIERS = [
  { id: 'lean', title: '01 Lean MVP', desc: 'Single workflow', highlight: false },
  { id: 'standard', title: '02 Standard Automation', desc: 'Multi-system sync', highlight: false },
  { id: 'private', title: '03 Full Private Stack', desc: 'Self-hosted + AI', highlight: true },
];

export function ImpactPage() {
  const [selectedTools, setSelectedTools] = useState<string[]>(['Google Sheets', 'Shopify']);
  const [selectedTier, setSelectedTier] = useState<string>('private');

  const toggleTool = (tool: string) => {
    setSelectedTools((prev) =>
      prev.includes(tool) ? prev.filter((item) => item !== tool) : [...prev, tool]
    );
  };

  return (
    <main>
      <TickerBar />
      {/* Hero Section */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#F5C400] border-2 border-[#1A1A1A] px-3 py-1.5 brutal-shadow-sm">
                <span className="w-2.5 h-2.5 bg-[#E52421] border border-[#1A1A1A] inline-block" />
                <span className="font-headline font-bold text-xs md:text-sm uppercase tracking-wider text-[#1A1A1A]">
                  REAL-WORLD USABILITY &amp; IMPLEMENTATION
                </span>
              </div>
              <h1 className="font-headline font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.02] text-[#1A1A1A] [text-wrap:balance]">
                WHAT&apos;S THE IMPACT? TRANSPARENT, MEASURABLE OPERATIONAL SCENARIOS.
              </h1>
              <p className="text-lg md:text-xl text-[#4A4A4A] font-body leading-relaxed max-w-2xl">
                Focused MVPs eliminate manual bottlenecks, compress weekly reporting cycles, and
                replace bloated SaaS subscriptions with lean, owned infrastructure&mdash;translating
                directly into measurable time saved and strict cost control.
              </p>
            </div>

            {/* Right Column: Bauhaus Positioning Standard Card */}
            <div className="lg:col-span-5">
              <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow">
                <div className="bg-[#1A1A1A] text-white px-6 py-4 border-b-2 border-[#1A1A1A] flex items-center justify-between">
                  <h2 className="font-headline font-bold uppercase tracking-wider text-sm">
                    POSITIONING STANDARD
                  </h2>
                  <span className="material-symbols-outlined text-[#F5C400]">verified</span>
                </div>
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#F5C400] border-2 border-[#1A1A1A] p-4">
                      <div className="font-headline font-black text-3xl text-[#1A1A1A] tabular-nums">
                        1&ndash;2 WKS
                      </div>
                      <div className="font-headline font-bold text-xs uppercase tracking-wider text-[#1A1A1A] mt-1">
                        Lean MVP Cycle
                      </div>
                    </div>
                    <div className="bg-[#0047FF] text-white border-2 border-[#1A1A1A] p-4">
                      <div className="font-headline font-black text-3xl tabular-nums">100%</div>
                      <div className="font-headline font-bold text-xs uppercase tracking-wider mt-1">
                        Data Ownership
                      </div>
                    </div>
                  </div>
                  <div className="border-t-2 border-[#1A1A1A] pt-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#E52421] mt-0.5">
                        fact_check
                      </span>
                      <p className="text-sm text-[#1A1A1A] leading-snug">
                        <strong className="font-headline uppercase">Grounded in Benchmarks:</strong>{' '}
                        All projections below are operational benchmarks based on standard workflow
                        architecture&mdash;never fabricated client results.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-[#0047FF] mt-0.5">
                        architecture
                      </span>
                      <p className="text-sm text-[#1A1A1A] leading-snug">
                        <strong className="font-headline uppercase">Form Follows Function:</strong>{' '}
                        Built to solve immediate operational friction without unnecessary enterprise
                        bloat.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01 // HYPOTHETICAL / BENCHMARK-BASED ESTIMATES */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#E8E6DF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="mb-12">
            <p className="font-headline font-bold text-xs uppercase tracking-widest text-[#E52421] mb-2">
              SECTION 01 // HYPOTHETICAL / BENCHMARK-BASED ESTIMATES
            </p>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tight text-[#1A1A1A]">
              ILLUSTRATIVE IMPACT SCENARIOS
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Scenario A */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow flex flex-col justify-between">
              <div>
                <div className="bg-[#F5C400] border-b-2 border-[#1A1A1A] px-6 py-4 flex items-center justify-between">
                  <span className="font-headline font-black text-sm uppercase tracking-wider text-[#1A1A1A]">
                    SCENARIO A
                  </span>
                  <span className="material-symbols-outlined text-[#1A1A1A]">
                    receipt_long
                  </span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="inline-block border-2 border-[#1A1A1A] px-2.5 py-0.5 text-xs font-headline font-bold uppercase bg-white">
                    SME Finance &amp; Ops
                  </div>
                  <h3 className="font-headline font-bold text-2xl uppercase leading-tight text-[#1A1A1A]">
                    Payment OCR + Automated Bank Reconciliation
                  </h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">
                    Replaces manual invoice data entry and spreadsheet cross-checking with automated
                    PDF/receipt extraction, rule-based ledger matching, and exception flagging.
                  </p>
                </div>
              </div>
              <div className="border-t-2 border-[#1A1A1A] bg-white px-6 py-4">
                <div className="font-headline font-black text-2xl text-[#1A1A1A] tabular-nums">
                  70&ndash;85% FASTER
                </div>
                <div className="text-xs font-headline font-bold uppercase tracking-wider text-[#4A4A4A] mt-0.5">
                  Weekly Reconciliation Cycle
                </div>
              </div>
            </article>

            {/* Scenario B */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow flex flex-col justify-between">
              <div>
                <div className="bg-[#0047FF] text-white border-b-2 border-[#1A1A1A] px-6 py-4 flex items-center justify-between">
                  <span className="font-headline font-black text-sm uppercase tracking-wider">
                    SCENARIO B
                  </span>
                  <span className="material-symbols-outlined">hub</span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="inline-block border-2 border-[#1A1A1A] px-2.5 py-0.5 text-xs font-headline font-bold uppercase bg-white">
                    D2C / Service Business
                  </div>
                  <h3 className="font-headline font-bold text-2xl uppercase leading-tight text-[#1A1A1A]">
                    Marketing Attribution + CRM Sync
                  </h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">
                    Unifies ad spend, landing page events, and checkout webhooks into a single source
                    of truth&mdash;eliminating lost leads and disconnected CSV exports.
                  </p>
                </div>
              </div>
              <div className="border-t-2 border-[#1A1A1A] bg-white px-6 py-4">
                <div className="font-headline font-black text-2xl text-[#0047FF] tabular-nums">
                  100% VISIBILITY
                </div>
                <div className="text-xs font-headline font-bold uppercase tracking-wider text-[#4A4A4A] mt-0.5">
                  End-to-End Lead Capture
                </div>
              </div>
            </article>

            {/* Scenario C */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow flex flex-col justify-between">
              <div>
                <div className="bg-[#E52421] text-white border-b-2 border-[#1A1A1A] px-6 py-4 flex items-center justify-between">
                  <span className="font-headline font-black text-sm uppercase tracking-wider">
                    SCENARIO C
                  </span>
                  <span className="material-symbols-outlined">dns</span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="inline-block border-2 border-[#1A1A1A] px-2.5 py-0.5 text-xs font-headline font-bold uppercase bg-white">
                    Growing Team
                  </div>
                  <h3 className="font-headline font-bold text-2xl uppercase leading-tight text-[#1A1A1A]">
                    Private Business Stack + Internal AI
                  </h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">
                    Replaces fragmented per-seat SaaS tools with a consolidated, self-hosted
                    operational stack and internal knowledge assistant running on your own
                    infrastructure.
                  </p>
                </div>
              </div>
              <div className="border-t-2 border-[#1A1A1A] bg-white px-6 py-4">
                <div className="font-headline font-black text-2xl text-[#E52421]">CONSOLIDATED</div>
                <div className="text-xs font-headline font-bold uppercase tracking-wider text-[#4A4A4A] mt-0.5">
                  Self-Hosted Tools &amp; Zero Seat Tax
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 02 // IMPLEMENTATION FIT */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="mb-12">
            <p className="font-headline font-bold text-xs uppercase tracking-widest text-[#0047FF] mb-2">
              SECTION 02 // IMPLEMENTATION FIT
            </p>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tight text-[#1A1A1A]">
              CLIENT-SPECIFIC CUSTOMIZATION MATRIX
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Dimension 01 */}
            <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
                  <span className="font-headline font-black text-sm uppercase tracking-wider text-[#1A1A1A]">
                    DIMENSION 01
                  </span>
                  <span className="bg-[#F5C400] border-2 border-[#1A1A1A] px-2 py-0.5 font-headline font-bold text-xs uppercase">
                    TOOLS
                  </span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase mb-4 text-[#1A1A1A]">
                  By Existing Tools
                </h3>
                  <p className="font-body text-sm text-[#1A1A1A] mb-6 leading-relaxed font-medium">
                    Systems are engineered to plug directly into your current operational stack without
                    forcing a rip-and-replace migration.
                  </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {EXISTING_TOOLS.map((tool) => {
                  const active = selectedTools.includes(tool);
                  return (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleTool(tool)}
                      className={`border-2 border-[#1A1A1A] px-3 py-1 font-headline font-bold text-xs uppercase cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#F5C400] text-[#1A1A1A]'
                          : 'bg-white text-[#1A1A1A] hover:bg-[#E8E6DF]'
                      }`}
                    >
                      {tool}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dimension 02 */}
            <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
                  <span className="font-headline font-black text-sm uppercase tracking-wider text-[#1A1A1A]">
                    DIMENSION 02
                  </span>
                  <span className="bg-[#0047FF] text-white border-2 border-[#1A1A1A] px-2 py-0.5 font-headline font-bold text-xs uppercase">
                    SCOPE
                  </span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase mb-4 text-[#1A1A1A]">
                  By Budget Tier
                </h3>
                 <p className="font-body text-sm text-[#1A1A1A] mb-6 leading-relaxed font-medium">
                   Modular architecture allows you to start with a single high-ROI bottleneck and
                   expand as operational needs grow.
                 </p>
              </div>
              <div className="space-y-3">
                {BUDGET_TIERS.map((tier) => {
                  const active = selectedTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`w-full border-2 border-[#1A1A1A] p-3 flex items-center justify-between cursor-pointer transition-colors text-left ${
                        active
                          ? 'bg-[#F5C400] text-[#1A1A1A]'
                          : 'bg-white text-[#1A1A1A] hover:bg-[#E8E6DF]'
                      }`}
                    >
                      <span className="font-headline font-bold text-sm uppercase">{tier.title}</span>
                      <span
                        className={`text-xs font-body ${
                          active ? 'font-semibold text-[#1A1A1A]' : 'text-[#4A4A4A]'
                        }`}
                      >
                        {tier.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dimension 03 */}
            <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
                  <span className="font-headline font-black text-sm uppercase tracking-wider text-[#1A1A1A]">
                    DIMENSION 03
                  </span>
                  <span className="bg-[#E52421] text-white border-2 border-[#1A1A1A] px-2 py-0.5 font-headline font-bold text-xs uppercase">
                    SCALE
                  </span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase mb-4 text-[#1A1A1A]">
                  By Workflow &amp; Team Size
                </h3>
                 <p className="font-body text-sm text-[#1A1A1A] mb-6 leading-relaxed font-medium">
                   Interfaces and permissions adapt to how your team actually operates&mdash;from solo
                   founders to multi-department ops teams.
                 </p>
              </div>
               <ul className="space-y-3 border-t-2 border-[#1A1A1A] pt-4 text-sm text-[#1A1A1A] font-medium">
                 <li className="flex items-center gap-2.5">
                   <span className="w-2.5 h-2.5 bg-[#F5C400] inline-block shrink-0" />
                   <span>
                     <strong>Solo / Lean (1&ndash;5):</strong> Zero-maintenance scripts &amp; Slack/email
                     alerts.
                   </span>
                 </li>
                 <li className="flex items-center gap-2.5">
                   <span className="w-2.5 h-2.5 bg-[#0047FF] inline-block shrink-0" />
                   <span>
                     <strong>Growth (6&ndash;25):</strong> Role-based dashboards &amp; approval queues.
                   </span>
                 </li>
                 <li className="flex items-center gap-2.5">
                   <span className="w-2.5 h-2.5 bg-[#E52421] inline-block shrink-0" />
                   <span>
                     <strong>Ops-Heavy (25+):</strong> Audit logs, SLAs &amp; private DB pipelines.
                   </span>
                 </li>
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 // VALUE MULTIPLIERS */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#E8E6DF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="mb-12">
            <p className="font-headline font-bold text-xs uppercase tracking-widest text-[#1A1A1A] mb-2">
              SECTION 03 // VALUE MULTIPLIERS
            </p>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tight text-[#1A1A1A]">
              STRATEGIC RECOMMENDATIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#F5C400] border-2 border-[#1A1A1A] flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-[#1A1A1A]">
                    notification_important
                  </span>
                </div>
                <h3 className="font-headline font-bold text-xl uppercase mb-3 text-[#1A1A1A]">
                  Exception-First Alerting
                </h3>
                 <p className="font-body text-sm text-[#1A1A1A] leading-relaxed font-medium">
                   Don&apos;t drown in status notifications. Systems stay silent when everything works
                   and trigger immediate, actionable alerts only when anomalies occur.
                 </p>
              </div>
              <div className="mt-6 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#1A1A1A]">
                01 // SIGNAL OVER NOISE
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#0047FF] border-2 border-[#1A1A1A] flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-white">summarize</span>
                </div>
                <h3 className="font-headline font-bold text-xl uppercase mb-3 text-[#1A1A1A]">
                  Automated Daily Digests
                </h3>
                 <p className="font-body text-sm text-[#1A1A1A] leading-relaxed font-medium">
                   Replace morning status meetings with a crisp 8:00 AM summary of cashflow, lead
                   volume, and pending approvals delivered straight to your inbox.
                 </p>
              </div>
              <div className="mt-6 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#0047FF]">
                02 // ASYNC CLARITY
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#E52421] border-2 border-[#1A1A1A] flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-white">pan_tool</span>
                </div>
                <h3 className="font-headline font-bold text-xl uppercase mb-3 text-[#1A1A1A]">
                  Human-in-the-Loop Gates
                </h3>
                 <p className="font-body text-sm text-[#1A1A1A] leading-relaxed font-medium">
                   Automate 90% of the prep work, but enforce one-click human sign-off before
                   high-stakes actions like payouts, refunds, or bulk outreach.
                 </p>
              </div>
              <div className="mt-6 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#E52421]">
                03 // CONTROLLED RISK
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-[#1A1A1A] border-2 border-[#1A1A1A] flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-white">tune</span>
                </div>
                <h3 className="font-headline font-bold text-xl uppercase mb-3 text-[#1A1A1A]">
                  Periodic KPI &amp; SOP Reviews
                </h3>
                 <p className="font-body text-sm text-[#1A1A1A] leading-relaxed font-medium">
                   Operational systems aren&apos;t static. Schedule quarterly audits to prune unused
                   fields, refine matching rules, and align automation with new SOPs.
                 </p>
              </div>
              <div className="mt-6 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase text-[#1A1A1A]">
                04 // CONTINUOUS FIT
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#F5C400] border-b-2 border-[#1A1A1A]" id="cta-banner">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block bg-[#1A1A1A] text-white px-3 py-1 font-headline font-bold text-xs uppercase tracking-widest">
                NEXT STEP
              </span>
              <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-[#1A1A1A]">
                HAVE AN OPERATIONAL BOTTLENECK? LET&apos;S MAP OUT A PRACTICAL SYSTEM.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => document.getElementById('book-call-modal')?.click()}
              className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-8 py-4 font-headline font-bold uppercase text-base tracking-wider brutal-shadow brutal-shadow-hover hover:bg-white hover:text-[#1A1A1A] transition-colors active:translate-x-0.5 active:translate-y-0.5 shrink-0 cursor-pointer"
            >
              <span>BOOK A SYSTEMS REVIEW</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}