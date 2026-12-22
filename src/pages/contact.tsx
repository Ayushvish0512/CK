import { useState } from "react";
import { ArrowLeft, Send, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Contact: React.FC = () => {
  const [formSuccess, setFormSuccess] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      business_name: formData.get("business_name"),
      email: formData.get("email"),
      reason: "Systems review",
      message: formData.get("main_problem"),
      phone: formData.get("budget_timeline"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Request failed with ${res.status}`);
      }

      setStatus({ type: "success", text: "Systems review request sent successfully." });
      form.reset();
      setFormSuccess(true);
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Could not send your request. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-blue-500/30">
      {/* Floating Back Button */}
      <Link
        to="/"
        className="fixed top-6 left-6 z-[100] p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-slate-200 hover:text-white hover:bg-white/10 transition-all shadow-lg hover:shadow-xl"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        {/* Page Header */}
        <section className="max-w-3xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              SYSTEMS REVIEW
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Have a business problem slowing you down?
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Tell us what's eating your time. We'll review your current operations
            and map out the right system to fix it — no software pitch, just
            operational clarity.
          </p>
        </section>
        {/* Two-Column Main Section */}
        <section
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          id="review-form"
        >
          {/* Left Column: Enquiry Form Card */}
          <div className="lg:col-span-7 bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
            {formSuccess ? (
              <div className="py-8 text-center space-y-4" id="form-success">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Systems review requested
                </h3>
                <p className="text-slate-400 max-w-md mx-auto">
                  We've received your operational brief. Our team will review your
                  notes and follow up within one business day to schedule your call.
                </p>
              </div>
            ) : (
              <form className="space-y-6" id="systems-review-form" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      className="block text-sm font-bold text-slate-400 uppercase tracking-wider mb-2"
                      htmlFor="name"
                    >
                      Name
                    </label>
                    <input
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      id="name"
                      name="name"
                      placeholder="Alex Morgan"
                      required=""
                      type="text"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-bold text-slate-400 uppercase tracking-wider mb-2"
                      htmlFor="business-name"
                    >
                      Business Name
                    </label>
                    <input
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      id="business-name"
                      name="business_name"
                      placeholder="Northstar Logistics"
                      required=""
                      type="text"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-slate-400 uppercase tracking-wider mb-2"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    id="email"
                    name="email"
                    placeholder="alex@northstar.io"
                    required=""
                    type="email"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-slate-400 uppercase tracking-wider mb-2"
                    htmlFor="main-problem"
                  >
                    Main problem
                  </label>
                  <textarea
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-y"
                    id="main-problem"
                    name="main_problem"
                    placeholder="Describe the operational bottleneck, manual work, or visibility gap you want to solve"
                    required=""
                    rows={4}
                    defaultValue={""}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-slate-400 uppercase tracking-wider mb-2"
                    htmlFor="budget-timeline"
                  >
                    Budget / Timeline{" "}
                    <span className="text-slate-500 font-normal">(optional)</span>
                  </label>
                  <select
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    id="budget-timeline"
                    name="budget_timeline"
                  >
                    <option value="">Select a range or timeline</option>
                    <option value="immediate-sprint">Immediate / 2–4 weeks</option>
                    <option value="quarter-project">This quarter / $5k – $15k</option>
                    <option value="ongoing-ops">Ongoing systems management</option>
                    <option value="exploring">Just exploring options</option>
                  </select>
                </div>
                <div className="pt-2">
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                    type="submit"
                    disabled={sending}
                  >
                    <span>{sending ? "Sending..." : "Request a systems review"}</span>
                    <Send className="w-4 h-4" />
                  </button>
                  {status && (
                    <div
                      className={`mt-4 p-3 rounded-lg text-sm ${
                        status.type === "success"
                          ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                          : "bg-rose-500/10 border border-rose-500/20 text-rose-400"
                      }`}
                      role="status"
                      aria-live="polite"
                    >
                      {status.text}
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>
          {/* Right Column: What happens next & Engagement Models */}
          <div className="lg:col-span-5 space-y-6">
            {/* What happens on the call */}
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-white mb-6">
                What happens on the call
              </h2>
              <ol className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="text-sm font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 shrink-0 mt-0.5">
                    01
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Understand your business problem
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      We map out where manual work, disconnected tools, or reporting
                      delays are costing you time.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-sm font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 shrink-0 mt-0.5">
                    02
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Identify the right system to build
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      We determine the simplest, most reliable architecture to
                      eliminate the bottleneck.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-sm font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 shrink-0 mt-0.5">
                    03
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Clear scope &amp; implementation plan
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      You leave with a concrete roadmap, timeline, and transparent
                      engagement options.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
            {/* Engagement Models Summary Card */}
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 md:p-8">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-white">
                  Engagement Models
                </h2>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-900/50 border border-slate-700 rounded-full px-3 py-1">
                  FLEXIBLE
                </span>
              </div>
              <div className="divide-y divide-slate-800">
                <div className="py-3.5 first:pt-0 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-white">
                      One-time implementation
                    </p>
                    <p className="text-sm text-slate-400">
                      Scoped system architecture &amp; build
                    </p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 shrink-0">
                    Build
                  </span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-white">
                      Monthly management
                    </p>
                    <p className="text-sm text-slate-400">
                      Monitoring, maintenance &amp; reliability
                    </p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-900/50 border border-slate-700 rounded-full px-3 py-1 shrink-0">
                    Keep running
                  </span>
                </div>
                <div className="py-3.5 last:pb-0 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-white">
                      Advisory engagement
                    </p>
                    <p className="text-sm text-slate-400">
                      Ongoing operational strategy &amp; iteration
                    </p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-900/50 border border-slate-700 rounded-full px-3 py-1 shrink-0">
                    Continuously improve
                  </span>
                </div>
              </div>
            </div>
            {/* Trust Note */}
            <div className="flex items-start gap-3 px-2">
              <span className="text-blue-400 shrink-0 mt-0.5">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <p className="text-sm text-slate-400">
                Every engagement starts with a business problem, not a tool.
              </p>
            </div>
            {/* Social links */}
            <div className="flex gap-3 px-2 pt-4">
              <a
                href="https://github.com/Ayushvish0512"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-slate-300" />
              </a>
              <a
                href="https://www.linkedin.com/in/ayushvishwakarma0512"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-slate-300" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;
