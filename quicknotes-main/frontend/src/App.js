import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import { getNotes, createNote, removeNote, storageMode } from "./api";
import "./App.css";

export default function App() {
  const [notes, setNotes]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [search, setSearch]     = useState("");
  const [filterColor, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  // ── Fetch all notes on mount ─────────────────────────────────────────────
  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  async function fetchNotes() {
    try {
      setLoading(true);
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ── Create a new note ────────────────────────────────────────────────────
  async function handleAddNote(noteData) {
    try {
      const newNote = await createNote(noteData);
      setNotes((prev) => [newNote, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  }

  // ── Delete a note ────────────────────────────────────────────────────────
  async function handleDeleteNote(id) {
    try {
      await removeNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  // ── Filtered notes ───────────────────────────────────────────────────────
  const visibleNotes = notes.filter((n) => {
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase());
    const matchColor =
      filterColor === "all" || n.color === filterColor;
    return matchSearch && matchColor;
  });

  const uniqueColors = [...new Set(notes.map((n) => n.color))];

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header className="header">
        <div className="header-left">
          <span className="logo-icon">📌</span>
          <h1 className="logo-text">QuickNotes</h1>
        </div>
        <div className="header-right">
          <span className="note-count">{notes.length} note{notes.length !== 1 ? "s" : ""}</span>
          <button
            className="dark-toggle"
            onClick={() => setDarkMode((d) => !d)}
            title="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <main className="main">
        {/* ── Note Form ───────────────────────────────────────────────── */}
        <NoteForm onAdd={handleAddNote} />

        {/* ── Search & Filter ─────────────────────────────────────────── */}
        <div className="toolbar">
          <input
            className="search-input"
            type="text"
            placeholder="🔍  Search notes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="color-filters">
            <button
              className={`filter-btn ${filterColor === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >All</button>
            {uniqueColors.map((c) => (
              <button
                key={c}
                className={`filter-dot ${filterColor === c ? "active" : ""}`}
                style={{ background: c }}
                onClick={() => setFilter(filterColor === c ? "all" : c)}
                title={c}
              />
            ))}
          </div>
        </div>

        {/* ── Error Banner ────────────────────────────────────────────── */}
        {error && (
          <div className="error-banner">
            ⚠️ {error}
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}

        {/* ── Notes Grid ──────────────────────────────────────────────── */}
        {loading ? (
          <div className="loading">
            <span className="spinner" />
            Loading your notes…
          </div>
        ) : visibleNotes.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🗒️</span>
            <p>{search || filterColor !== "all" ? "No notes match your filter." : "No notes yet — add your first one above!"}</p>
          </div>
        ) : (
          <div className="notes-grid">
            {visibleNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        INTERNBOOT · Web Development Programme · 2026
        {storageMode === "browser" && <div>Demo mode: notes are saved in this browser only.</div>}
      </footer>
    </div>
  );
}
