import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  Cpu,
  Database,
  ExternalLink,
  HardDrive,
  Server,
  ShieldAlert,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

const steps = [
  {
    phase: "01 — Model choice",
    title: "A 0.5B instruct model, not a big model",
    icon: Sparkles,
    accent: "text-cyan-400",
    border: "border-cyan-500/30",
    gradient: "from-cyan-500/20 to-blue-500/20",
    body: "The service runs Qwen2.5-0.5B-Instruct in GGUF Q2_K format. At this size the model is small enough to keep resident on a 400MB-class machine while still following short instructions.",
    detail:
      "The current text-ai checkout loads models/qwen2.5-0.5b-instruct-q2_k.gguf. The Tiny-LLM build uses the Qwen1.5-0.5B-Chat checkpoint — the same 0.5B class, a different model. The page keeps the two separate so the checkpoint is never confused.",
  },
  {
    phase: "02 — Quantization",
    title: "GGUF Q2_K instead of FP16 weights",
    icon: Braces,
    accent: "text-blue-400",
    border: "border-blue-500/30",
    gradient: "from-blue-500/20 to-cyan-500/20",
    body: "Converting the model to GGUF and quantizing to Q2_K reduces the memory and disk footprint needed for the 400MB target. llama.cpp reads the quantized tensors directly through llama-cpp-python.",
    detail:
      "Q2_K is a compromise: much smaller than higher quants, with the quality cost accepted for this constrained deployment. The important part is that the runtime stays in-process instead of spawning a fresh binary per request.",
  },
  {
    phase: "03 — Runtime",
    title: "Load once, stream from memory",
    icon: Cpu,
    accent: "text-violet-400",
    border: "border-violet-500/30",
    gradient: "from-violet-500/20 to-purple-500/20",
    body: "llama-cpp-python loads the GGUF once at startup. The service uses n_ctx 512, n_batch 32, n_threads 2, mmap enabled, and mlock disabled to keep the working set inside the free-tier ceiling.",
    detail:
      "The model is a single worker process. Adding workers would multiply resident memory by the worker count, so the deployment intentionally stays at one worker and one thread budget.",
  },
  {
    phase: "04 — API + streaming",
    title: "Pydantic guards, StreamingResponse delivers",
    icon: Zap,
    accent: "text-emerald-400",
    border: "border-emerald-500/30",
    gradient: "from-emerald-500/20 to-teal-500/20",
    body: "/generate accepts text up to 1000 characters and max_length from 1 to 512. The prompt builder wraps the user turn in the Qwen chat template, and tokens stream back as plain text.",
    detail:
      "Special tokens such as <|im_start|> and <|im_end|> are stripped from each chunk. Errors are streamed as text instead of killing the response, so the browser can show what went wrong.",
  },
  {
    phase: "05 — Download + deploy",
    title: "Startup download with validation",
    icon: HardDrive,
    accent: "text-amber-400",
    border: "border-amber-500/30",
    gradient: "from-amber-500/20 to-orange-500/20",
    body: "start.sh runs the model-ensure step before Uvicorn. With DOWNLOAD_MODEL=1, gdown fetches the GGUF from Google Drive, retries, and rejects files under 10MB.",
    detail:
      "start.sh then execs uvicorn on 0.0.0.0:$PORT with exactly one worker. On Render the build installs requirements and the start command runs ./start.sh, so the model is present before the first request.",
  },
];

const challenges = [
  {
    title: "The 400MB ceiling",
    description:
      "A 0.5B model plus KV cache, runtime buffers, and Python overhead leaves very little headroom on a free-tier instance.",
    solution:
      "Q2_K weights, 512-token context, batch 32, two threads, mmap instead of mlock, and one worker. Larger contexts or higher quants are the first things to break the budget.",
    metric: "≤ 400MB target",
    icon: HardDrive,
  },
  {
    title: "Cold start and downloads",
    description:
      "Render can spin the instance down, and the GGUF is large. A cold start may include model download before inference.",
    solution:
      "start.sh ensures the model before starting Uvicorn; gdown retries and the startup path reports model status. Keep-alive or a wake-up probe reduces time-to-first-request.",
    metric: "cold start",
    icon: Terminal,
  },
  {
    title: "Truncated or corrupt GGUF",
    description:
      "A partial download can look like a valid file but fail during inference or produce garbage.",
    solution:
      "The download helper deletes files at or below the 10MB minimum, retries, and re-downloads when the size check fails.",
    metric: "10MB minimum",
    icon: ShieldAlert,
  },
  {
    title: "Streaming correctness",
    description:
      "A naive line reader can buffer until a newline and hide the responsiveness of token streaming.",
    solution:
      "The endpoint returns a StreamingResponse over the model stream and yields non-empty token chunks, stripping control tokens as it goes.",
    metric: "token stream",
    icon: Braces,
  },
  {
    title: "Wildcard CORS",
    description:
      "The current middleware allows any origin with credentials enabled, which is too open for a public deployment.",
    solution:
      "Tighten allow_origins to the known frontend or local origin in production. Keep credentials off unless the client actually needs them.",
    metric: "hardening",
    icon: ShieldAlert,
  },
  {
    title: "Stateless by design",
    description:
      "Text AI has no chat history; each /generate call is independent. That keeps memory low but loses context.",
    solution:
      "Add a server-side session store or client-sent history only when memory allows. Wellness AI shows the alternative: a small SQLite window of recent turns.",
    metric: "no memory",
    icon: Database,
  },
];

const tech = [
  "Python 3.10+",
  "FastAPI",
  "Uvicorn",
  "Pydantic",
  "llama-cpp-python",
  "llama.cpp / GGUF",
  "Q2_K quantization",
  "gdown",
  "CORS middleware",
  "Render",
  "HTML chat page",
  "StreamingResponse",
];

const TextAIProject: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-cyan-500/30 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.10),transparent_60%)]" />

      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#030712]/85 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-all px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects
          </Link>
          <span className="text-xs font-code text-slate-500 truncate">C:\web\text-ai</span>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <motion.section
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-mono mb-4">
            <Sparkles className="w-3 h-3" />
            Engineering Build Log · Local LLM API
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Text AI — <span className="text-cyan-400">Lightweight Local LLM API</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
            A FastAPI service that streams token-by-token answers from a 0.5B Qwen model on a
            400MB-class machine. Built for a free-tier render first, and still comfortable on a
            local laptop.
          </p>
        </motion.section>

        <motion.section
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mb-14 grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {[
            { label: "Params", value: "0.5B" },
            { label: "Context", value: "512" },
            { label: "Threads", value: "2" },
            { label: "Workers", value: "1" },
          ].map((item) => (
            <div key={item.label} className="border border-white/10 bg-white/5 rounded-xl p-4">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                {item.label}
              </div>
              <div className="mt-1 text-xl font-black text-white font-mono">{item.value}</div>
            </div>
          ))}
        </motion.section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Server className="w-5 h-5 text-cyan-400" />
            At a Glance
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Model",
                body: "Qwen2.5-0.5B-Instruct, GGUF Q2_K, loaded through llama-cpp-python.",
                icon: Cpu,
              },
              {
                title: "Runtime",
                body: "n_ctx 512, n_batch 32, n_threads 2, mmap on, mlock off, logits_all off.",
                icon: Zap,
              },
              {
                title: "API",
                body: "GET / health, GET /chat for the built-in page, POST /generate for streaming.",
                icon: Braces,
              },
              {
                title: "Model fetch",
                body: "Google Drive via gdown, 3 retries, 10MB minimum, partial files removed.",
                icon: HardDrive,
              },
              {
                title: "Deploy",
                body: "Render native Python, one Uvicorn worker, start.sh downloads before boot.",
                icon: Server,
              },
              {
                title: "Memory",
                body: "Designed for a 400MB ceiling. Memory grows with context length and concurrency.",
                icon: Database,
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5"
              >
                <item.icon className="w-5 h-5 text-cyan-400 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-blue-400" />
            Build Timeline
          </h2>
          <div className="grid gap-5">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={reduce ? false : { opacity: 0, x: -18 }}
                whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`rounded-2xl border ${step.border} bg-gradient-to-br ${step.gradient} p-5 sm:p-6`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <step.icon className={`w-5 h-5 ${step.accent}`} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                      {step.phase}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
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

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-emerald-400" />
            Request Flow
          </h2>
          <div className="rounded-2xl border border-white/10 bg-black/30 p-5 sm:p-6 font-mono text-xs leading-relaxed text-slate-400 overflow-x-auto">
            <div className="text-slate-500 mb-3">browser / chat page</div>
            <div className="text-cyan-300">POST /generate</div>
            <div className="ml-4 text-slate-500">{"{ text, max_length }"}</div>
            <div className="ml-4 text-slate-300">
              ↓ Pydantic validates 1000-char prompt and 1–512 token cap
            </div>
            <div className="ml-4 text-slate-300">
              ↓ build_prompt() applies the Qwen chat template
            </div>
            <div className="ml-4 text-slate-300">
              ↓ llama-cpp-python create_completion(stream=True, temperature 0.7)
            </div>
            <div className="ml-4 text-slate-300">
              ↓ strip control tokens, yield chunks as text/plain
            </div>
            <div className="mt-3 text-emerald-300">client receives tokens incrementally</div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              "One model load at startup",
              "No subprocess per request",
              "Streaming chunks, not one final blob",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 border border-white/10 bg-white/5 rounded-xl px-4 py-3 text-xs text-slate-300"
              >
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Braces className="w-5 h-5 text-violet-400" />
            API Reference
          </h2>
          <div className="overflow-x-auto border border-white/10 rounded-2xl">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-white/5 text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-widest">Method</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-widest">Path</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-widest">Returns</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-400">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-300">GET</td>
                  <td className="px-4 py-3 font-mono text-xs">/</td>
                  <td className="px-4 py-3">Status and model_status (loading / loaded / failed: …)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-300">GET</td>
                  <td className="px-4 py-3 font-mono text-xs">/chat</td>
                  <td className="px-4 py-3">Serves chat_page.html, the built-in streaming UI</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-300">POST</td>
                  <td className="px-4 py-3 font-mono text-xs">/generate</td>
                  <td className="px-4 py-3">
                    Streamed text/plain response; body accepts{" "}
                    <span className="font-mono text-xs text-slate-300">
                      {"{ text, max_length }"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5 font-mono text-xs leading-relaxed text-slate-400 overflow-x-auto">
            <div>
              <span className="text-emerald-300">curl -N</span> -X POST
              http://127.0.0.1:8000/generate \
              -H "Content-Type: application/json" \
              {"-d '{\"text\":\"Explain GGUF in one sentence.\",\"max_length\":128}'"}
            </div>
            <div className="mt-2 text-slate-500">
              # Tokens arrive as they are generated; max_length caps output tokens.
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Cpu className="w-5 h-5 text-amber-400" />
            Tech Used
          </h2>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-wrap gap-2">
              {tech.map((item) => (
                <span
                  key={item}
                  className="border border-white/10 bg-white/5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">
                Runtime notes
              </div>
              <ul className="space-y-3 text-xs leading-relaxed text-slate-400">
                <li>
                  <span className="text-slate-200">Model:</span> Qwen2.5-0.5B-Instruct Q2_K GGUF.
                </li>
                <li>
                  <span className="text-slate-200">Engine:</span> llama.cpp via llama-cpp-python,
                  loaded in-process.
                </li>
                <li>
                  <span className="text-slate-200">Server:</span> FastAPI + Uvicorn, one worker.
                </li>
                <li>
                  <span className="text-slate-200">Fetch:</span> gdown from Google Drive, size-checked.
                </li>
                <li>
                  <span className="text-slate-200">UI:</span> static chat_page.html served by FastAPI.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            Challenges & Fixes
          </h2>
          <div className="grid gap-4">
            {challenges.map((item, index) => (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5"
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
                    <span className="text-[10px] font-black uppercase tracking-widest text-rose-400">
                      Problem
                    </span>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                      Solution
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400" />
            Local Run
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5 font-mono text-xs leading-relaxed text-slate-400">
              <div className="text-slate-500 mb-3">bash</div>
              <div>python -m venv .venv</div>
              <div>.venv\Scripts\activate</div>
              <div>pip install -r requirements.txt</div>
              <div>set DOWNLOAD_MODEL=1</div>
              <div>uvicorn main:app --reload</div>
              <div className="mt-3 text-slate-500">
                Open http://127.0.0.1:8000/chat for the built-in UI.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-bold text-white mb-2">Repo notes</h3>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-400">
                <li>
                  <span className="text-slate-200">Files:</span> main.py, model.py, generate.py, chat_page.html, start.sh.
                </li>
                <li>
                  <span className="text-slate-200">Model file:</span> models/qwen2.5-0.5b-instruct-q2_k.gguf
                  (gitignored; downloaded at startup when enabled).
                </li>
                <li>
                  <span className="text-slate-200">Render:</span> build pip install -r requirements.txt;
                  start ./start.sh; set DOWNLOAD_MODEL=1.
                </li>
                <li>
                  <span className="text-slate-200">Constraint:</span> one worker, one model copy, small context.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
              <Sparkles size={120} />
            </div>
            <div className="relative z-10 max-w-2xl">
              <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">
                Next build
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-white mt-1 mb-3">
                Compare this with the Tiny-LLM build log.
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Tiny-LLM uses Qwen1.5-0.5B-Chat and a stricter one-thread, one-worker budget. The
                build log covers the Render free-tier constraints and the deployment fixes.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/how-its-make-tiny-llm"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all"
                >
                  Tiny-LLM Build Log <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://github.com/Ayushvish0512/text-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 font-medium transition-all"
                >
                  <ExternalLink className="w-4 h-4" /> text-ai Repo
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-6 text-center text-xs text-slate-500 font-code">
        Text AI Build Log · C:\web\text-ai · 2026
      </footer>
    </div>
  );
};

export default TextAIProject;