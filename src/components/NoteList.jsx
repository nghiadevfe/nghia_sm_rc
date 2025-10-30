import React from 'react';
import NoteCard from './NoteCard';

function NoteList({ notes, onDelete, onEdit }) {
    return (
        <div className='note-list'>
            {notes.map((note) => (
                <NoteCard 
                    key={note.id}
                    note={note}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
}

export default NoteList;