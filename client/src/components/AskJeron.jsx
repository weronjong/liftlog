import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function AskJeron() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "yo! ask me anything about training, diet, or gym stuff 💪" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: "user", content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("/api/ask", {
        messages: updated.map(m => ({ role: m.role, content: m.content })),
      });
      setMessages([...updated, { role: "assistant", content: res.data.reply }]);
    } catch (err) {
      setMessages([...updated, { role: "assistant", content: "my bad, something went wrong. try again!" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* Chat window */}
      {open && (
        <div style={{
          position: "fixed", bottom: 80, right: 20, width: 320, height: 440,
          background: "#0e0e0e", border: "1px solid #c8f06055", display: "flex",
          flexDirection: "column", zIndex: 1000, boxShadow: "0 0 40px #c8f06022",
          fontFamily: "DM Mono, monospace",
        }}>
          {/* Header */}
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "Bebas Neue", fontSize: 16, letterSpacing: 3, color: "#c8f060" }}>ASK JERON</div>
              <div style={{ fontSize: 9, color: "#444", letterSpacing: 1 }}>GYM Q&A · ALWAYS ONLINE</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "#444", cursor: "pointer", fontSize: 16 }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "80%", padding: "9px 12px", fontSize: 12, lineHeight: 1.6,
                  background: m.role === "user" ? "#c8f060" : "#151515",
                  color: m.role === "user" ? "#0a0a0a" : "#ccc",
                  border: m.role === "user" ? "none" : "1px solid #1e1e1e",
                }}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div style={{ background: "#151515", border: "1px solid #1e1e1e", padding: "9px 14px", fontSize: 12, color: "#555" }}>
                  typing...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ borderTop: "1px solid #1a1a1a", display: "flex" }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="ask anything..."
              style={{
                flex: 1, background: "#111", border: "none", color: "#e8e2d0",
                padding: "12px 14px", fontSize: 12, fontFamily: "DM Mono", outline: "none",
              }}
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              style={{
                background: input.trim() ? "#c8f060" : "#1a1a1a", border: "none",
                color: input.trim() ? "#0a0a0a" : "#333", padding: "0 16px",
                cursor: input.trim() ? "pointer" : "default", fontSize: 14,
                transition: "all 0.2s",
              }}
            >→</button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed", bottom: 20, right: 20, width: 52, height: 52,
          borderRadius: "50%", background: "#c8f060", border: "none", cursor: "pointer",
          fontSize: 22, zIndex: 1000, boxShadow: "0 0 20px #c8f06055",
          transition: "transform 0.2s",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
        }}
        title="Ask Jeron"
      >
        {open ? "✕" : "💬"}
      </button>
    </>
  );
}
