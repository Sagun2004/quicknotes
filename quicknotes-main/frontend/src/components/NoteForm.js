import { useState } from "react";

const COLORS = [
  { hex: "#fef08a", label: "Yellow"  },
  { hex: "#bbf7d0", label: "Green"   },
  { hex: "#bfdbfe", label: "Blue"    },
  { hex: "#fecaca", label: "Red"     },
  { hex: "#e9d5ff", label: "Purple"  },
  { hex: "#fed7aa", label: "Orange"  },
  { hex: "#f9a8d4", label: "Pink"    },
  { hex: "#ffffff", label: "White"   },
];

export default function NoteForm({ onAdd }) {
  const [title,   setTitle]   = useState("");
  const [content, setContent] = useState("");
  const [color,   setColor]   = useState(COLORS[0].hex);
  const [busy,    setBusy]    = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setBusy(true);
    await onAdd({ title: title.trim(), content: content.trim(), color });
    setTitle("");
    setContent("");
    setColor(COLORS[0].hex);
    setBusy(false);
  }

  return (
    <form className="note-form" onSubmit={handleSubmit} style={{ borderTop: `4px solid ${color}` }}>
      <h2 className="form-heading">✏️ New Note</h2>

      <input
        className="form-input"
        type="text"
        placeholder="Title"
        maxLength={100}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="form-textarea"
        placeholder="Write your note here…"
        rows={4}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <div className="color-picker-row">
        <span className="picker-label">Color:</span>
        {COLORS.map((c) => (
          <button
            key={c.hex}
            type="button"
            className={`color-swatch ${color === c.hex ? "selected" : ""}`}
            style={{ background: c.hex }}
            title={c.label}
            onClick={() => setColor(c.hex)}
          />
        ))}
        <span className="selected-color-name">
          {COLORS.find((c) => c.hex === color)?.label}
        </span>
      </div>

      <button className="add-btn" type="submit" disabled={busy}>
        {busy ? "Adding…" : "+ Add Note"}
      </button>
    </form>
  );
}
