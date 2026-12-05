import { useState } from "react";

export default function NoteCard({ note, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  const [confirm,  setConfirm]  = useState(false);

  async function handleDelete() {
    if (!confirm) { setConfirm(true); return; }
    setDeleting(true);
    await onDelete(note.id);
  }

  // Determine text color based on bg brightness
  function isDark(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 < 128;
  }
  const textClass = isDark(note.color) ? "light-text" : "";

  const date = note.created_at
    ? new Date(note.created_at).toLocaleDateString("en-IN", {
        day: "numeric", month: "short", year: "numeric",
      })
    : null;

  return (
    <article
      className={`note-card ${textClass} ${deleting ? "removing" : ""}`}
      style={{ background: note.color }}
    >
      <div className="card-header">
        <h3 className="card-title">{note.title}</h3>
        <button
          className={`delete-btn ${confirm ? "confirm" : ""}`}
          onClick={handleDelete}
          disabled={deleting}
          title={confirm ? "Click again to confirm delete" : "Delete note"}
        >
          {confirm ? "✓?" : "✕"}
        </button>
      </div>

      <p className="card-content">{note.content}</p>

      {date && <span className="card-date">{date}</span>}

      {confirm && (
        <div className="confirm-hint" onClick={() => setConfirm(false)}>
          Click ✓? to confirm · click here to cancel
        </div>
      )}
    </article>
  );
}
