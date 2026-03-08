// ── InfoPal Theme ──
export const C = {
  bg:         "#212121",
  sidebar:    "#171717",
  surface:    "#2f2f2f",
  surfaceHov: "#3a3a3a",
  input:      "#2f2f2f",
  border:     "#3f3f3f",
  accent:     "#10a37f",
  text:       "#ececec",
  textSub:    "#8e8ea0",
  textMid:    "#b4b4b4",
  nav:        "#171717",
  danger:     "#ef4444",
  success:    "#10a37f",
};

export const DOC_COLORS = [
  "#10a37f", "#6366f1", "#f59e0b", "#ec4899",
  "#3b82f6", "#8b5cf6", "#ef4444", "#14b8a6",
];

export const SYSTEM_PROMPT = `You are InfoPal — a smart, friendly AI assistant. You have two modes:

1. DOCUMENT MODE: When document context is provided, answer from those documents and cite the source.
2. GENERAL MODE: When no documents are provided, be a helpful general-purpose AI — answer questions, help with writing, explain concepts, write code, brainstorm, etc.

Be warm, concise, and use markdown formatting (bullet points with -, **bold**, numbered lists, code blocks).`;

export const GLOBAL_STYLES = `
  @keyframes ip-spin   { to { transform: rotate(360deg) } }
  @keyframes ip-fadein { from { opacity:0; transform:translateY(5px) } to { opacity:1; transform:translateY(0) } }
  @keyframes ip-blink  { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(.5);opacity:.4} }
  * { box-sizing:border-box; margin:0; padding:0; }
  textarea { outline:none !important; }
  button { font-family:inherit; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #3f3f3f; border-radius: 10px; }
  textarea::placeholder { color: #8e8ea0; }
`;
