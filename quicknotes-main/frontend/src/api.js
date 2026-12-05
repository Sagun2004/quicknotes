// Data layer for QuickNotes Board.
// - On localhost: talks to the PHP + MySQL backend (backend/api.php).
// - On the live GitHub Pages demo: notes are stored in the browser (localStorage),
//   because GitHub Pages cannot run PHP or MySQL.

const API_URL = "http://localhost/quicknotes/backend/api.php";
const KEY = "quicknotes-board";

const useBackend =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

export const storageMode = useBackend ? "server" : "browser";

const SAMPLE = [
  { id: 1, title: "Welcome!", content: "This is your QuickNotes board. Add, view, and delete sticky notes!", color: "#fef08a" },
  { id: 2, title: "Meeting Notes", content: "Discuss project timeline and deliverables with the team.", color: "#bbf7d0" },
  { id: 3, title: "Ideas", content: "Build a dark mode toggle and note search feature.", color: "#bfdbfe" },
].map((n) => ({ ...n, created_at: new Date().toISOString() }));

function readLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) {
      localStorage.setItem(KEY, JSON.stringify(SAMPLE));
      return [...SAMPLE];
    }
    return JSON.parse(raw);
  } catch (e) {
    return [...SAMPLE];
  }
}

function writeLocal(notes) {
  try {
    localStorage.setItem(KEY, JSON.stringify(notes));
  } catch (e) {
    /* storage unavailable: notes stay for this session only */
  }
}

export async function getNotes() {
  if (!useBackend) return readLocal();
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch notes.");
  return res.json();
}

export async function createNote(noteData) {
  if (!useBackend) {
    const notes = readLocal();
    const note = {
      id: Date.now(),
      title: noteData.title.trim(),
      content: noteData.content.trim(),
      color: noteData.color,
      created_at: new Date().toISOString(),
    };
    writeLocal([note, ...notes]);
    return note;
  }
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(noteData),
  });
  if (!res.ok) throw new Error("Failed to create note.");
  return res.json();
}

export async function removeNote(id) {
  if (!useBackend) {
    writeLocal(readLocal().filter((n) => n.id !== id));
    return;
  }
  const res = await fetch(API_URL, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
  if (!res.ok) throw new Error("Failed to delete note.");
}
