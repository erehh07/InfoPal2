# InfoPal2

InfoPal is an AI assistant with document-aware chat: upload files, and it answers questions using retrieval-augmented generation (RAG) over their content — or just chat with it directly for general help.

## Features

- Chat interface with streaming-style responses and markdown rendering
- Upload documents (`.txt`, `.md`, `.csv`, `.pdf`, `.doc`, `.docx`) and ask questions about them
- Client-side text extraction and chunking, with simple retrieval to ground answers in the uploaded content
- General-purpose mode when no documents are attached
- Responsive layout with a desktop sidebar and a dedicated mobile view (bottom nav, mobile docs tab)
- Drag-and-drop file upload

## Project structure

```
App.jsx              # Root component — state, file processing, layout switch
ChatMessages.jsx      # Message list rendering
DocumentPanel.jsx     # Mobile document management tab
Header.jsx            # Desktop header + mobile header/bottom nav
InputBar.jsx          # Chat input
Sidebar.jsx           # Desktop sidebar
Markdown.jsx          # Markdown renderer for assistant replies
icons.jsx             # Inline SVG icon set
theme.js              # Colors, system prompt, global styles
utils.js              # Text extraction, chunking, retrieval, helpers
index.jsx             # Entry point
```

## Tech stack

- React (hooks-based, no external state library)
- PDF.js (loaded lazily) for PDF text extraction

This is the second, more complete iteration of the original InfoPal prototype, split into proper components with a responsive layout.
