import React, { useState, useEffect } from "react";

function NoteForm({ onSubmit, editingNote, cancelEdit }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if(editingNote) {
            setTitle(editingNote.title);
            setContent(editingNote.content);
        } else {
            setTitle("");
            setContent("");
        }
    }, [editingNote]);

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit({ title, content });
    }

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
            />
            <div className="form-actions">
                <button type="submit">{editingNote ? "Update" : "Add"} Note</button>
                {editingNote && (
                    <button type="button" onClick={cancelEdit} className="cancel">
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default NoteForm;