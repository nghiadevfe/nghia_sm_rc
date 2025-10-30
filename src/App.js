import React, { useState, useEffect } from "react";
import "./App.css";
import NoteForm from "./components/NoteForm.jsx";
import NoteList from "./components/NoteList.jsx";
import { getNotes, createNote, updateNote, deleteNote } from "./services/api.js";

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] =useState(null);

  async function loadNotes() {
    const data = await getNotes();
    setNotes(data);
  }

  async function handleSubmit(note) {
    if (editingNote) {
      await updateNote(editingNote._id, note);
      setEditingNote(null);
    } else {
      await createNote(note);
    }
    loadNotes();
  }

  async function handleDelete(id) {
    await deleteNote(id);
    loadNotes();
  }

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div className="container">
      <h1>Blog Note</h1>
      <NoteForm 
        onSubmit={handleSubmit}
        editingNote={editingNote}
        cancelEdit={() => setEditingNote(null)}
      />
      <NoteList
        notes={notes}
        onDelete={handleDelete}
        onEdit={setEditingNote}
      />
    </div>
  );

}

export default App;