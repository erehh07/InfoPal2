import { C, DOC_COLORS } from "./theme.js";
import { FileIco, TrashIco, UploadIco, SpinIco } from "./icons.jsx";
import { fmtSize } from "./utils.js";

// ── Stat counter box ──
export function StatBox({ label, val, col }) {
  return (
    <div style={{
      flex: 1, background: C.surface, borderRadius: 8,
      padding: "8px 4px", textAlign: "center",
      border: `1px solid ${C.border}`,
    }}>
      <div style={{ fontSize: 17, fontWeight: 700, color: col }}>{val}</div>
      <div style={{
        fontSize: 9.5, color: C.textSub, marginTop: 2,
        textTransform: "uppercase", letterSpacing: ".07em",
      }}>
        {label}
      </div>
    </div>
  );
}

// ── Drag-and-drop upload zone ──
export function DropZone({ refEl, uploadStatus, dragOver, setDragOver, processFiles }) {
  return (
    <div
      onDrop={e => { e.preventDefault(); setDragOver(false); processFiles(e.dataTransfer.files); }}
      onDragOver={e => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onClick={() => refEl.current?.click()}
      style={{
        border: `2px dashed ${dragOver ? C.accent : C.border}`,
        borderRadius: 12, padding: "20px 16px", textAlign: "center",
        background: dragOver ? "rgba(16,163,127,.06)" : C.surface,
        cursor: "pointer", transition: "all .2s",
      }}
    >
      <input
        ref={refEl} type="file" multiple
        accept=".txt,.md,.csv,.pdf,.doc,.docx"
        style={{ display: "none" }}
        onChange={e => processFiles(e.target.files)}
      />

      {uploadStatus?.type === "progress" ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <SpinIco s={26} />
          <p style={{ fontSize: 12.5, color: C.accent, fontWeight: 500 }}>{uploadStatus.text}</p>
        </div>
      ) : (
        <>
          <div style={{ color: dragOver ? C.accent : C.textSub, marginBottom: 8 }}>
            <UploadIco />
          </div>
          <p style={{ fontSize: 13.5, fontWeight: 600, color: dragOver ? C.accent : C.textMid, marginBottom: 4 }}>
            {dragOver ? "Drop to upload!" : "Drop files or click"}
          </p>
          <p style={{ fontSize: 11.5, color: C.textSub }}>PDF · DOCX · TXT · MD</p>
          <p style={{ fontSize: 11, color: C.textSub, marginTop: 3 }}>
            Scanned PDFs supported via OCR
          </p>
        </>
      )}
    </div>
  );
}

// ── Single document row ──
export function DocItem({ doc, idx, onRemove }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      background: C.surface, border: `1px solid ${C.border}`,
      borderLeft: `3px solid ${DOC_COLORS[idx % DOC_COLORS.length]}`,
      borderRadius: 10, padding: "10px 12px",
    }}>
      <div style={{ color: DOC_COLORS[idx % DOC_COLORS.length], flexShrink: 0 }}>
        <FileIco s={15} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: 12.5, fontWeight: 500, color: C.text,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {doc.name}
        </p>
        <p style={{ fontSize: 11, color: C.textSub, marginTop: 2 }}>
          {doc.chunks.length} chunks · {fmtSize(doc.size)}{doc.ocrUsed ? " · OCR" : ""}
        </p>
      </div>
      <button
        onClick={() => onRemove(doc.id)}
        style={{
          color: C.textSub, padding: 4, borderRadius: 6,
          transition: "color .15s", flexShrink: 0,
          border: "none", background: "none", cursor: "pointer",
        }}
        onMouseEnter={e => e.currentTarget.style.color = C.danger}
        onMouseLeave={e => e.currentTarget.style.color = C.textSub}
      >
        <TrashIco />
      </button>
    </div>
  );
}

// ── Mobile documents tab ──
export function MobileDocsTab({ docs, stats, uploadStatus, dragOver, setDragOver, processFiles, fileRef, removeDoc }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
      {/* Stats */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <StatBox label="Docs"    val={stats.docs}    col={C.accent} />
        <StatBox label="Chunks"  val={stats.chunks}  col="#6366f1" />
        <StatBox label="Queries" val={stats.queries} col="#f59e0b" />
      </div>

      <DropZone
        refEl={fileRef}
        uploadStatus={uploadStatus}
        dragOver={dragOver}
        setDragOver={setDragOver}
        processFiles={processFiles}
      />

      {uploadStatus?.type === "done" && (
        <div style={{
          marginTop: 10, padding: "8px 12px",
          background: "rgba(16,163,127,.1)",
          border: "1px solid rgba(16,163,127,.25)",
          borderRadius: 8, fontSize: 12.5, color: C.accent,
        }}>
          {uploadStatus.text}
        </div>
      )}

      {docs.length > 0 ? (
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          <p style={{
            fontSize: 11, fontWeight: 600, color: C.textSub,
            textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 4,
          }}>
            Indexed Files
          </p>
          {docs.map((doc, idx) => (
            <DocItem key={doc.id} doc={doc} idx={idx} onRemove={removeDoc} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "32px 0", color: C.textSub }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>📭</div>
          <p style={{ fontSize: 14, fontWeight: 500, color: C.textMid }}>No documents yet</p>
          <p style={{ fontSize: 12.5, marginTop: 5, lineHeight: 1.6 }}>
            Upload files above.<br />Scanned PDFs supported via OCR.
          </p>
        </div>
      )}
    </div>
  );
}
