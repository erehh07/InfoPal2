import { C } from "./theme.js";
import { BotIco, NewChatIco } from "./icons.jsx";
import { StatBox, DropZone, DocItem } from "./DocumentPanel.jsx";

export function DesktopSidebar({
  open,
  docs,
  stats,
  uploadStatus,
  dragOver,
  setDragOver,
  processFiles,
  desktopFileRef,
  removeDoc,
  clearChat,
}) {
  return (
    <div style={{
      width: open ? 260 : 0,
      minWidth: open ? 260 : 0,
      background: C.sidebar,
      display: "flex", flexDirection: "column",
      overflow: "hidden",
      transition: "all .3s cubic-bezier(.4,0,.2,1)",
      borderRight: `1px solid ${C.border}`,
      flexShrink: 0,
    }}>
      {open && (
        <>
          {/* Logo + stats */}
          <div style={{ padding: "18px 16px 14px", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: C.accent,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", flexShrink: 0,
              }}>
                <BotIco s={19} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 16, fontWeight: 700, color: C.text, letterSpacing: "-0.01em" }}>InfoPal</p>
                <p style={{ fontSize: 10.5, color: C.textSub }}>AI Assistant</p>
              </div>
              <button
                onClick={clearChat}
                title="New chat"
                style={{ color: C.textSub, padding: 6, borderRadius: 7, transition: "all .15s", border: "none", background: "none", cursor: "pointer" }}
                onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.text; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.textSub; }}
              >
                <NewChatIco />
              </button>
            </div>

            <div style={{ display: "flex", gap: 6 }}>
              <StatBox label="Docs"    val={stats.docs}    col={C.accent} />
              <StatBox label="Chunks"  val={stats.chunks}  col="#6366f1" />
              <StatBox label="Queries" val={stats.queries} col="#f59e0b" />
            </div>
          </div>

          {/* Upload zone */}
          <div style={{ padding: "14px 14px 10px" }}>
            <p style={{
              fontSize: 10.5, fontWeight: 600, color: C.textSub,
              textTransform: "uppercase", letterSpacing: ".09em", marginBottom: 10,
            }}>
              Documents
            </p>
            <DropZone
              refEl={desktopFileRef}
              uploadStatus={uploadStatus}
              dragOver={dragOver}
              setDragOver={setDragOver}
              processFiles={processFiles}
            />
            {uploadStatus?.type === "done" && (
              <div style={{
                marginTop: 8, padding: "7px 10px",
                background: "rgba(16,163,127,.1)",
                border: "1px solid rgba(16,163,127,.25)",
                borderRadius: 8, fontSize: 12, color: C.accent,
              }}>
                {uploadStatus.text}
              </div>
            )}
          </div>

          {/* Doc list */}
          <div style={{ flex: 1, overflowY: "auto", padding: "0 14px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
            {docs.length === 0 ? (
              <p style={{ fontSize: 12, color: C.textSub, textAlign: "center", padding: "20px 0" }}>
                No documents yet
              </p>
            ) : (
              docs.map((doc, idx) => (
                <DocItem key={doc.id} doc={doc} idx={idx} onRemove={removeDoc} />
              ))
            )}
          </div>

          {/* Status bar */}
          <div style={{ padding: "10px 14px", borderTop: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.success, boxShadow: `0 0 5px ${C.success}`, flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: C.textSub }}>Online · Claude Sonnet</span>
          </div>
        </>
      )}
    </div>
  );
}
