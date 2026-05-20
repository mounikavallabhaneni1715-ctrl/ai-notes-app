'use client';

import { useState } from 'react';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState('');

  const addNote = () => {
    if (!input.trim()) return;

    const newNote = {
      id: Date.now(),
      text: input
    };

    setNotes([newNote, ...notes]);
    setInput('');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="container">
      <h1 className="heading">AI Notes App</h1>

      <div className="note-form">
        <input
          className="note-input"
          type="text"
          placeholder="Write your note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="add-btn" onClick={addNote}>
          Add Note
        </button>
      </div>

      <div className="notes-grid">
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <p>{note.text}</p>

            <button
              className="delete-btn"
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
