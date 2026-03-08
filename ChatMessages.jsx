import { C } from "./theme.js";
import { BotIco, FileIco } from "./icons.jsx";
import { MsgBody } from "./Markdown.jsx";
import { fmtTime } from "./utils.js";

// ── Welcome screen shown when no messages yet ──
export function WelcomeScreen() {
  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "32px 24px", gap: 24,
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: 20,
        background: C.surface, border: `1px solid ${C.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: C.accent,
      }}>
        <BotIco s={32} />
      </div>

      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: C.text, marginBottom: 10, letterSpacing: "-0.02em" }}>
          Welcome to InfoPal
        </h1>
        <p style={{ fontSize: 15, color: C.textSub, lineHeight: 1.7 }}>
          Your AI assistant for anything. Chat freely or upload documents —
          I'll answer from them with scanned PDF support via OCR.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxWidth: 420, width: "100%" }}>
        {[
          ["💬", "Ask me anything"],
          ["📄", "Upload documents"],
          ["🔍", "Scanned PDF + OCR"],
          ["✍️", "Help with writing"],
        ].map(([icon, text], i) => (
          <div key={i} style={{
            background: C.surface, border: `1px solid ${C.border}`,
            borderRadius: 12, padding: "13px 14px",
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <span style={{ fontSize: 19 }}>{icon}</span>
            <span style={{ fontSize: 13, color: C.textMid, fontWeight: 500 }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Animated typing indicator ──
export function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 20 }}>
      <div style={{
        width: 30, height: 30, borderRadius: 8, background: C.accent,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff", flexShrink: 0,
      }}>
        <BotIco s={16} />
      </div>
      <div style={{ paddingTop: 10, display: "flex", gap: 5 }}>
        {[0, 1, 2].map(j => (
          <div key={j} style={{
            width: 7, height: 7, borderRadius: "50%", background: C.textSub,
            animation: `ip-blink 1.3s ease infinite`,
            animationDelay: `${j * 0.22}s`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ── Single message bubble ──
export function MessageBubble({ msg }) {
  if (msg.role === "user") {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <div style={{
          maxWidth: "80%", display: "flex",
          flexDirection: "column", alignItems: "flex-end", gap: 4,
        }}>
          <div style={{
            background: C.surface, border: `1px solid ${C.border}`,
            borderRadius: "18px 4px 18px 18px", padding: "10px 15px",
          }}>
            <MsgBody text={msg.content} />
          </div>
          <span style={{ fontSize: 10.5, color: C.textSub }}>{fmtTime(msg.timestamp)}</span>
        </div>
      </div>
    );
  }

  // Assistant message
  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 20, alignItems: "flex-start" }}>
      <div style={{
        width: 30, height: 30, borderRadius: 8, background: C.accent,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff", flexShrink: 0, marginTop: 2,
      }}>
        <BotIco s={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>InfoPal</span>
          <span style={{ fontSize: 10.5, color: C.textSub }}>{fmtTime(msg.timestamp)}</span>
        </div>
        <MsgBody text={msg.content} />
        {msg.sources?.length > 0 && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
            {msg.sources.map((s, j) => (
              <span key={j} style={{
                fontSize: 11, color: C.accent,
                background: "rgba(16,163,127,.12)",
                border: "1px solid rgba(16,163,127,.25)",
                borderRadius: 20, padding: "2px 10px",
                display: "flex", alignItems: "center", gap: 5, fontWeight: 500,
              }}>
                <FileIco s={11} /> {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Scrollable messages container ──
export function ChatMessages({ messages, loading, chatEndRef }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "0 0 8px" }}>
      {messages.length === 0 ? (
        <WelcomeScreen />
      ) : (
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "20px 16px 0" }}>
          {messages.map(msg => <MessageBubble key={msg.id} msg={msg} />)}
          {loading && <TypingDots />}
          <div ref={chatEndRef} />
        </div>
      )}
    </div>
  );
}
