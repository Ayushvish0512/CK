import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Cpu,
  Database,
  ExternalLink,
  HeartPulse,
  MessageCircle,
  Server,
  ShieldAlert,
  Terminal,
  UserRound,
  Zap,
} from "lucide-react";

const WellnessAIBot: React.FC = () => {
  const reduce = useReducedMotion();

  const flow = [
    "POST /chat with user_id, message, optional lifestyle_area",
    "Load the last 6 messages from SQLite for that user",
    "Short-circuit last-message keywords without inference",
    "Build system prompt + history + current user turn",
    "Run SmolLM2-360M through llama.cpp (max 150 new tokens)",
    "Save both turns and return the JSON response",
  ];

  const safety = [
    "You are a professional wellness coach.",
    "Use the full conversation history.",
    "For previous-message questions, read only previous USER messages.",
    "Give practical, safe advice.",
    "Never provide medical diagnosis.",
    "Keep responses under 120 words.",
    "Tone: calm, supportive.",
    "Lifestyle focus: general wellness unless specified.",
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-emerald-500/30 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.10),transparent_60%)]" />

      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#030712]/85 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-all px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects
          </Link>
          <span className="text-xs font-code text-slate-500 truncate">C:\web\wellness-ai</span>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <motion.section
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-xs font-mono mb-4">
            <HeartPulse className="w-3 h-3" />
            Local-first Wellness Companion
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Wellness AI — <span className="text-emerald-400">Digital Health Coach</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
            A private, CPU-friendly coach that remembers the last six messages, keeps replies under
            120 words, and runs a 360M model on your machine or a small server.
          </p>
        </motion.section>

        <motion.section
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mb-14 grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {[
            { label: "Params", value: "360M" },
            { label: "Memory", value: "6 turns" },
            { label: "Context", value: "1024" },
            { label: "Max new", value: "150" },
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
            <HeartPulse className="w-5 h-5 text-emerald-400" />
            What It Helps With
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Lifestyle coaching",
                body: "Choose a focus such as sleep, nutrition, stress, or activity. The system prompt adapts the advice to that area while keeping it practical.",
                icon: Zap,
              },
              {
                title: "Contextual memory",
                body: "SQLite stores each user's last six turns. The coach can refer back to earlier goals and questions instead of starting cold.",
                icon: Database,
              },
              {
                title: "Safe, grounded guidance",
                body: "The prompt forbids diagnosis, asks for small sustainable changes, uses a calm tone, and directs critical issues to a professional.",
                icon: ShieldAlert,
              },
              {
                title: "Privacy and locality",
                body: "Inference runs locally through llama.cpp. Chat history stays in a local SQLite file rather than a cloud model provider.",
                icon: UserRound,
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
                <item.icon className="w-5 h-5 text-emerald-400 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Server className="w-5 h-5 text-cyan-400" />
            Architecture
          </h2>
          <div className="grid gap-3">
            {flow.map((step, index) => (
              <div key={step} className="flex items-start gap-3">
                <span className="flex-none w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center justify-center">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="border border-white/10 bg-white/5 rounded-xl px-4 py-3 text-xs text-slate-300 font-mono">
                  {step}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-5 font-mono text-xs leading-relaxed text-slate-400 overflow-x-auto">
            <div className="text-slate-500 mb-2">Data path</div>
            <div>client → FastAPI /chat → SQLite (last 6) → prompt builder</div>
            <div className="ml-4 text-slate-500">→ llama.cpp / SmolLM2-360M Q4_K_M</div>
            <div className="ml-4 text-slate-500">→ SQLite (user + assistant turns) → JSON response</div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <MessageCircle className="w-5 h-5 text-blue-400" />
            API Reference
          </h2>
          <div className="overflow-x-auto border border-white/10 rounded-2xl">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-white/5 text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-widest">Method</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-widest">Path</th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-widest">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-400">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-300">GET</td>
                  <td className="px-4 py-3 font-mono text-xs">/</td>
                  <td className="px-4 py-3">Service message</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-300">GET</td>
                  <td className="px-4 py-3 font-mono text-xs">/health</td>
                  <td className="px-4 py-3">Health payload</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-300">POST</td>
                  <td className="px-4 py-3 font-mono text-xs">/chat</td>
                  <td className="px-4 py-3">Generate one reply and persist the exchange</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5 font-mono text-xs leading-relaxed text-slate-400 overflow-x-auto">
              <div className="text-slate-500 mb-2">Request</div>
              <div>{"{"}</div>
              <div className="ml-3">"user_id": "user_123",</div>
              <div className="ml-3">"message": "I'm having trouble sleeping lately.",</div>
              <div className="ml-3">"lifestyle_area": "sleep"</div>
              <div>{"}"}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5 font-mono text-xs leading-relaxed text-slate-400 overflow-x-auto">
              <div className="text-slate-500 mb-2">Response</div>
              <div>{"{"}</div>
              <div className="ml-3">"user_id": "user_123",</div>
              <div className="ml-3">"question": "I'm having trouble sleeping lately.",</div>
              <div className="ml-3">"response": "…",</div>
              <div className="ml-3">"status": "success"</div>
              <div>{"}"}</div>
            </div>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5 font-mono text-xs leading-relaxed text-slate-400 overflow-x-auto">
            <div>
              <span className="text-emerald-300">curl</span> -X POST
              http://127.0.0.1:8000/chat \
              -H "Content-Type: application/json" \
              {"-d '{\"user_id\":\"user_123\",\"message\":\"I can't sleep.\",\"lifestyle_area\":\"sleep\"}'"}
            </div>
            <div className="mt-2 text-slate-500">
              # Non-streaming: the client waits for the full generated reply.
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
              {[
                "Python 3.10+",
                "FastAPI",
                "Pydantic",
                "Uvicorn",
                "llama-cpp-python",
                "llama.cpp / GGUF",
                "SmolLM2-360M Q4_K_M",
                "Hugging Face download",
                "SQLite",
                "System-prompt guardrails",
                "CPU inference",
                "REST JSON",
              ].map((item) => (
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
                  <span className="text-slate-200">Model:</span> SmolLM2-360M-Instruct Q4_K_M GGUF.
                </li>
                <li>
                  <span className="text-slate-200">Engine:</span> llama.cpp via llama-cpp-python,
                  n_ctx 1024, 4 threads, batch 128.
                </li>
                <li>
                  <span className="text-slate-200">Output:</span> max 150 new tokens, temperature 0.7,
                  stop at <span className="font-mono text-slate-300">&lt;|user|&gt;</span> /{" "}
                  <span className="font-mono text-slate-300">&lt;|system|&gt;</span>.
                </li>
                <li>
                  <span className="text-slate-200">Storage:</span> SQLite chats table, last 6 turns.
                </li>
                <li>
                  <span className="text-slate-200">UI:</span> API-only in this repo; pair with any client.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            Safety & Prompt Rules
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5 font-mono text-xs leading-relaxed text-slate-400">
              <div className="text-slate-500 mb-3">system prompt (excerpt)</div>
              {safety.map((line) => (
                <div key={line} className="text-slate-300">
                  {line}
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-bold text-white mb-2">Design guardrails</h3>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-400">
                <li>Replies cap at 120 words by instruction and 150 new tokens by generation.</li>
                <li>No diagnosis or medication guidance; critical cases point to a professional.</li>
                <li>The last-message shortcut reads only previous user turns.</li>
                <li>History is capped at six messages to keep the prompt and memory small.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            Sample Exchange
          </h2>
          <div className="grid gap-3">
            {[
              {
                role: "user",
                text: "I've been lying awake until 2am and I'm tired all day.",
              },
              {
                role: "bot",
                text: "That sounds rough. Try a fixed wake-up time, dim screens an hour before bed, and keep the room cool and dark. If this lasts more than a few weeks or affects your safety, talk with a clinician.",
              },
              {
                role: "user",
                text: "What was my last goal?",
              },
              {
                role: "bot",
                text: "Your last message was: 'I've been lying awake until 2am and I'm tired all day.'",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                  item.role === "user"
                    ? "border-white/10 bg-white/5 text-slate-300"
                    : "border-emerald-500/20 bg-emerald-500/5 text-slate-300"
                }`}
              >
                <div className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-500">
                  {item.role}
                </div>
                {item.text}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Sample exchange for illustration; this page does not call the backend.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400" />
            Local Run & Repo Notes
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5 font-mono text-xs leading-relaxed text-slate-400">
              <div className="text-slate-500 mb-3">bash</div>
              <div>python -m venv .venv</div>
              <div>.venv\Scripts\activate</div>
              <div>pip install -r requirements.txt</div>
              <div>pip install llama-cpp-python huggingface_hub</div>
              <div>uvicorn backend.main:app --reload</div>
              <div className="mt-3 text-slate-500">
                The first request downloads the GGUF from Hugging Face.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-sm font-bold text-white mb-2">Repo notes</h3>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-400">
                <li>
                  <span className="text-slate-200">Backend files:</span> backend/main.py, backend/ai/model.py, backend/ai/generate.py, backend/db/*.
                </li>
                <li>
                  <span className="text-slate-200">Model:</span> models/SmolLM2-360M-Instruct-Q4_K_M.gguf,
                  auto-downloaded from the bartowski HF mirror.
                </li>
                <li>
                  <span className="text-slate-200">Docs vs code:</span> the README describes SmolLM-360M with
                  ctransformers; the current backend loads GGUF with llama.cpp and uses SmolLM2-360M.
                </li>
                <li>
                  <span className="text-slate-200">Dependencies:</span> requirements.txt pins FastAPI/Starlette but
                  omits llama-cpp-python and huggingface_hub; install them to run the backend.
                </li>
                <li>
                  <span className="text-slate-200">No auth:</span> user_id is client-supplied, so treat it as a
                  shared namespace rather than a secure account.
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
            {[
              {
                title: "First-run download",
                description:
                  "The GGUF is fetched from Hugging Face on first use. There is no retry loop or minimum-size check in this build.",
                fix: "Pre-download the model into models/ or add retry/size validation around the download.",
                metric: "first run",
                icon: Database,
              },
              {
                title: "CPU-only latency",
                description:
                  "A 360M model on CPU is lightweight but not instant, especially with 1024 tokens of context and longer replies.",
                fix: "Keep max_new_tokens at 150, cap history at six turns, and tune threads/batch for the target hardware.",
                metric: "CPU inference",
                icon: Cpu,
              },
              {
                title: "Non-streaming response",
                description:
                  "The client waits for the complete generated reply before it sees any text.",
                fix: "Add a streaming endpoint if time-to-first-token matters; keep the same prompt and safety rules.",
                metric: "wait for full reply",
                icon: Zap,
              },
              {
                title: "Single SQLite connection",
                description:
                  "The backend opens one global SQLite connection with check_same_thread=False. Fine for low traffic, not a hardened multi-writer design.",
                fix: "Use a connection pool or per-request connections with transactions if concurrency grows.",
                metric: "low traffic",
                icon: Database,
              },
              {
                title: "No authentication",
                description:
                  "user_id is supplied by the client. Anyone who knows or guesses it can read or append that chat history.",
                fix: "Add authenticated sessions and scope the chats table to the current user before production use.",
                metric: "privacy caveat",
                icon: ShieldAlert,
              },
              {
                title: "Docs and dependency drift",
                description:
                  "README model/runtime names and the pinned requirements do not fully match the current code.",
                fix: "Update the README and requirements so a fresh checkout installs the actual runtime stack.",
                metric: "maintenance",
                icon: BookOpen,
              },
            ].map((item, index) => (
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
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{item.description}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                      Fix
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{item.fix}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
              <HeartPulse size={120} />
            </div>
            <div className="relative z-10 max-w-2xl">
              <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold">
                Explore the stack
              </span>
              <h3 className="text-xl sm:text-3xl font-bold text-white mt-1 mb-3">
                See the other local LLM build.
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Text AI is the streaming general-purpose API; Tiny-LLM is the stricter one-worker
                Qwen1.5 build with a full deployment log.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/text-ai"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-all"
                >
                  Text AI <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/how-its-make-tiny-llm"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 font-medium transition-all"
                >
                  Tiny-LLM Build Log
                </Link>
                <a
                  href="https://github.com/Ayushvish0512/wellness-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 font-medium transition-all"
                >
                  <ExternalLink className="w-4 h-4" /> wellness-ai Repo
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-6 text-center text-xs text-slate-500 font-code">
        Wellness AI Build Log · C:\web\wellness-ai · 2026
      </footer>
    </div>
  );
};

export default WellnessAIBot;