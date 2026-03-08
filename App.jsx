import { useState, useRef, useEffect, useCallback } from "react";

import { C, SYSTEM_PROMPT, GLOBAL_STYLES } from "./theme.js";
import { extractText, chunkText, retrieveChunks, uid } from "./utils.js";
import { ChatMessages } from "./ChatMessages.jsx";
import { InputBar } from "./InputBar.jsx";
import { DesktopSidebar } from "./Sidebar.jsx";
import { DesktopHeader, MobileHeader, MobileBottomNav } from "./Header.jsx";
import { MobileDocsTab } from "./DocumentPanel.jsx";

export default function App() {
  const [docs, setDocs]                 = useState([]);
  const [messages, setMessages]         = useState([]);
  const [input, setInput]               = useState("");
  const [loading, setLoading]           = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [dragOver, setDragOver]         = useState(false);
  const [mobileTab, setMobileTab]       = useState("chat");
  const [sidebarOpen, setSidebarOpen]   = useState(true);
  const [isMobile, setIsMobile]         = useState(false);
  const [inputFocused, setInputFocused] = useState(false);

  const fileRef        = useRef(null);   // mobile file input
  const desktopFileRef = useRef(null);   // desktop file input
  const chatEndRef     = useRef(null);
  const textareaRef    = useRef(null);

  // ── Responsive detection ──
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ── Auto-scroll to latest message ──
  useEffect(() => {
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
  }, [messages, loading]);

  // ── Derived stats ──
  const stats = {
    docs:    docs.length,
    chunks:  docs.reduce((a, d) => a + d.chunks.length, 0),
    queries: messages.filter(m => m.role === "user").length,
  };

  // ── Process uploaded files ──
  const processFiles = useCallback(async (files) => {
    const allowed = [".txt", ".md", ".csv", ".pdf", ".doc", ".docx"];
    const list = Array.from(files).filter(f =>
      allowed.includes("." + f.name.split(".").pop().toLowerCase())
    );
    if (!list.length) return;

    const results = [];
    for (const file of list) {
      setUploadStatus({ text: `Processing ${file.name}…`, type: "progress" });
      try {
        const { text, ocrUsed } = await extractText(
          file,
          prog => setUploadStatus({ text: prog, type: "progress" })
        );
        if (text.trim()) {
          results.push({
            id: uid(), name: file.name, size: file.size,
            text, chunks: chunkText(text), ocrUsed,
            uploadedAt: new Date(),
          });
        }
      } catch (e) {
        setUploadStatus({ text: `Failed: ${file.name}`, type: "error" });
        await new Promise(r => setTimeout(r, 1500));
      }
    }

    if (results.length) {
      setDocs(p => [...p, ...results]);
      setUploadStatus({ text: `✓ ${results.length} file${results.length > 1 ? "s" : ""} indexed`, type: "done" });
      const summary = results.map(d =>
        `• **${d.name}** — ${d.chunks.length} chunks${d.ocrUsed ? " (OCR)" : ""}`
      ).join("\n");
      setMessages(p => [...p, {
        id: uid(), role: "assistant",
        content: `📎 **Indexed ${results.length} file${results.length > 1 ? "s" : ""}:**\n${summary}\n\nYou can now ask me anything about ${results.length > 1 ? "these documents" : "this document"}, or just chat normally!`,
        timestamp: new Date(),
      }]);
      if (isMobile) setMobileTab("chat");
    }
    setTimeout(() => setUploadStatus(null), 2500);
  }, [isMobile]);

  const removeDoc  = useCallback(id => setDocs(p => p.filter(d => d.id !== id)), []);
  const clearChat  = useCallback(() => setMessages([]), []);

  // ── Send a chat message ──
  const sendMessage = useCallback(async () => {
    const q = input.trim();
    if (!q || loading) return;

    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setMessages(p => [...p, { id: uid(), role: "user", content: q, timestamp: new Date() }]);
    setLoading(true);

    try {
      const chunks  = retrieveChunks(q, docs);
      const sources = [...new Set(chunks.map(c => c.docName))];
      const ctx     = chunks.length
        ? `\n\n[DOCUMENT CONTEXT]\n${chunks.map(c => `Source: "${c.docName}"\n${c.chunk}`).join("\n\n---\n")}\n[END CONTEXT]\n\n`
        : "";

      const history = messages.slice(-10).map(m => ({ role: m.role, content: m.content }));

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1200,
          system: SYSTEM_PROMPT,
          messages: [...history, { role: "user", content: `${ctx}${q}` }],
        }),
      });

      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "Sorry, I couldn't generate a response.";
      setMessages(p => [...p, {
        id: uid(), role: "assistant", content: text,
        timestamp: new Date(),
        sources: chunks.length ? sources : [],
      }]);
    } catch {
      setMessages(p => [...p, {
        id: uid(), role: "assistant",
        content: "⚠️ Connection error. Please try again.",
        timestamp: new Date(),
      }]);
    }

    setLoading(false);
    textareaRef.current?.focus();
  }, [input, loading, docs, messages]);

  const handleKey = useCallback(e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }, [sendMessage]);

  const handleInputChange = useCallback(e => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px";
  }, []);

  // ── Shared input bar props ──
  const inputBarProps = {
    input, loading, inputFocused, isMobile,
    textareaRef, fileRef, desktopFileRef,
    handleInputChange, handleKey, sendMessage,
    setInputFocused,
  };

  return (
    <div style={{
      display: "flex", height: "100vh",
      background: C.bg,
      fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
      color: C.text, overflow: "hidden",
    }}>
      <style>{GLOBAL_STYLES}</style>

      {isMobile ? (
        /* ══ MOBILE LAYOUT ══ */
        <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%" }}>
          <MobileHeader
            docs={docs} messages={messages}
            mobileTab={mobileTab} clearChat={clearChat}
          />
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {mobileTab === "chat" ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <ChatMessages messages={messages} loading={loading} chatEndRef={chatEndRef} />
                <InputBar {...inputBarProps} />
              </div>
            ) : (
              <MobileDocsTab
                docs={docs} stats={stats}
                uploadStatus={uploadStatus}
                dragOver={dragOver} setDragOver={setDragOver}
                processFiles={processFiles} fileRef={fileRef}
                removeDoc={removeDoc}
              />
            )}
          </div>
          <MobileBottomNav
            mobileTab={mobileTab} setMobileTab={setMobileTab}
            docCount={docs.length}
          />
        </div>
      ) : (
        /* ══ DESKTOP LAYOUT ══ */
        <>
          <DesktopSidebar
            open={sidebarOpen}
            docs={docs} stats={stats}
            uploadStatus={uploadStatus}
            dragOver={dragOver} setDragOver={setDragOver}
            processFiles={processFiles}
            desktopFileRef={desktopFileRef}
            removeDoc={removeDoc}
            clearChat={clearChat}
          />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <DesktopHeader
              docs={docs} stats={stats} messages={messages}
              sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}
              clearChat={clearChat}
            />
            <ChatMessages messages={messages} loading={loading} chatEndRef={chatEndRef} />
            <InputBar {...inputBarProps} />
          </div>
        </>
      )}
    </div>
  );
}
