export type PageId = 'home' | 'about' | 'philosophy' | 'mvps' | 'impact';

export interface PageMeta {
  id: PageId;
  label: string;
  title: string;
}

export const PAGE_META: Record<PageId, PageMeta> = {
  home: {
    id: 'home',
    label: 'Home',
    title: 'Ayush Vishwakarma | Business & Data Analyst — Process Revamps & 0-to-1 MVP Scaling',
  },
  about: {
    id: 'about',
    label: 'About',
    title: 'About & Business Excellence | Ayush Vishwakarma — Business & Data Analyst',
  },
  philosophy: {
    id: 'philosophy',
    label: 'Philosophy',
    title: 'Who Am I — Mindset & Operating Philosophy | Ayush Vishwakarma',
  },
  mvps: {
    id: 'mvps',
    label: 'MVPs',
    title: 'What Do I Do — Services & MVP Showcase | Ayush Vishwakarma',
  },
  impact: {
    id: 'impact',
    label: 'Impact',
    title: "What's the Impact — Usability & Implementation | Ayush Vishwakarma",
  },
};

export interface OcrSample {
  id: string;
  label: string;
  latencyMs: number;
  utrId: string;
  amountInr: string;
  sender: string;
  confidence: string;
  ledgerSync: string;
}

export const OCR_SAMPLES: OcrSample[] = [
  {
    id: 'upi-vendor',
    label: 'UPI Vendor Payout',
    latencyMs: 412,
    utrId: '419283746501',
    amountInr: '14500.00',
    sender: 'ARJUN LOGISTICS',
    confidence: '0.994',
    ledgerSync: 'QUEUED',
  },
  {
    id: 'neft-settlement',
    label: 'NEFT Settlement',
    latencyMs: 368,
    utrId: 'HDFCN2504918273',
    amountInr: '82450.00',
    sender: 'MERIDIAN SUPPLY CO',
    confidence: '0.997',
    ledgerSync: 'MATCHED',
  },
  {
    id: 'razorpay-ref',
    label: 'Razorpay Batch',
    latencyMs: 445,
    utrId: 'RZP_9981203481',
    amountInr: '27900.50',
    sender: 'RAZORPAY SETTLEMENT',
    confidence: '0.991',
    ledgerSync: 'SYNCED_TALLY',
  },
];

export interface LocalLlmQuery {
  id: string;
  label: string;
  query: string;
  output: string;
  source: string;
}

export const LOCAL_LLM_QUERIES: LocalLlmQuery[] = [
  {
    id: 'sla',
    label: 'SLA Penalty',
    query: 'Summarize vendor SLA penalty clauses.',
    output: 'Section 4.2 specifies a 2% credit per 4-hour downtime window beyond the 99.5% monthly uptime guarantee.',
    source: 'Vendor_MSA_2025.pdf',
  },
  {
    id: 'payout',
    label: 'Reconciliation SOP',
    query: 'What is the variance threshold for field expense sign-off?',
    output: 'Variances exceeding ₹1,500 or 3% of budget require D-1 CFO/COO review before batch disbursement.',
    source: 'Finance_SOP_v3.pdf',
  },
  {
    id: 'retention',
    label: 'Data Policy',
    query: 'Can customer PII leave internal VPC storage?',
    output: 'Clause 7.1 prohibits third-party external LLM calls with raw customer PII; local quantized nodes only.',
    source: 'Infosec_Compliance_2025.pdf',
  },
];

export interface VoiceTelemetrySample {
  id: string;
  label: string;
  wpm: number;
  fillers: string;
  clarity: string;
  feedback: string;
}

export const VOICE_SAMPLES: VoiceTelemetrySample[] = [
  {
    id: 'enterprise-hook',
    label: 'Enterprise Pitch',
    wpm: 138,
    fillers: '02',
    clarity: '92%',
    feedback: 'Strong opening hook. Slow down 10% on pricing breakdown.',
  },
  {
    id: 'objection-handle',
    label: 'Pricing Objection',
    wpm: 154,
    fillers: '04',
    clarity: '87%',
    feedback: 'Clear ROI anchor. Pause 1s after stating payback window.',
  },
  {
    id: 'exec-summary',
    label: 'Executive Recap',
    wpm: 129,
    fillers: '01',
    clarity: '96%',
    feedback: 'Optimal cadence and crisp transition to next-step CTA.',
  },
];

export interface WeatherForecastWindow {
  id: string;
  label: string;
  bars: { label: string; temp: number; heightClass: string; colorClass: string }[];
  summary: string;
}

export const WEATHER_FORECASTS: WeatherForecastWindow[] = [
  {
    id: '24h',
    label: '+24h Window',
    bars: [
      { label: '06h', temp: 31.2, heightClass: 'h-10', colorClass: 'bg-primary' },
      { label: '10h', temp: 34.0, heightClass: 'h-12', colorClass: 'bg-primary' },
      { label: '14h', temp: 36.8, heightClass: 'h-14', colorClass: 'bg-tertiary' },
      { label: '18h', temp: 38.1, heightClass: 'h-16', colorClass: 'bg-primary-container' },
      { label: '22h', temp: 39.4, heightClass: 'h-20', colorClass: 'bg-secondary' },
    ],
    summary: '+24h Forecast: 39.4°C | Alert Triggered: >38°C Threshold',
  },
  {
    id: '72h',
    label: '+72h Trend',
    bars: [
      { label: 'D1', temp: 38.2, heightClass: 'h-16', colorClass: 'bg-primary-container' },
      { label: 'D2', temp: 40.1, heightClass: 'h-20', colorClass: 'bg-secondary' },
      { label: 'D3', temp: 35.4, heightClass: 'h-14', colorClass: 'bg-tertiary' },
      { label: 'D4', temp: 33.8, heightClass: 'h-12', colorClass: 'bg-primary' },
      { label: 'D5', temp: 34.5, heightClass: 'h-12', colorClass: 'bg-primary' },
    ],
    summary: '+72h Peak: 40.1°C on Day 2 | Dispatch pre-cooling advised',
  },
];

export interface SentimentCluster {
  id: string;
  label: string;
  positivePct: number;
  neutralPct: number;
  negativePct: number;
  signal: string;
  topCluster: string;
}

export const SENTIMENT_CLUSTERS: SentimentCluster[] = [
  {
    id: 'all',
    label: 'All Comments (5,140)',
    positivePct: 64,
    neutralPct: 22,
    negativePct: 14,
    signal: 'HIGH_SIGNAL',
    topCluster: '"Pricing tier clarity" (412 mentions)',
  },
  {
    id: 'onboarding',
    label: 'Onboarding UX',
    positivePct: 72,
    neutralPct: 18,
    negativePct: 10,
    signal: 'ACTIONABLE',
    topCluster: '"Mobile OTP speed" (198 mentions)',
  },
  {
    id: 'delivery',
    label: 'Fulfillment & SLA',
    positivePct: 48,
    neutralPct: 25,
    negativePct: 27,
    signal: 'PRIORITY_FIX',
    topCluster: '"Tracking link sync delay" (264 mentions)',
  },
];

export const RESUME_TEXT = `AYUSH VISHWAKARMA
Business & Data Analyst — Process Revamps & 0-to-1 MVP Scaling
Location: Gurugram, India | Email: ayushvishwakarma0512@gmail.com

EXECUTIVE SUMMARY
Business & Data Analyst with 3+ years of domain experience and 4+ years of technical delivery. Partnering directly with CEOs and leadership teams to revamp operational processes, eliminate financial leakage, automate workflows, and build & scale 0-to-1 MVPs.

VERIFIED IMPACT METRICS
- Cost Savings: ₹3L+/month operational savings via 25+ n8n/API workflows
- Manual Effort Cut: 90% reduction in repetitive manual operations
- Loss Reduction: Shipment losses cut from ₹1Cr to ₹5L (95% reduction)
- Revenue & Conversion: 2x revenue growth and +28% conversion lift
- Customer Satisfaction: CSAT lifted from 6.4 to 9.3/10 at Flipkart scale (5L+ rows/day)

EXPERIENCE
1. BigBox International Private Limited — Assistant Manager, Business Analyst (May 2026 – Present)
   - Managed ₹ lakhs in activity expenses and variance analysis across bank statements & vendor payments
   - Built internal web portal for field teams, CEO/COO dashboards, and Python Telegram D-1 expense bot

2. Laiqa Wellness — Business Analyst (Apr 2025 – May 2026)
   - Owned marketing, sales & ops analytics (SQL, Python, GA4, CRM)
   - Built 25+ n8n/API workflows reducing manual effort by 90% and saving ₹3L/month
   - Integrated WordPress, Razorpay, Meta Ads, Shopify, driving 2x revenue growth and +28% conversion

3. Flipkart — Executive Data Analyst (Apr 2024 – Apr 2025)
   - Processed 5+ lakh rows/day, automated reporting saving 4 hrs/day
   - Cut shipment losses from ₹1Cr to ₹5L and lifted CSAT from 6.4 to 9.3/10

4. Webmobi360 & Sharp Programmer Technology (2022 – 2024)
   - Delivered 50+ BA projects in 4 months (-25% turnaround time) and mentored 4+ programming batches

TECHNICAL & BUSINESS STACK
- Data & BI: Python, SQL, Power BI, Tableau, GA4, Metabase, MS Excel
- Automation & Backend: n8n, Zapier, FastAPI, PostgreSQL, REST APIs, Webhooks, Docker
- AI & ML: Generative AI, Agentic AI, NLP (NLTK, spaCy), Scikit-Learn, Pandas, NumPy
- Business Excellence: Financial Reconciliation, Cost Control, SOPs, BRD/FRD, Funnel Optimization

EDUCATION & CREDENTIALS
- Post Graduation in Analytics & Machine Learning — Imarticus Learning, Lucknow
- Bachelor of Commerce — DAV PG College, Kanpur
- Technical & Financial Certifications — O Level, CCC, Tally ERP 9
`;
