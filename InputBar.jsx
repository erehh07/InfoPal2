import { C } from "./theme.js";
import { PlusIco, SendIco, SpinIco } from "./icons.jsx";

export function InputBar({
  input,
  loading,
  inputFocused,
  isMobile,
  textareaRef,
  fileRef,
  desktopFileRef,
  handleInputChange,
  handleKey,
  sendMessage,
  setInputFocused,
}) {
  return (
    <div style={{
      padding: isMobile ? "10px 12px" : "12px 20px 18px",
      background: C.bg,
      flexShrink: 0,
    }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 8,
          background: C.input,
          border: `1px solid ${inputFocused ? C.accent : C.border}`,
          borderRadius: 14, padding: "10px 10px 10px 14px",
          boxShadow: inputFocused ? `0 0 0 2px rgba(16,163,127,.18)` : "0 2px 8px rgba(0,0,0,.2)",
          transition: "border-color .2s, box-shadow .2s",
        }}>
          {/* Attach file button */}
          <button
            onClick={() => (isMobile ? fileRef : desktopFileRef).current?.click()}
            title="Attach file"
            style={{
              color: C.textSub, padding: "4px 2px", transition: "color .15s",
              flexShrink: 0, display: "flex", alignItems: "center",
              border: "none", background: "none", cursor: "pointer",
            }}
            onMouseEnter={e => e.currentTarget.style.color = C.accent}
            onMouseLeave={e => e.currentTarget.style.color = C.textSub}
          >
            <PlusIco />
          </button>

          {/* Message textarea */}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKey}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
            placeholder="Message InfoPal…"
            rows={1}
            style={{
              flex: 1, background: "transparent", color: C.text,
              fontSize: 14.5, resize: "none", border: "none", outline: "none",
              lineHeight: 1.55, fontFamily: "inherit", padding: 0,
              minHeight: 26, maxHeight: 140,
            }}
          />

          {/* Send button */}
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: input.trim() && !loading ? C.accent : C.surfaceHov,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: input.trim() && !loading ? "#fff" : C.textSub,
              transition: "all .2s", border: "none",
              cursor: input.trim() && !loading ? "pointer" : "default",
            }}
          >
            {loading ? <SpinIco s={16} c="#fff" /> : <SendIco />}
          </button>
        </div>

        {!isMobile && (
          <p style={{ fontSize: 11, color: C.textSub, marginTop: 7, textAlign: "center" }}>
            ↵ Send · Shift+↵ New line · + to attach files
          </p>
        )}
      </div>
    </div>
  );
}
