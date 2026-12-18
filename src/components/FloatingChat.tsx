import React, { useState } from "react";
import "./FloatingChat.css";

const WEBHOOK = "https://n8n-latest-abr9.onrender.com/webhook/main-webpage";

const FloatingChat: React.FC = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showWa, setShowWa] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [waNumber, setWaNumber] = useState("");
  const [waMessage, setWaMessage] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  const options = [
    "Need Ayush support in project",
    "Sign a contract",
    "Hire me",
    "Build a ERP/website",
  ];

  const sendQuery = async () => {
    if (!query.trim()) {
      setStatus({ type: "error", text: "Message cannot be empty" });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: selected, message: query }),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setStatus({ type: "success", text: "Message sent successfully" });
      setSelected(null);
      setQuery("");
      setShowChat(false);
    } catch {
      setStatus({ type: "error", text: "Could not send your message. Please try again." });
    } finally {
      setSending(false);
    }
  };

  const sendWa = async () => {
    if (waNumber.length !== 10) {
      setStatus({ type: "error", text: "Enter a valid 10-digit WhatsApp number" });
      return;
    }
    if (!/^[6-9]/.test(waNumber)) {
      setStatus({ type: "error", text: "WhatsApp number must start with 6-9" });
      return;
    }
    if (!waMessage.trim()) {
      setStatus({ type: "error", text: "Message cannot be empty" });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: waNumber, message: waMessage, reason: selected || "WhatsApp chat" }),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setStatus({ type: "success", text: "Message sent successfully to AYUSH" });
      setWaNumber("");
      setWaMessage("");
      setShowWa(false);
    } catch {
      setStatus({ type: "error", text: "Could not send your message. Please try again." });
    } finally {
      setSending(false);
    }
  };

  const toggleMain = () => {
    if (showOptions) {
      setShowOptions(false);
      setShowChat(false);
      setShowWa(false);
      setSelected(null);
    } else {
      setShowOptions(true);
    }
  };

  return (
    <>
      <style>{`
        .floating-chat { position: fixed; bottom: 30px; right: 30px; z-index: 9999; display: flex; flex-direction: column; align-items: flex-end; gap: 12px; }
        .round-btn { width: 55px; height: 55px; border-radius: 50%; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #000000; font-weight: 900; box-shadow: 4px 4px 0px #0a0a0a; transition: all 0.3s; }
        .round-btn:hover { transform: scale(1.1); }
        .round-btn.whatsapp { background: #facc15; }
        .round-btn.query { background: #22d3ee; }
        .round-btn.query:hover { background: #67e8f9; }
        .main-btn { width: 60px; height: 60px; border-radius: 50%; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #000000; font-weight: 900; box-shadow: 4px 4px 0px #0a0a0a; background: #facc15; transition: all 0.3s; }
        .main-btn:hover { background: #eab308; transform: translate(-2px, -2px); box-shadow: 6px 6px 0px #0a0a0a; }
        .main-btn:active { transform: translate(2px, 2px); box-shadow: 2px 2px 0px #0a0a0a; }
        .chat-panel { width: 320px; background: #0a0a0a; border: 2px solid #27272a; border-radius: 16px; box-shadow: 6px 6px 0px #0a0a0a; overflow: hidden; margin-bottom: 8px; }
        .chat-panel-header { padding: 12px 16px; background: linear-gradient(135deg,#facc15 0%,#22d3ee 100%); color: #000000; font-weight: 900; font-family: 'Space Grotesk', sans-serif; display: flex; justify-content: space-between; }
        .chat-panel-body { padding: 12px; display: flex; flex-direction: column; gap: 8px; }
        .opt-btn { text-align: left; padding: 10px 12px; border-radius: 10px; border: 2px solid #27272a; background: #121214; color: #fafafa; cursor: pointer; font-size: 14px; font-family: 'Space Grotesk', sans-serif; font-weight: bold; text-transform: uppercase; }
        .opt-btn:hover { background: #1a1a1a; border-color: #facc15; color: #facc15; }
        .query-input { width: 100%; padding: 8px 10px; border-radius: 8px; border: 2px solid #27272a; background: #121214; color: #fafafa; font-size: 14px; font-family: 'JetBrains Mono', monospace; box-sizing: border-box; }
        .query-input::placeholder { color: #71717a; }
        .send-btn { padding: 8px 14px; border-radius: 8px; border: 2px solid #0a0a0a; background: #facc15; color: #000000; cursor: pointer; font-weight: 900; font-family: 'Space Grotesk', sans-serif; text-transform: uppercase; text-shadow: none; }
        .send-btn:hover { background: #ffffff; }
        .send-btn:active { transform: translate(1px, 1px); box-shadow: 2px 2px 0px #0a0a0a; }
        .wa-note { color: #a1a1aa; font-size: 12px; margin-bottom: 4px; font-family: 'DM Sans', sans-serif; }
        .icon-svg { width: 24px; height: 24px; fill: #000000; }
      `}</style>
      <div className="floating-chat">
        {showWa && (
          <div className="chat-panel">
            <div className="chat-panel-header">
              <span>WhatsApp</span>
              <button
              onClick={() => setShowWa(false)}
              aria-label="Close WhatsApp panel"
              style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}
            >
              ✕
            </button>
            </div>
            <div className="chat-panel-body">
              <div className="wa-note">Will send your message to Ayush safely; he will contact you soon for your query.</div>
              <input
                className="query-input"
                placeholder="What's your WhatsApp number"
                aria-label="WhatsApp number"
                value={waNumber}
                onChange={(e) => setWaNumber(e.target.value)}
              />
              <textarea
                className="query-input"
                rows={3}
                placeholder="Your message"
                aria-label="Your message"
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
              />
              <button className="send-btn" onClick={sendWa} disabled={sending}>
                {sending ? "Sending..." : "Send"}
              </button>
              {status && (
                <div className={`chat-status ${status.type}`} role="status" aria-live="polite">
                  {status.text}
                </div>
              )}
            </div>
          </div>
        )}
        {showChat && (
          <div className="chat-panel">
            <div className="chat-panel-header">
              <span>Chat with Ayush</span>
              <div style={{ display: "flex", gap: 8 }}>
                {selected && (
                  <button
                    onClick={() => setSelected(null)}
                    aria-label="Back to options"
                    style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}
                  >
                    ←
                  </button>
                )}
                <button
                  onClick={() => { setShowChat(false); setSelected(null); }}
                  aria-label="Close chat panel"
                  style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="chat-panel-body">
              {!selected ? (
                options.map((o) => (
                  <button key={o} className="opt-btn" onClick={() => setSelected(o)}>{o}</button>
                ))
              ) : (
                <>
                  <div style={{ color: "#94a3b8", fontSize: 13 }}>{selected}</div>
                  <textarea
                    className="query-input"
                    rows={3}
                    placeholder="Type your query..."
                    aria-label="Your query"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <button className="send-btn" onClick={sendQuery} disabled={sending}>
                    {sending ? "Sending..." : "Send"}
                  </button>
                  {status && (
                    <div className={`chat-status ${status.type}`} role="status" aria-live="polite">
                      {status.text}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
        {showOptions && (
          <>
            <button className="round-btn whatsapp" onClick={() => { setShowWa(true); setShowChat(false); }} aria-label="WhatsApp">
              <svg className="icon-svg" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            </button>
            <button className="round-btn query" onClick={() => { setShowChat(true); setShowWa(false); }} aria-label="Send query">
              <svg className="icon-svg" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" /><path d="M7 9h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z" /></svg>
            </button>
          </>
        )}
        <button className="main-btn" onClick={toggleMain} aria-label="Toggle options">
          <svg className="icon-svg" viewBox="0 0 24 24">
            {showOptions ? (
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            ) : (
              <>
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
                <path d="M7 9h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z" />
              </>
            )}
          </svg>
        </button>
      </div>
    </>
  );
};

export default FloatingChat;
