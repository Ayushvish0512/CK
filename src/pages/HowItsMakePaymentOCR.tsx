import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Sparkles,
  Code,
  Rocket,
  AlertCircle,
  Zap,
  Globe,
  ArrowRight,
  Copy,
  ExternalLink,
  Terminal,
  Braces,
  Cpu,
  RefreshCw,
  FileCode2,
  CreditCard,
  Barcode,
  Banknote,
} from "lucide-react";

const timeline = [
  {
    phase: "01 — Problem",
    title: "Manual Receipt Entry Is Slow",
    icon: AlertCircle,
    accent: "text-rose-400",
    border: "border-rose-500/30",
    gradient: "from-rose-500/20 to-orange-500/20",
    body:
      "Expense reporting requires typing merchant, amount, date, and payment method from every receipt by hand. It is error-prone and does not scale.",
    detail:
      "Users photograph receipts but still transcribe fields into spreadsheets or accounting tools. The goal was to turn a receipt image into structured payment data automatically.",
  },
  {
    phase: "02 — Model Choice",
    title: "Mirage Vision OCR",
    icon: Sparkles,
    accent: "text-blue-400",
    border: "border-blue-500/30",
    gradient: "from-blue-500/20 to-cyan-500/20",
    body:
      "Selected the Mirage Vision model (cactus.Mirage, weights mirage.cact) for image understanding and field extraction.",
    detail:
      "The backend exposes POST /extract which takes an image plus a form schema and returns extracted fields plus a reasoning trace. The model reads receipts end-to-end without separate detection + OCR stages.",
  },
  {
    phase: "03 — Backend",
    title: "FastAPI + Sequential Extraction",
    icon: Rocket,
    accent: "text-purple-400",
    border: "border-purple-500/30",
    gradient: "from-purple-500/20 to-pink-500/20",
    body:
      "Built a FastAPI service with /extract (single image) and /predict-batch (multi-image). CORS is open so the React frontend can call it cross-origin.",
    detail:
      "POST /extract reads the uploaded image, runs vision.extract(temp_path, form_data), and returns { filename, form, reasoning }. The frontend calls /extract once per image, sequentially, so the model is not overwhelmed and each result is captured in order.",
  },
  {
    phase: "04 — Frontend",
    title: "React + Vite + Tailwind",
    icon: Globe,
    accent: "text-emerald-400",
    border: "border-emerald-500/30",
    gradient: "from-emerald-500/20 to-teal-500/20",
    body:
      "Built the Payment OCR page in React with shadcn/ui components, Framer Motion animations, and a per-image processing queue.",
    detail:
      "Users upload up to 10 images at once. Each image is uploaded to the backend one at a time via FormData. Status moves through queued → processing → done/error with per-item progress bars.",
  },
];

const challenges = [
  {
    title: "Model Not Available",
    description:
      "The Mirage model weights (mirage.cact) must be present on the backend at Model/mirage.cact before /extract works.",
    solution:
      "Confirm cactus is installed and the weights file exists, then start the FastAPI server (uvicorn api:app) before using the frontend.",
    metric: "PREREQUISITE",
    icon: AlertCircle,
  },
  {
    title: "Sequential vs Concurrent",
    description:
      "Sending 10 images at once to /extract can spike backend memory and interleave results.",
    solution:
      "The frontend processes the queue one image at a time, awaiting each POST /extract before starting the next.",
    metric: "MEDIUM",
    icon: RefreshCw,
  },
  {
    title: "Large File Uploads",
    description:
      "High-resolution receipt photos can be several megabytes each, slowing sequential uploads.",
    solution:
      "Accept image/* files and let the backend resize/convert to RGB via PIL. Limit the frontend queue to 10 images per batch.",
    metric: "LOW",
    icon: FileCode2,
  },
  {
    title: "Sensitive Card Data",
    description:
      "Extracted payment method fields may contain full card numbers that should not be displayed by default.",
    solution:
      "Mask card numbers (*** **** **** 4291) behind an eye toggle that reveals the raw value only on demand.",
    metric: "LOW",
    icon: CreditCard,
  },
  {
    title: "Backend URL Configuration",
    description:
      "The frontend must point at the running FastAPI instance, which may be on localhost or a remote host.",
    solution:
      "Read VITE_API_BASE_URL from Vite env, falling back to http://localhost:8000. Display the active backend URL on the page.",
    metric: "LOW",
    icon: Globe,
  },
];

const techStack = [
  "Mirage Vision OCR",
  "cactus.Mirage",
  "mirage.cact",
  "FastAPI",
  "PIL / Pillow",
  "React",
  "Vite",
  "Tailwind CSS",
  "shadcn/ui",
  "Framer Motion",
];

const HowItsMakePaymentOCR: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.06),transparent_60%)]" />

      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#030712]/85 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            to="/wake/payment-ocr"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-all px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Wake-Up
          </Link>
          <span className="text-xs font-mono text-slate-500">C:\web\paymnet-image-ocr</span>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 text-xs font-mono mb-4">
            <Sparkles className="w-3 h-3" />
            Engineering Build Log
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            How It's Made — <span className="text-blue-400">Payment OCR (Mirage Vision)</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
            Turning receipt photos into structured payment data using the Mirage Vision OCR model served by a
            FastAPI backend, with a React frontend that queues up to 10 images for sequential extraction.
          </p>
        </motion.section>

        <section className="mb-20">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Zap className="w-5 h-5 text-blue-400" />
            Build Timeline
          </h2>
          <div className="grid gap-6">
            {timeline.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`relative rounded-3xl border ${step.border} bg-gradient-to-br ${step.gradient} backdrop-blur-xl p-6 sm:p-8 group hover:border-opacity-80 transition-all`}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <step.icon className={`w-6 h-6 ${step.accent}`} />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                      {step.phase}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-3">{step.body}</p>
                    <p className="text-xs text-slate-400 leading-relaxed border-t border-white/10 pt-3">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            Challenges & Solutions
          </h2>
          <div className="grid gap-5">
            {challenges.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 hover:border-blue-500/30 transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  </div>
                  <span className="shrink-0 px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-slate-400">
                    {item.metric}
                  </span>
                </div>
                <div className="ml-8 space-y-3">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-rose-400">Problem</span>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{item.description}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Solution</span>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Code className="w-5 h-5 text-blue-400" />
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center hover:border-blue-500/30 hover:bg-white/10 transition-all"
              >
                <span className="text-xs font-bold text-slate-200">{tech}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border border-blue-500/20 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
              <Sparkles size={120} />
            </div>
            <div className="relative z-10 max-w-2xl">
              <span className="text-xs uppercase font-mono tracking-widest text-blue-400 font-bold">
                Try It Live
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-white mt-1 mb-3">
                Ready to extract receipts?
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Start the FastAPI backend, open the Payment OCR page, and upload up to 10 receipt images for sequential Mirage Vision extraction.
              </p>
              <Link
                to="/payment-ocr"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)]"
              >
                Open Payment OCR <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-6 text-center text-xs text-slate-500 font-mono">
        Payment OCR Build Log · C:\web\paymnet-image-ocr · Mirage Vision · 2026
      </footer>
    </div>
  );
};

export default HowItsMakePaymentOCR;
