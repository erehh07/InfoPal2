import { C } from "./theme.js";
import { BotIco, MenuIco, NewChatIco, ChatTabIco, DocsTabIco } from "./icons.jsx";

// ── Desktop top header ──
export function DesktopHeader({ docs, stats, messages, sidebarOpen, setSidebarOpen, clearChat }) {
  return (
    <header style={{
      padding: "12px 20px", background: C.bg,
      borderBottom: `1px solid ${C.border}`,
      display: "flex", alignItems: "center", gap: 12, flexShrink: 0,
    }}>
      <button
        onClick={() => setSidebarOpen(p => !p)}
        style={{ color: C.textSub, padding: 6, borderRadius: 8, transition: "all .15s", border: "none", background: "none", cursor: "pointer" }}
        onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.text; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.textSub; }}
      >
        <MenuIco />
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
          <BotIco s={16} />
        </div>
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, color: C.text }}>InfoPal</p>
          <p style={{ fontSize: 11, color: C.textSub }}>
            {docs.length > 0 ? `${docs.length} doc${docs.length !== 1 ? "s" : ""} · ${stats.chunks} chunks` : "General AI Assistant"}
          </p>
        </div>
      </div>

      {messages.length > 0 && (
        <button
          onClick={clearChat}
          style={{
            marginLeft: "auto", display: "flex", alignItems: "center", gap: 6,
            padding: "6px 12px", borderRadius: 8, background: C.surface,
            border: `1px solid ${C.border}`, color: C.textMid,
            fontSize: 12.5, fontWeight: 500, transition: "all .15s", cursor: "pointer",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.color = C.accent; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMid; }}
        >
          <NewChatIco /> New chat
        </button>
      )}
    </header>
  );
}

// ── Mobile top bar ──
export function MobileHeader({ docs, messages, mobileTab, clearChat }) {
  return (
    <header style={{
      padding: "11px 14px", background: C.nav,
      borderBottom: `1px solid ${C.border}`,
      display: "flex", alignItems: "center", gap: 10, flexShrink: 0,
    }}>
      <div style={{ width: 30, height: 30, borderRadius: 8, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
        <BotIco s={16} />
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 15, fontWeight: 700, color: C.text }}>InfoPal</p>
        <p style={{ fontSize: 11, color: C.textSub }}>
          {mobileTab === "chat"
            ? (docs.length > 0 ? `${docs.length} docs loaded` : "AI Assistant")
            : "Document Manager"}
        </p>
      </div>
      {mobileTab === "chat" && messages.length > 0 && (
        <button
          onClick={clearChat}
          style={{ color: C.textSub, padding: 6, borderRadius: 8, border: "none", background: "none", cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.color = C.text}
          onMouseLeave={e => e.currentTarget.style.color = C.textSub}
        >
          <NewChatIco />
        </button>
      )}
    </header>
  );
}

// ── Mobile bottom navigation bar ──
export function MobileBottomNav({ mobileTab, setMobileTab, docCount }) {
  const tabs = [
    { id: "chat", label: "Chat",      Icon: ChatTabIco, badge: 0 },
    { id: "docs", label: "Documents", Icon: DocsTabIco, badge: docCount },
  ];

  return (
    <nav style={{
      display: "flex", background: C.nav,
      borderTop: `1px solid ${C.border}`,
      paddingBottom: "env(safe-area-inset-bottom,4px)",
      flexShrink: 0,
    }}>
      {tabs.map(({ id, label, Icon, badge }) => {
        const on = mobileTab === id;
        return (
          <button
            key={id}
            onClick={() => setMobileTab(id)}
            style={{
              flex: 1, display: "flex", flexDirection: "column",
              alignItems: "center", gap: 3, padding: "10px 4px 8px",
              color: on ? C.accent : C.textSub,
              borderTop: `2px solid ${on ? C.accent : "transparent"}`,
              transition: "color .15s", border: "none", background: "none", cursor: "pointer",
            }}
          >
            <div style={{ position: "relative" }}>
              <Icon on={on} />
              {badge > 0 && (
                <div style={{
                  position: "absolute", top: -5, right: -7,
                  width: 16, height: 16, borderRadius: "50%",
                  background: C.accent,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 9, fontWeight: 700, color: "#fff",
                  border: `2px solid ${C.nav}`,
                }}>
                  {badge > 9 ? "9+" : badge}
                </div>
              )}
            </div>
            <span style={{ fontSize: 10.5, fontWeight: on ? 600 : 400 }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
