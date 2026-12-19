import { FormEvent, useEffect, useState } from 'react';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialScope?: string;
}

export function BookCallModal({ isOpen, onClose, initialScope = 'Process Revamp & Automation' }: BookCallModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(initialScope);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    setScope(initialScope);
  }, [initialScope]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: `Systems review: ${scope}`,
          message: notes || "No notes provided",
          phone: "",
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Request failed with ${res.status}`);
      }

      setSubmitted(true);
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Could not send your request. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSending(false);
    setStatus(null);
    setName('');
    setCompany('');
    setEmail('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/70 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-call-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface-container-lowest border-[3px] border-outline brutal-shadow-lg my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-primary-container border-b-2 border-outline px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <span className="font-headline font-bold text-xs uppercase tracking-widest text-on-primary-container block">
              STRATEGY &amp; SYSTEMS REVIEW
            </span>
            <h2
              id="book-call-modal-title"
              className="font-headline font-black text-xl md:text-2xl uppercase tracking-tight text-on-primary-container"
            >
              BOOK A SYSTEMS CALL
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-10 h-10 bg-surface-container-lowest border-2 border-outline flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 md:p-8">
          {submitted ? (
            <div className="space-y-6">
              <div className="bg-primary-container border-2 border-outline p-5 space-y-2">
                <div className="flex items-center gap-2 font-headline font-black uppercase text-sm text-on-primary-container">
                  <span className="material-symbols-outlined">check_circle</span>
                  <span>Systems Review Request Logged</span>
                </div>
                <p className="font-body text-sm text-on-primary-container leading-relaxed">
                  Thanks, <strong>{name}</strong> ({company}). Your inquiry regarding{' '}
                  <strong>{scope}</strong> has been recorded. Ayush will reach out to{' '}
                  <strong>{email}</strong> within 24 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 justify-between items-center">
                <a
                  href="mailto:ayushvishwakarma0512@gmail.com"
                  className="inline-flex items-center gap-2 font-headline font-bold text-xs uppercase text-tertiary hover:underline"
                >
                  <span className="material-symbols-outlined text-base">mail</span>
                  <span>ayushvishwakarma0512@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-primary text-on-primary border-2 border-outline px-6 py-3 font-headline font-bold uppercase text-xs brutal-shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block font-headline font-bold text-xs uppercase tracking-wider text-on-surface mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full bg-surface-container-low border-2 border-outline px-3 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-tertiary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-company"
                    className="block font-headline font-bold text-xs uppercase tracking-wider text-on-surface mb-1.5"
                  >
                    Company
                  </label>
                  <input
                    id="modal-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or team"
                    className="w-full bg-surface-container-low border-2 border-outline px-3 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-tertiary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block font-headline font-bold text-xs uppercase tracking-wider text-on-surface mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@company.com"
                    className="w-full bg-surface-container-low border-2 border-outline px-3 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-tertiary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-scope"
                    className="block font-headline font-bold text-xs uppercase tracking-wider text-on-surface mb-1.5"
                  >
                    Focus Area
                  </label>
                  <select
                    id="modal-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full bg-surface-container-low border-2 border-outline px-3 py-2.5 text-sm text-on-surface focus:outline-none focus:border-tertiary"
                  >
                    <option value="Process Revamp & Automation">Process Revamp &amp; Automation</option>
                    <option value="0-to-1 AI / Data MVP">0-to-1 AI / Data MVP</option>
                    <option value="Executive BI & Dashboards">Executive BI &amp; Dashboards</option>
                    <option value="Full-Time Impact Role / Advisory">Full-Time Impact Role / Advisory</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="block font-headline font-bold text-xs uppercase tracking-wider text-on-surface mb-1.5"
                >
                  Operational Bottleneck
                </label>
                <textarea
                  id="modal-notes"
                  required
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe the manual workflow, reporting gap, or 0-to-1 MVP scope..."
                  className="w-full bg-surface-container-low border-2 border-outline px-3 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-tertiary resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                <a
                  href="mailto:ayushvishwakarma0512@gmail.com"
                  className="text-xs font-headline font-bold uppercase text-on-surface-variant hover:text-tertiary underline"
                >
                  Or email directly →
                </a>
                <button
                  type="submit"
                  className="bg-primary text-on-primary border-2 border-outline px-6 py-3.5 font-headline font-extrabold uppercase text-xs md:text-sm brutal-shadow brutal-shadow-hover hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer"
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Request Systems Review"}
                </button>
                {status && (
                  <div
                    className={`mt-3 p-3 rounded-lg text-sm ${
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
      </div>
    </div>
  );
}
