import { useEffect, useState } from 'react';
import './App.css';
import { fetchNotes, createNote, deleteNote } from './api';

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchNotes()
      .then((data) => {
        if (mounted) setNotes(data);
      })
      .catch(() => {
        if (mounted) setError('Failed to load notes');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  async function onAdd(e) {
    e.preventDefault();
    setError('');
    const trimmed = text.trim();
    if (!trimmed) {
      setError('Note cannot be empty');
      return;
    }
    try {
      setSubmitting(true);
      const created = await createNote(trimmed);
      setNotes((prev) => [created, ...prev]);
      setText('');
    } catch (err) {
      setError(err.message || 'Failed to add note');
    } finally {
      setSubmitting(false);
    }
  }

  async function onDelete(id) {
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (_err) {
      setError('Failed to delete note');
    }
  }

  return (
    <div className="App" style={{ maxWidth: 600, margin: '0 auto', padding: 16 }}>
      <h1>Notes</h1>
      <form onSubmit={onAdd} style={{ display: 'flex', gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
          aria-label="Note text"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" disabled={submitting}>Add</button>
      </form>
      {error && (
        <div role="alert" style={{ color: 'crimson', marginTop: 8 }}>{error}</div>
      )}
      {loading ? (
        <div style={{ marginTop: 24 }}>
          <Spinner />
        </div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
          {notes.map((n) => (
            <li key={n._id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #eee' }}>
              <div style={{ flex: 1 }}>{n.text}</div>
              <button onClick={() => onDelete(n._id)} aria-label={`Delete note ${n.text}`}>
                Delete
              </button>
            </li>
          ))}
          {!notes.length && <li>No notes yet.</li>}
        </ul>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <div className="spinner" aria-label="loading" style={{ display: 'inline-block', width: 24, height: 24, border: '3px solid #ddd', borderTopColor: '#09f', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
  );
}

export default App;
