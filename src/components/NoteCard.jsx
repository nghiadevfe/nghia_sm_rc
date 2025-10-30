import React from 'react';
import './NoteCard.css';

function NoteCard({ note, onDelete, onEdit }) {
    return (
        <div className='note-card'>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div className='actions'>
                <button onClick={() => onEdit(note)}>Edit</button>
                <button onClick={() => onDelete(note._id)}>Delete</button>
            </div>
        </div>
    );
}

export default NoteCard;