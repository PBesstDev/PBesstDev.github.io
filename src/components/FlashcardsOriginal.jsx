import { useEffect, useRef, useState } from 'react';
import './FlashcardsOriginal.css';

const STORAGE_KEY = 'flashcards-v1';

// Each entry: { id, subject, question, answer }
function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

const newId = () => crypto.randomUUID();

// Accepts a JSON array, or JSON Lines (one object per line).
function parseImport(text) {
  const trimmed = text.trim();
  let rows;
  if (trimmed.startsWith('[')) {
    rows = JSON.parse(trimmed);
  } else {
    rows = trimmed
      .split('\n')
      .filter((l) => l.trim())
      .map((l) => JSON.parse(l));
  }
  return rows
    .filter((r) => r && r.subject && r.question && r.answer)
    .map((r) => ({
      id: newId(),
      subject: String(r.subject).trim(),
      question: String(r.question),
      answer: String(r.answer),
    }));
}

function download(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function FlashcardsOriginal() {
  const [entries, setEntries] = useState(loadEntries);
  const [form, setForm] = useState({ subject: '', question: '', answer: '' });
  const [selected, setSelected] = useState('');
  const [revealed, setRevealed] = useState({});
  const [message, setMessage] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const subjects = [...new Set(entries.map((e) => e.subject))].sort();
  const cards = entries.filter((e) => e.subject === selected);

  const setField = (k) => (ev) => setForm({ ...form, [k]: ev.target.value });

  function addEntry(ev) {
    ev.preventDefault();
    const subject = form.subject.trim();
    if (!subject || !form.question.trim() || !form.answer.trim()) return;
    setEntries([
      ...entries,
      {
        id: newId(),
        subject,
        question: form.question.trim(),
        answer: form.answer.trim(),
      },
    ]);
    setSelected(subject);
    setForm({ subject, question: '', answer: '' }); // keep subject for quick multi-entry
  }

  function removeEntry(id) {
    const next = entries.filter((e) => e.id !== id);
    setEntries(next);
    if (!next.some((e) => e.subject === selected)) setSelected('');
  }

  function exportJson() {
    const data = entries.map(({ subject, question, answer }) => ({ subject, question, answer }));
    download('flashcards.json', JSON.stringify(data, null, 2), 'application/json');
  }

  function exportJsonl() {
    const lines = entries.map(({ subject, question, answer }) =>
      JSON.stringify({ subject, question, answer })
    );
    download('flashcards.jsonl', lines.join('\n') + '\n', 'application/x-ndjson');
  }

  async function importFile(ev) {
    const file = ev.target.files[0];
    ev.target.value = '';
    if (!file) return;
    try {
      const imported = parseImport(await file.text());
      setEntries([...entries, ...imported]);
      setMessage(`Imported ${imported.length} card${imported.length === 1 ? '' : 's'}.`);
    } catch {
      setMessage(
        'Could not read that file. Use a .json array or a .jsonl file with subject, question, and answer fields.'
      );
    }
  }

  return (
    <div className="fc-orig">
      <div className="fc-app">
        <h1>Flash Cards</h1>
        <p className="sub">Add cards, pick a subject, and study.</p>

        <section>
          <h2>Add a card</h2>
          <form onSubmit={addEntry}>
            <label htmlFor="fc-subject">Subject</label>
            <input
              id="fc-subject"
              list="fc-subject-list"
              value={form.subject}
              onChange={setField('subject')}
              placeholder="e.g. Biology"
            />
            <datalist id="fc-subject-list">
              {subjects.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            <label htmlFor="fc-question">Question</label>
            <textarea id="fc-question" value={form.question} onChange={setField('question')} />
            <label htmlFor="fc-answer">Answer</label>
            <textarea id="fc-answer" value={form.answer} onChange={setField('answer')} />
            <div className="row">
              <button type="submit">Save card</button>
            </div>
          </form>
        </section>

        <section>
          <h2>Study</h2>
          {subjects.length === 0 ? (
            <p className="muted">No cards yet. Add one above or import a file.</p>
          ) : (
            <>
              <label htmlFor="fc-pick">Subject</label>
              <select
                id="fc-pick"
                value={selected}
                onChange={(e) => {
                  setSelected(e.target.value);
                  setRevealed({});
                }}
              >
                <option value="">Select a subject…</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s} ({entries.filter((e) => e.subject === s).length})
                  </option>
                ))}
              </select>
              {cards.map((c) => (
                <div className="fc-card" key={c.id}>
                  <div className="q">{c.question}</div>
                  {revealed[c.id] && <div className="a">{c.answer}</div>}
                  <div className="card-actions">
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => setRevealed({ ...revealed, [c.id]: !revealed[c.id] })}
                    >
                      {revealed[c.id] ? 'Hide answer' : 'Show answer'}
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => removeEntry(c.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </section>

        <section>
          <h2>Import / Export</h2>
          <div className="row">
            <button type="button" onClick={() => fileRef.current.click()}>
              Import .json / .jsonl
            </button>
            <button
              type="button"
              className="secondary"
              onClick={exportJson}
              disabled={!entries.length}
            >
              Export .json
            </button>
            <button
              type="button"
              className="secondary"
              onClick={exportJsonl}
              disabled={!entries.length}
            >
              Export .jsonl
            </button>
          </div>
          <input ref={fileRef} type="file" accept=".json,.jsonl" onChange={importFile} hidden />
          {message && <div className="msg">{message}</div>}
        </section>
      </div>
    </div>
  );
}
