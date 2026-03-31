import React from 'react';

function NoteCard({ note }) {
  // If the note has a theme reference, we'll apply it via a class later. 
  // For now, we strictly use the background_color.
  const cardStyle = {
    backgroundColor: note.background_color || '#2d2e30',
  };

  return (
    <div 
      className="group relative border border-[#5f6368] rounded-xl p-4 hover:shadow-[0_1px_2px_0_rgba(0,0,0,0.3),0_1px_3px_1px_rgba(0,0,0,0.15)] transition-shadow duration-200"
      style={{ backgroundColor: note.background_color === '#2d2e30' ? 'transparent' : note.background_color }}
    >
      {/* Pin Icon (visible on hover) */}
      <button className="absolute top-2 right-2 p-2 opacity-0 group-hover:opacity-100 text-keep-muted hover:text-keep-text transition-opacity rounded-full hover:bg-white/10">
        📌
      </button>

      {note.title && (
        <h3 className="text-lg font-medium text-keep-text mb-2 pr-6">
          {note.title}
        </h3>
      )}
      
      <p className="text-keep-text whitespace-pre-wrap break-words">
        {note.content}
      </p>

      {/* Hidden Action Bar (visible on hover) */}
      <div className="flex space-x-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="text-keep-muted hover:text-keep-text p-1.5 rounded-full hover:bg-white/10 text-sm">🎨</button>
        <button className="text-keep-muted hover:text-keep-text p-1.5 rounded-full hover:bg-white/10 text-sm">🖼️</button>
        <button className="text-keep-muted hover:text-keep-text p-1.5 rounded-full hover:bg-white/10 text-sm ml-auto">🗑️</button>
      </div>
    </div>
  );
}

export default NoteCard;