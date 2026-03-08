import { C } from "./theme.js";

// ── Inline markdown: **bold**, `code`, *italic* ──
export function InlineText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**"))
          return <strong key={i} style={{ fontWeight: 700 }}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("`") && p.endsWith("`"))
          return (
            <code key={i} style={{
              background: "#1a1a1a", borderRadius: 4, padding: "1px 6px",
              fontSize: 12.5, fontFamily: "monospace", color: "#e2e8f0",
            }}>
              {p.slice(1, -1)}
            </code>
          );
        if (p.startsWith("*") && p.endsWith("*"))
          return <em key={i}>{p.slice(1, -1)}</em>;
        return p;
      })}
    </>
  );
}

// ── Full markdown block renderer ──
export function MsgBody({ text }) {
  const lines = text.split("\n");
  const elems = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Empty line → spacer
    if (!line.trim()) {
      elems.push(<div key={`sp${i}`} style={{ height: 6 }} />);
      i++; continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      elems.push(
        <ol key={`ol${i}`} style={{ paddingLeft: 20, margin: "4px 0", display: "flex", flexDirection: "column", gap: 3 }}>
          {items.map((it, j) => (
            <li key={j} style={{ fontSize: 14, lineHeight: 1.65, color: C.text }}>
              <InlineText text={it} />
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Bullet list
    if (/^[-•*]\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-•*]\s/.test(lines[i])) {
        items.push(lines[i].replace(/^[-•*]\s/, ""));
        i++;
      }
      elems.push(
        <ul key={`ul${i}`} style={{ paddingLeft: 18, margin: "4px 0", display: "flex", flexDirection: "column", gap: 3 }}>
          {items.map((it, j) => (
            <li key={j} style={{ fontSize: 14, lineHeight: 1.65, color: C.text, listStyleType: "disc" }}>
              <InlineText text={it} />
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Headings
    if (/^#{1,3}\s/.test(line)) {
      const level = (line.match(/^#+/) || [""])[0].length;
      const txt = line.replace(/^#+\s/, "");
      const sz = level === 1 ? 18 : level === 2 ? 16 : 14.5;
      elems.push(
        <p key={`h${i}`} style={{ fontSize: sz, fontWeight: 700, color: C.text, margin: "10px 0 4px" }}>
          <InlineText text={txt} />
        </p>
      );
      i++; continue;
    }

    // Code block
    if (line.startsWith("```")) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elems.push(
        <div key={`cb${i}`} style={{ margin: "8px 0", borderRadius: 8, overflow: "hidden", background: "#1a1a1a", border: `1px solid ${C.border}` }}>
          <pre style={{ padding: "12px 14px", margin: 0, overflowX: "auto", fontSize: 13, lineHeight: 1.6, color: "#e2e8f0", fontFamily: "monospace" }}>
            {codeLines.join("\n")}
          </pre>
        </div>
      );
      i++; continue;
    }

    // Normal paragraph
    elems.push(
      <p key={`p${i}`} style={{ fontSize: 14, lineHeight: 1.7, color: C.text, margin: "1px 0" }}>
        <InlineText text={line} />
      </p>
    );
    i++;
  }

  return <div>{elems}</div>;
}
