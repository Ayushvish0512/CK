import { TickerBar } from './TickerBar';

export function PhilosophyPage() {
  return (
    <main>
      <TickerBar />
      {/* Hero Section */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Tag, Headline, Subhead */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-block bg-[#1A1A1A] text-white px-3 py-1.5 font-headline font-bold text-xs md:text-sm tracking-widest uppercase">
                WHO AM I // BUSINESS SYSTEMS &amp; OPERATIONS ARCHITECT
              </div>
              <h1 className="font-headline font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[1.02] text-[#1A1A1A] [text-wrap:balance]">
                I DON&apos;T SELL SOFTWARE. I BUILD SYSTEMS THAT MAKE BUSINESSES WORK BETTER.
              </h1>
              <p className="font-body text-lg md:text-xl text-[#4A4A4A] max-w-2xl leading-relaxed">
                Bridging executive strategy and technical execution. I partner with founders and
                leadership teams to replace fragmented spreadsheets and manual bottlenecks with
                resilient, automated operational infrastructure.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-6 py-3 font-headline font-bold uppercase text-sm tracking-wide hover:bg-[#F5C400] hover:text-[#1A1A1A] transition-colors brutal-shadow-sm"
                  href="#philosophy"
                >
                  Explore Operating Philosophy
                </a>
                <a
                  className="bg-white text-[#1A1A1A] border-2 border-[#1A1A1A] px-6 py-3 font-headline font-bold uppercase text-sm tracking-wide hover:bg-[#0047FF] hover:text-white transition-colors"
                  href="#workflow"
                >
                  View Execution Model
                </a>
              </div>
            </div>

            {/* Right Column: Operational Profile Bauhaus Card */}
            <div className="lg:col-span-5">
              <div className="bg-white border-2 border-[#1A1A1A] brutal-shadow">
                <div className="bg-[#F5C400] border-b-2 border-[#1A1A1A] px-6 py-4 flex items-center justify-between">
                  <span className="font-headline font-black uppercase tracking-tight text-lg text-[#1A1A1A]">
                    OPERATIONAL PROFILE
                  </span>
                  <span className="material-symbols-outlined text-[#1A1A1A]">
                    architecture
                  </span>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <div className="font-headline font-bold text-xs uppercase tracking-widest text-[#4A4A4A] mb-3">
                      CORE FOCUS
                    </div>
                    <ul className="space-y-3 font-body text-sm md:text-base font-medium text-[#1A1A1A]">
                      <li className="flex items-start gap-3">
                        <span className="w-3 h-3 bg-[#E52421] border border-[#1A1A1A] mt-1.5 shrink-0" />
                        <span>Revenue &amp; Expense Reconciliation</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-3 h-3 bg-[#0047FF] border border-[#1A1A1A] mt-1.5 shrink-0" />
                        <span>Process Automation</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-3 h-3 bg-[#F5C400] border border-[#1A1A1A] mt-1.5 shrink-0" />
                        <span>Executive BI</span>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t-2 border-[#1A1A1A] pt-5">
                    <div className="font-headline font-bold text-xs uppercase tracking-widest text-[#4A4A4A] mb-2">
                      EXECUTION POSTURE
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A] leading-relaxed">
                      Calm, systematic execution from problem discovery to production. Zero fluff,
                      zero over-engineering—just reliable systems built for daily operational
                      reality.
                    </p>
                  </div>

                  {/* Geometric Accent Bar */}
                  <div className="grid grid-cols-3 h-3 border-2 border-[#1A1A1A]">
                    <div className="bg-[#F5C400]" />
                    <div className="bg-[#E52421] border-x-2 border-[#1A1A1A]" />
                    <div className="bg-[#0047FF]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01 // OPERATING PHILOSOPHY */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#E8E6DF]" id="philosophy">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="mb-12">
            <div className="font-headline font-bold text-xs md:text-sm uppercase tracking-widest text-[#E52421] mb-2">
              SECTION 01 // OPERATING PHILOSOPHY
            </div>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tight text-[#1A1A1A]">
              BUSINESS MINDSET &amp; PROBLEM-SOLVING APPROACH
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Card 01 */}
            <div className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all brutal-shadow-hover flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-[#F5C400] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-black text-xl text-[#1A1A1A] tabular-nums">
                    01
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">target</span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Business Problem First
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed">
                  Technology is never the starting point. Every engagement begins by isolating the
                  exact operational friction, margin leak, or decision delay—ensuring we solve the
                  root business constraint before writing a single line of code.
                </p>
              </div>
            </div>

            {/* Card 02 */}
            <div className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all brutal-shadow-hover flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-[#0047FF] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-black text-xl text-white tabular-nums">
                    02
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">query_stats</span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Data-Driven Clarity
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed">
                  Executives shouldn&apos;t wait until month-end to know how the business is
                  performing. I unify fragmented data sources into clean, reconciled, real-time
                  truth so leadership can act with certainty.
                </p>
              </div>
            </div>

            {/* Card 03 */}
            <div className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all brutal-shadow-hover flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-[#E52421] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-black text-xl text-white tabular-nums">
                    03
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">deployed_code</span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Ownership &amp; Simplicity
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed">
                  Complex systems break; simple systems scale. I architect lean, maintainable
                  workflows with clear documentation and zero vendor lock-in, empowering your
                  internal team to own and operate them effortlessly.
                </p>
              </div>
            </div>

            {/* Card 04 */}
            <div className="bg-white border-2 border-[#1A1A1A] p-6 md:p-8 brutal-shadow transition-all brutal-shadow-hover flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-[#1A1A1A] border-2 border-[#1A1A1A] px-3 py-1 font-headline font-black text-xl text-white tabular-nums">
                    04
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">trending_up</span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Measurable Outcomes
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed">
                  Success isn&apos;t measured by features shipped—it&apos;s measured by hours
                  reclaimed, reconciliation errors eliminated, and faster executive turnaround. Every
                  system is tied to concrete operational KPIs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 // HOW I WORK WITH CEOS & FOUNDERS */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]" id="workflow">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="mb-12">
            <div className="font-headline font-bold text-xs md:text-sm uppercase tracking-widest text-[#0047FF] mb-2">
              SECTION 02 // HOW I WORK WITH CEOS &amp; FOUNDERS
            </div>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tight text-[#1A1A1A]">
              FROM DISCOVERY TO PRODUCTION
            </h2>
          </div>

           {/* 4-Step Geometric Workflow */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-2 border-[#1A1A1A] bg-white brutal-shadow">
             {/* Step 01 */}
             <div className="p-5 md:p-7 border-b-2 lg:border-b-0 md:border-r-2 border-[#1A1A1A] flex flex-col justify-between min-h-[320px]">
               <div>
                 <div className="flex items-center justify-between mb-5">
                   <span className="font-headline font-black text-3xl text-[#1A1A1A] tabular-nums">
                     01
                   </span>
                   <div className="w-7 h-7 bg-[#F5C400] border-2 border-[#1A1A1A] flex items-center justify-center">
                     <span className="material-symbols-outlined text-xs text-[#1A1A1A]">
                       search
                     </span>
                   </div>
                 </div>
                 <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-[#1A1A1A] mb-2">
                   Audit Bottlenecks
                 </h3>
                 <p className="font-body text-xs text-[#4A4A4A] leading-relaxed">
                   Deep-dive into your current workflows, spreadsheets, and team handoffs to map where
                   time, data, and capital are leaking.
                 </p>
               </div>
               <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase tracking-wider text-[#4A4A4A]">
                 PHASE: DIAGNOSTIC
               </div>
             </div>

             {/* Step 02 */}
             <div className="p-5 md:p-7 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A] flex flex-col justify-between min-h-[320px]">
               <div>
                 <div className="flex items-center justify-between mb-5">
                   <span className="font-headline font-black text-3xl text-[#1A1A1A] tabular-nums">
                     02
                   </span>
                   <div className="w-7 h-7 bg-[#0047FF] border-2 border-[#1A1A1A] flex items-center justify-center">
                     <span className="material-symbols-outlined text-xs text-white">
                       schema
                     </span>
                   </div>
                 </div>
                 <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-[#1A1A1A] mb-2">
                   Architect Lean Systems
                 </h3>
                 <p className="font-body text-xs text-[#4A4A4A] leading-relaxed">
                   Design a clean, modular blueprint connecting your existing tools, databases, and
                   reporting layers without unnecessary bloat.
                 </p>
               </div>
               <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase tracking-wider text-[#4A4A4A]">
                 PHASE: BLUEPRINT
               </div>
             </div>

             {/* Step 03 */}
             <div className="p-5 md:p-7 border-b-2 md:border-b-0 md:border-r-2 border-[#1A1A1A] flex flex-col justify-between min-h-[320px]">
               <div>
                 <div className="flex items-center justify-between mb-5">
                   <span className="font-headline font-black text-3xl text-[#1A1A1A] tabular-nums">
                     03
                   </span>
                   <div className="w-7 h-7 bg-[#E52421] border-2 border-[#1A1A1A] flex items-center justify-center">
                     <span className="material-symbols-outlined text-xs text-white">
                       rocket_launch
                     </span>
                   </div>
                 </div>
                 <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-[#1A1A1A] mb-2">
                   Ship 0-to-1 MVPs
                 </h3>
                 <p className="font-body text-xs text-[#4A4A4A] leading-relaxed">
                   Rapidly build, test, and deploy production-ready automation and internal
                   dashboards in focused weekly sprints.
                 </p>
               </div>
               <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase tracking-wider text-[#4A4A4A]">
                 PHASE: EXECUTION
               </div>
             </div>

             {/* Step 04 */}
             <div className="p-5 md:p-7 flex flex-col justify-between min-h-[320px]">
               <div>
                 <div className="flex items-center justify-between mb-5">
                   <span className="font-headline font-black text-3xl text-[#1A1A1A] tabular-nums">
                     04
                   </span>
                   <div className="w-7 h-7 bg-[#1A1A1A] border-2 border-[#1A1A1A] flex items-center justify-center">
                     <span className="material-symbols-outlined text-xs text-white">
                       menu_book
                     </span>
                   </div>
                 </div>
                 <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-[#1A1A1A] mb-2">
                   Handover &amp; SOPs
                 </h3>
                 <p className="font-body text-xs text-[#4A4A4A] leading-relaxed">
                   Deliver complete documentation, team training, and standard operating procedures
                   so your organization runs independently.
                 </p>
               </div>
               <div className="mt-4 pt-3 border-t-2 border-[#1A1A1A] font-headline font-bold text-xs uppercase tracking-wider text-[#4A4A4A]">
                 PHASE: ENABLEMENT
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#F5C400] border-b-2 border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#1A1A1A] leading-tight">
                READY TO ELIMINATE OPERATIONAL BOTTLENECKS?
              </h2>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => document.getElementById('book-call-modal')?.click()}
                className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-8 py-4 font-headline font-bold uppercase text-base tracking-wide brutal-shadow brutal-shadow-hover hover:bg-white hover:text-[#1A1A1A] transition-colors cursor-pointer"
              >
                <span>BOOK A SYSTEMS REVIEW</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}