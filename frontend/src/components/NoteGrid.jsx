import React from 'react';
import NoteCard from './NoteCard';

function NoteGrid({ notes }) {
  if (!notes || notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-20 text-keep-muted">
        <span className="text-6xl mb-4">💡</span>
        <p className="text-lg">Notes you add appear here</p>
      </div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4 max-w-[1400px] mx-auto">
      {notes.map((note) => (
        <div key={note.id} className="break-inside-avoid">
          <NoteCard note={note} />
        </div>
      ))}
    </div>
  );
}

export default NoteGrid;