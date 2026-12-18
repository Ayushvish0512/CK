import { useState } from 'react';
import {
  LOCAL_LLM_QUERIES,
  OCR_SAMPLES,
  SENTIMENT_CLUSTERS,
  VOICE_SAMPLES,
  WEATHER_FORECASTS,
} from '../data/portfolioData';
import { TickerBar } from './TickerBar';

export function MvpsPage() {
  const [ocrIdx, setOcrIdx] = useState(0);
  const [llmIdx, setLlmIdx] = useState(0);
  const [voiceIdx, setVoiceIdx] = useState(0);
  const [weatherIdx, setWeatherIdx] = useState(0);
  const [sentimentIdx, setSentimentIdx] = useState(0);

  const ocrSample = OCR_SAMPLES[ocrIdx];
  const llmSample = LOCAL_LLM_QUERIES[llmIdx];
  const voiceSample = VOICE_SAMPLES[voiceIdx];
  const weatherSample = WEATHER_FORECASTS[weatherIdx];
  const sentimentSample = SENTIMENT_CLUSTERS[sentimentIdx];

  return (
    <main>
      <TickerBar />
      {/* Hero Section */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-9">
              <div className="inline-block bg-[#1A1A1A] text-white px-3 py-1.5 font-headline font-bold text-xs md:text-sm uppercase tracking-wider mb-6">
                WHAT DO I DO // SERVICES &amp; MVP CAPABILITY SHOWCASE
              </div>
              <h1 className="font-headline font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter leading-[0.95] text-[#1A1A1A] mb-6 [text-wrap:balance]">
                SYSTEMS &amp; MVPS BUILT TO SOLVE REAL OPERATIONAL FRICTION.
              </h1>
              <p className="font-body text-lg md:text-xl text-[#4A4A4A] max-w-3xl leading-relaxed mb-10">
                Every prototype below is a working proof-of-concept engineered to eliminate manual
                bottlenecks, unify fragmented data, and deploy private AI—demonstrating the exact
                architecture I build for client operations.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="bg-[#F5C400] text-[#1A1A1A] border-2 border-[#1A1A1A] px-6 py-4 font-headline font-bold text-sm md:text-base uppercase tracking-tight brutal-shadow brutal-shadow-hover transition-all inline-flex items-center gap-2"
                  href="#mvps"
                >
                  <span>EXPLORE MVP DEMONSTRATIONS</span>
                  <span className="material-symbols-outlined text-lg">arrow_downward</span>
                </a>
                <a
                  className="bg-white text-[#1A1A1A] border-2 border-[#1A1A1A] px-6 py-4 font-headline font-bold text-sm md:text-base uppercase tracking-tight brutal-shadow brutal-shadow-hover hover:bg-[#F5C400] transition-all inline-flex items-center gap-2"
                  href="#pillars"
                >
                  <span>VIEW 4 CORE PILLARS</span>
                  <span className="material-symbols-outlined text-lg">grid_view</span>
                </a>
                <a
                  href="/impact"
                  className="bg-white text-[#1A1A1A] border-2 border-[#1A1A1A] px-6 py-4 font-headline font-bold text-sm md:text-base uppercase tracking-tight brutal-shadow brutal-shadow-hover hover:bg-[#0047FF] hover:text-white transition-all inline-flex items-center gap-2"
                >
                  <span>SEE IMPACT SCENARIOS</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Bauhaus Geometric Accent Block */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-4">
              <div className="border-2 border-[#1A1A1A] bg-[#E52421] p-6 text-white brutal-shadow">
                <div className="font-headline font-black text-4xl mb-1 tabular-nums">05</div>
                <div className="font-headline font-bold text-xs uppercase tracking-wider">
                  LIVE TECHNICAL MVPS
                </div>
              </div>
              <div className="border-2 border-[#1A1A1A] bg-[#0047FF] p-6 text-white brutal-shadow">
                <div className="font-headline font-black text-4xl mb-1 tabular-nums">04</div>
                <div className="font-headline font-bold text-xs uppercase tracking-wider">
                  CORE SERVICE PILLARS
                </div>
              </div>
              <div className="border-2 border-[#1A1A1A] bg-[#F5C400] p-6 text-[#1A1A1A] brutal-shadow">
                <div className="font-headline font-black text-2xl uppercase leading-none mb-1">
                  ZERO BLOAT
                </div>
                <div className="font-body text-xs font-medium">
                  Form follows function. Built for speed &amp; reliability.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01 // CORE BUSINESS CAPABILITIES */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#E8E6DF]" id="pillars">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="mb-12">
            <div className="font-headline font-bold text-xs uppercase tracking-widest text-[#E52421] mb-2">
              SECTION 01 // CORE BUSINESS CAPABILITIES
            </div>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tighter text-[#1A1A1A]">
              FOUR PILLARS OF OPERATIONAL INFRASTRUCTURE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Pillar 01 */}
            <article className="bg-white border-2 border-[#1A1A1A] p-8 brutal-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
                  <span className="font-headline font-black text-2xl bg-[#F5C400] text-[#1A1A1A] px-3 py-1 border-2 border-[#1A1A1A]">
                    PILLAR 01
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">
                    precision_manufacturing
                  </span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Business Process Automation
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed mb-6">
                  Eliminating repetitive manual data entry, invoice reconciliation, and multi-step
                  approval workflows. I build resilient pipelines that connect your existing tools
                  and run autonomously.
                </p>
              </div>
              <div className="border-t-2 border-[#1A1A1A] pt-4 flex flex-wrap gap-2">
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  OCR Pipelines
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  API Orchestration
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  Queue Workers
                </span>
              </div>
            </article>

            {/* Pillar 02 */}
            <article className="bg-white border-2 border-[#1A1A1A] p-8 brutal-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
                  <span className="font-headline font-black text-2xl bg-[#0047FF] text-white px-3 py-1 border-2 border-[#1A1A1A]">
                    PILLAR 02
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">analytics</span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Business Intelligence &amp; Analytics
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed mb-6">
                  Transforming raw operational logs, time-series data, and customer feedback into
                  decision-ready dashboards and automated forecasting models.
                </p>
              </div>
              <div className="border-t-2 border-[#1A1A1A] pt-4 flex flex-wrap gap-2">
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  Time-Series Forecasting
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  NLP Sentiment
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  Live Telemetry
                </span>
              </div>
            </article>

            {/* Pillar 03 */}
            <article className="bg-white border-2 border-[#1A1A1A] p-8 brutal-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
                  <span className="font-headline font-black text-2xl bg-[#E52421] text-white px-3 py-1 border-2 border-[#1A1A1A]">
                    PILLAR 03
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">memory</span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Private AI &amp; Custom Internal Tools
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed mb-6">
                  Deploying local, air-gapped LLMs and purpose-built internal interfaces so teams can
                  query proprietary knowledge bases without leaking sensitive data to third-party
                  APIs.
                </p>
              </div>
              <div className="border-t-2 border-[#1A1A1A] pt-4 flex flex-wrap gap-2">
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  Local LLMs
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  RAG Architecture
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  Custom Admin UIs
                </span>
              </div>
            </article>

            {/* Pillar 04 */}
            <article className="bg-white border-2 border-[#1A1A1A] p-8 brutal-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
                  <span className="font-headline font-black text-2xl bg-[#1A1A1A] text-white px-3 py-1 border-2 border-[#1A1A1A]">
                    PILLAR 04
                  </span>
                  <span className="material-symbols-outlined text-3xl text-[#1A1A1A]">hub</span>
                </div>
                <h3 className="font-headline font-bold text-2xl uppercase tracking-tight text-[#1A1A1A] mb-3">
                  Digital Infrastructure &amp; Measurement
                </h3>
                <p className="font-body text-[#4A4A4A] leading-relaxed mb-6">
                  Architecting fast, reliable web backends, automated testing harnesses, and clean
                  instrumentation so every operational system is measurable from day one.
                </p>
              </div>
              <div className="border-t-2 border-[#1A1A1A] pt-4 flex flex-wrap gap-2">
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  REST / Webhooks
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  Dockerized Deploys
                </span>
                <span className="text-xs font-headline font-bold uppercase bg-white px-2.5 py-1 border border-[#1A1A1A]">
                  Audit Logging
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 02 // MVP & CAPABILITY SHOWCASE */}
      <section className="border-b-2 border-[#1A1A1A] bg-[#F4F3EF]" id="mvps">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="mb-14">
            <div className="font-headline font-bold text-xs uppercase tracking-widest text-[#0047FF] mb-2">
              SECTION 02 // MVP &amp; CAPABILITY SHOWCASE
            </div>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tighter text-[#1A1A1A]">
              WORKING PROTOTYPES &amp; TECHNICAL DEMONSTRATIONS
            </h2>
          </div>

          <div className="space-y-12">
            {/* MVP 01: Payment OCR / Mirage Vision */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow">
              <div className="bg-[#1A1A1A] text-white px-6 py-4 border-b-2 border-[#1A1A1A] flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="bg-[#F5C400] text-[#1A1A1A] font-headline font-black text-sm px-2.5 py-1 border border-[#1A1A1A]">
                    MVP 01
                  </span>
                  <h3 className="font-headline font-bold text-xl md:text-2xl uppercase tracking-tight">
                    Payment OCR / Mirage Vision
                  </h3>
                </div>
                <span className="font-headline text-xs uppercase tracking-wider bg-white text-[#1A1A1A] px-3 py-1 font-bold">
                  PILLAR 01 // AUTOMATION
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A]">
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      01 PROBLEM
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      High-volume payment receipts and UPI screenshots arrive in unstructured formats
                      across WhatsApp and email.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      02 EXISTING PAIN
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Finance teams spend hours manually reading screenshots, copying UTR numbers,
                      and reconciling spreadsheets.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      03 MY SOLUTION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Automated vision-OCR pipeline that extracts amount, timestamp, sender, and
                      transaction ID into structured JSON.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      05 POTENTIAL IMPACT (ESTIMATE)
                    </div>
                    <p className="font-body text-sm font-semibold text-[#1A1A1A]">
                      ~85% reduction in manual reconciliation time; near-zero transcription errors.
                    </p>
                  </div>
                  <div className="sm:col-span-2 bg-white border-2 border-[#1A1A1A] p-4">
                    <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] mb-1">
                      06 CLIENT IMPLEMENTATION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Deployed as a webhook-driven microservice connected to your ERP, Tally, or
                      Google Sheets ledger.
                    </p>
                  </div>
                </div>

                {/* 04 Interactive Visual Demo */}
                <div className="lg:col-span-5 bg-[#E8E6DF] p-6 md:p-8 flex flex-col justify-between gap-4">
                  <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] flex items-center justify-between">
                    <span>04 VISUAL DEMO // OCR EXTRACTION QUEUE</span>
                    <span className="inline-block w-2.5 h-2.5 bg-[#E52421] border border-[#1A1A1A]" />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {OCR_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setOcrIdx(idx)}
                        className={`px-2.5 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-[11px] uppercase cursor-pointer transition-colors ${
                          ocrIdx === idx
                            ? 'bg-[#F5C400] text-[#1A1A1A]'
                            : 'bg-white text-[#1A1A1A] hover:bg-[#E8E6DF]'
                        }`}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#1A1A1A] text-white p-4 border-2 border-[#1A1A1A] font-mono text-xs space-y-2">
                    <div className="text-[#F5C400] font-bold">
                      POST /api/v1/vision/extract-receipt
                    </div>
                    <div className="border-t border-white/20 pt-2 tabular-nums">
                      <span className="text-[#4A4A4A]">status:</span> &quot;200 OK&quot; |{' '}
                      <span className="text-[#4A4A4A]">latency:</span>{' '}
                      {ocrSample.latencyMs}ms
                    </div>
                    <pre className="text-xs overflow-x-auto leading-relaxed tabular-nums">
{`{
  "utr_id": "${ocrSample.utrId}",
  "sender": "${ocrSample.sender}",
  "amount_inr": ${ocrSample.amountInr},
  "confidence": ${ocrSample.confidence},
  "ledger_sync": "${ocrSample.ledgerSync}"
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </article>

            {/* MVP 02: TinyLLM Private Local AI */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow">
              <div className="bg-[#1A1A1A] text-white px-6 py-4 border-b-2 border-[#1A1A1A] flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="bg-[#E52421] text-white font-headline font-black text-sm px-2.5 py-1 border border-[#1A1A1A]">
                    MVP 02
                  </span>
                  <h3 className="font-headline font-bold text-xl md:text-2xl uppercase tracking-tight">
                    TinyLLM Private Local AI
                  </h3>
                </div>
                <span className="font-headline text-xs uppercase tracking-wider bg-white text-[#1A1A1A] px-3 py-1 font-bold">
                  PILLAR 03 // PRIVATE AI
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A]">
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      01 PROBLEM
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Teams need AI-assisted document search and drafting, but cannot send
                      proprietary data to external cloud APIs.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      02 EXISTING PAIN
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Strict compliance blocks ChatGPT usage, leaving staff stuck with slow keyword
                      search across internal PDFs.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      03 MY SOLUTION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Quantized local LLM paired with a lightweight vector store running 100%
                      on-premise or on private VPC.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      05 POTENTIAL IMPACT (ESTIMATE)
                    </div>
                    <p className="font-body text-sm font-semibold text-[#1A1A1A]">
                      100% data sovereignty; zero per-token API costs; sub-second local retrieval.
                    </p>
                  </div>
                  <div className="sm:col-span-2 bg-white border-2 border-[#1A1A1A] p-4">
                    <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] mb-1">
                      06 CLIENT IMPLEMENTATION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Packaged as a Dockerized internal web app connected to your SOPs, contracts,
                      and technical manuals.
                    </p>
                  </div>
                </div>

                {/* 04 Interactive Visual Demo */}
                <div className="lg:col-span-5 bg-[#E8E6DF] p-6 md:p-8 flex flex-col justify-between gap-4">
                  <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] flex items-center justify-between">
                    <span>04 VISUAL DEMO // LOCAL INFERENCE NODE</span>
                    <span className="inline-block w-2.5 h-2.5 bg-[#F5C400] border border-[#1A1A1A]" />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {LOCAL_LLM_QUERIES.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLlmIdx(idx)}
                        className={`px-2.5 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-[11px] uppercase cursor-pointer transition-colors ${
                          llmIdx === idx
                            ? 'bg-[#0047FF] text-white'
                            : 'bg-white text-[#1A1A1A] hover:bg-[#E8E6DF]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-white border-2 border-[#1A1A1A] p-4 space-y-3">
                    <div className="flex justify-between items-center border-b-2 border-[#1A1A1A] pb-2 font-headline text-xs font-bold uppercase">
                      <span>MODEL: QWEN1.5-0.5B-Q4</span>
                      <span className="bg-[#F5C400] px-2 py-0.5 border border-[#1A1A1A]">
                        AIR-GAPPED
                      </span>
                    </div>
                    <div className="font-body text-xs bg-white p-2.5 border border-[#1A1A1A]">
                      <span className="font-bold">Query:</span> &quot;{llmSample.query}&quot;
                    </div>
                    <div className="font-body text-xs text-[#4A4A4A] leading-relaxed">
                      <span className="font-bold text-[#1A1A1A]">Local Output:</span>{' '}
                      {llmSample.output} <span className="font-mono">[Source: {llmSample.source}]</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* MVP 03: SpeakBetter AI Voice Coach */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow">
              <div className="bg-[#1A1A1A] text-white px-6 py-4 border-b-2 border-[#1A1A1A] flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="bg-[#0047FF] text-white font-headline font-black text-sm px-2.5 py-1 border border-[#1A1A1A]">
                    MVP 03
                  </span>
                  <h3 className="font-headline font-bold text-xl md:text-2xl uppercase tracking-tight">
                    SpeakBetter AI Voice Coach
                  </h3>
                </div>
                <span className="font-headline text-xs uppercase tracking-wider bg-white text-[#1A1A1A] px-3 py-1 font-bold">
                  PILLAR 03 // CUSTOM TOOLS
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A]">
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      01 PROBLEM
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Sales and support reps need consistent pitch practice, but manager-led
                      roleplay doesn&apos;t scale.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      02 EXISTING PAIN
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      New hires take weeks to ramp up; feedback on pacing, filler words, and clarity
                      is subjective and infrequent.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      03 MY SOLUTION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Real-time speech-to-text + prosody analyzer that scores pacing, filler
                      frequency, and objection handling.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      05 POTENTIAL IMPACT (ESTIMATE)
                    </div>
                    <p className="font-body text-sm font-semibold text-[#1A1A1A]">
                      ~40% faster onboarding ramp for client-facing teams with objective scoring.
                    </p>
                  </div>
                  <div className="sm:col-span-2 bg-white border-2 border-[#1A1A1A] p-4">
                    <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] mb-1">
                      06 CLIENT IMPLEMENTATION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Customized with your company&apos;s objection-handling playbook and integrated
                      into internal LMS portals.
                    </p>
                  </div>
                </div>

                {/* 04 Interactive Visual Demo */}
                <div className="lg:col-span-5 bg-[#E8E6DF] p-6 md:p-8 flex flex-col justify-between gap-4">
                  <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] flex items-center justify-between">
                    <span>04 VISUAL DEMO // VOICE TELEMETRY</span>
                    <span className="inline-block w-2.5 h-2.5 bg-[#0047FF] border border-[#1A1A1A]" />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {VOICE_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setVoiceIdx(idx)}
                        className={`px-2.5 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-[11px] uppercase cursor-pointer transition-colors ${
                          voiceIdx === idx
                            ? 'bg-[#F5C400] text-[#1A1A1A]'
                            : 'bg-white text-[#1A1A1A] hover:bg-[#E8E6DF]'
                        }`}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-white border-2 border-[#1A1A1A] p-4 space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="border-2 border-[#1A1A1A] p-2 bg-[#F5C400]">
                        <div className="font-headline font-black text-lg tabular-nums">
                          {voiceSample.wpm}
                        </div>
                        <div className="font-headline text-[10px] font-bold uppercase">WPM PACE</div>
                      </div>
                      <div className="border-2 border-[#1A1A1A] p-2 bg-white">
                        <div className="font-headline font-black text-lg tabular-nums">
                          {voiceSample.fillers}
                        </div>
                        <div className="font-headline text-[10px] font-bold uppercase">FILLERS</div>
                      </div>
                      <div className="border-2 border-[#1A1A1A] p-2 bg-[#0047FF] text-white">
                        <div className="font-headline font-black text-lg tabular-nums">
                          {voiceSample.clarity}
                        </div>
                        <div className="font-headline text-[10px] font-bold uppercase">CLARITY</div>
                      </div>
                    </div>
                    <div className="font-mono text-xs border-t-2 border-[#1A1A1A] pt-2 text-[#4A4A4A]">
                      &gt; Feedback: {voiceSample.feedback}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* MVP 04: Gurgaon Weather AI Time-Series */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow">
              <div className="bg-[#1A1A1A] text-white px-6 py-4 border-b-2 border-[#1A1A1A] flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="bg-[#F5C400] text-[#1A1A1A] font-headline font-black text-sm px-2.5 py-1 border border-[#1A1A1A]">
                    MVP 04
                  </span>
                  <h3 className="font-headline font-bold text-xl md:text-2xl uppercase tracking-tight">
                    Gurgaon Weather AI Time-Series
                  </h3>
                </div>
                <span className="font-headline text-xs uppercase tracking-wider bg-white text-[#1A1A1A] px-3 py-1 font-bold">
                  PILLAR 02 // BI &amp; ANALYTICS
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A]">
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      01 PROBLEM
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Logistics and facility operations are vulnerable to sudden hyper-local weather
                      and AQI shifts.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      02 EXISTING PAIN
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Generic weather apps lack localized historical trend modeling and automated
                      threshold alerts.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      03 MY SOLUTION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Time-series forecasting pipeline trained on regional sensor data to predict
                      temperature and AQI spikes.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      05 POTENTIAL IMPACT (ESTIMATE)
                    </div>
                    <p className="font-body text-sm font-semibold text-[#1A1A1A]">
                      Proactive dispatch scheduling &amp; HVAC energy optimization ahead of peak
                      shifts.
                    </p>
                  </div>
                  <div className="sm:col-span-2 bg-white border-2 border-[#1A1A1A] p-4">
                    <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] mb-1">
                      06 CLIENT IMPLEMENTATION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Adaptable to any time-series operational metric: inventory demand, server
                      load, or fleet routing.
                    </p>
                  </div>
                </div>

                {/* 04 Interactive Visual Demo */}
                <div className="lg:col-span-5 bg-[#E8E6DF] p-6 md:p-8 flex flex-col justify-between gap-4">
                  <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] flex items-center justify-between">
                    <span>04 VISUAL DEMO // FORECASTING ENDPOINT</span>
                    <span className="inline-block w-2.5 h-2.5 bg-[#E52421] border border-[#1A1A1A]" />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {WEATHER_FORECASTS.map((win, idx) => (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => setWeatherIdx(idx)}
                        className={`px-2.5 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-[11px] uppercase cursor-pointer transition-colors ${
                          weatherIdx === idx
                            ? 'bg-[#E52421] text-white'
                            : 'bg-white text-[#1A1A1A] hover:bg-[#E8E6DF]'
                        }`}
                      >
                        {win.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-white border-2 border-[#1A1A1A] p-4 space-y-3">
                    <div className="flex justify-between font-headline text-xs font-bold uppercase border-b-2 border-[#1A1A1A] pb-2">
                      <span>SECTOR: GURGAON NCR</span>
                      <span className="text-[#0047FF]">ARIMA + XGBOOST</span>
                    </div>
                    <div className="flex items-end gap-2 h-24 pt-2">
                      {weatherSample.bars.map((bar) => (
                        <div key={bar.label} className="w-1/5 flex flex-col items-center gap-1">
                          <div className="font-mono text-[10px] text-[#4A4A4A] tabular-nums">
                            {bar.temp}°
                          </div>
                          <div
                            className={`w-full ${bar.colorClass} ${bar.heightClass} border border-[#1A1A1A}`}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="font-mono text-[11px] text-[#4A4A4A] tabular-nums">
                      {weatherSample.summary}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* MVP 05: YouTube NLP Analysis */}
            <article className="bg-white border-2 border-[#1A1A1A] brutal-shadow">
              <div className="bg-[#1A1A1A] text-white px-6 py-4 border-b-2 border-[#1A1A1A] flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="bg-[#E52421] text-white font-headline font-black text-sm px-2.5 py-1 border border-[#1A1A1A]">
                    MVP 05
                  </span>
                  <h3 className="font-headline font-bold text-xl md:text-2xl uppercase tracking-tight">
                    YouTube NLP Analysis
                  </h3>
                </div>
                <span className="font-headline text-xs uppercase tracking-wider bg-white text-[#1A1A1A] px-3 py-1 font-bold">
                  PILLAR 02 // NLP &amp; BI
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A]">
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      01 PROBLEM
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Brands and creators receive thousands of comments, hiding critical product
                      feedback and recurring questions.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#E52421] mb-1">
                      02 EXISTING PAIN
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Manually reading comment threads is impossible at scale; standard analytics
                      only show vanity view counts.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      03 MY SOLUTION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Automated NLP ingestion pipeline that clusters topics, scores sentiment, and
                      extracts top audience pain points.
                    </p>
                  </div>
                  <div>
                    <div className="font-headline font-bold text-xs uppercase text-[#0047FF] mb-1">
                      05 POTENTIAL IMPACT (ESTIMATE)
                    </div>
                    <p className="font-body text-sm font-semibold text-[#1A1A1A]">
                      Turns 5,000+ raw comments into a 1-page executive brief in under 60 seconds.
                    </p>
                  </div>
                  <div className="sm:col-span-2 bg-white border-2 border-[#1A1A1A] p-4">
                    <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] mb-1">
                      06 CLIENT IMPLEMENTATION
                    </div>
                    <p className="font-body text-sm text-[#4A4A4A]">
                      Extensible to customer support tickets, app store reviews, and NPS survey
                      verbatims.
                    </p>
                  </div>
                </div>

                {/* 04 Interactive Visual Demo */}
                <div className="lg:col-span-5 bg-[#E8E6DF] p-6 md:p-8 flex flex-col justify-between gap-4">
                  <div className="font-headline font-bold text-xs uppercase text-[#1A1A1A] flex items-center justify-between">
                    <span>04 VISUAL DEMO // SENTIMENT CLUSTER</span>
                    <span className="inline-block w-2.5 h-2.5 bg-[#F5C400] border border-[#1A1A1A]" />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {SENTIMENT_CLUSTERS.map((cluster, idx) => (
                      <button
                        key={cluster.id}
                        type="button"
                        onClick={() => setSentimentIdx(idx)}
                        className={`px-2.5 py-1 border-2 border-[#1A1A1A] font-headline font-bold text-[11px] uppercase cursor-pointer transition-colors ${
                          sentimentIdx === idx
                            ? 'bg-[#F5C400] text-[#1A1A1A]'
                            : 'bg-white text-[#1A1A1A] hover:bg-[#E8E6DF]'
                        }`}
                      >
                        {cluster.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-white border-2 border-[#1A1A1A] p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-headline font-bold uppercase tabular-nums">
                      <span>POSITIVE ({sentimentSample.positivePct}%)</span>
                      <span className="bg-[#F5C400] px-2 py-0.5 border border-[#1A1A1A]">
                        {sentimentSample.signal}
                      </span>
                    </div>
                    <div className="w-full h-3 bg-white border border-[#1A1A1A] flex">
                      <div
                        className="bg-[#0047FF] h-full transition-all"
                        style={{ width: `${sentimentSample.positivePct}%` }}
                      />
                      <div
                        className="bg-[#F5C400] h-full transition-all"
                        style={{ width: `${sentimentSample.neutralPct}%` }}
                      />
                      <div
                        className="bg-[#E52421] h-full transition-all"
                        style={{ width: `${sentimentSample.negativePct}%` }}
                      />
                    </div>
                    <div className="flex justify-between font-mono text-[10px] text-[#4A4A4A] tabular-nums">
                      <span>POS {sentimentSample.positivePct}%</span>
                      <span>NEU {sentimentSample.neutralPct}%</span>
                      <span>NEG {sentimentSample.negativePct}%</span>
                    </div>
                    <div className="font-body text-xs text-[#4A4A4A] pt-1">
                      <strong className="text-[#1A1A1A]">Top Cluster:</strong>{' '}
                      {sentimentSample.topCluster}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#F5C400] border-b-2 border-[#1A1A1A]" id="book-review">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-headline font-bold text-xs uppercase tracking-widest text-[#1A1A1A] mb-2">
              NEXT STEP // SYSTEMS ARCHITECTURE
            </div>
            <h2 className="font-headline font-black text-3xl md:text-5xl uppercase tracking-tighter text-[#1A1A1A] leading-none">
              READY TO MAP YOUR OPERATIONAL BOTTLENECKS?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById('book-call-modal')?.click()}
            className="bg-[#1A1A1A] text-white border-2 border-[#1A1A1A] px-8 py-4 font-headline font-bold text-base uppercase tracking-tight brutal-shadow brutal-shadow-hover hover:bg-white hover:text-[#1A1A1A] transition-all shrink-0 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>BOOK A SYSTEMS REVIEW</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </section>
    </main>
  );
}