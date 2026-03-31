import React, { useState, useRef, useEffect } from 'react';
import { noteService } from '../api';

const COLORS = [
  '#202124', '#5c2b29', '#614a19', '#635d19', '#345920', 
  '#16504b', '#2d555e', '#1e3a5f', '#42275e', '#5b2245'
];

function NoteInput({ onNoteAdded }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('#202124'); // Default empty color
  const [showPalette, setShowPalette] = useState(false);
  
  const containerRef = useRef(null);

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      setIsExpanded(false);
      setColor('#202124');
      return;
    }

    const noteData = { title, content, background_color: color === '#202124' ? '#2d2e30' : color };
    
    // Optimistic UI Reset
    setTitle('');
    setContent('');
    setColor('#202124');
    setIsExpanded(false);
    setShowPalette(false);

    try {
      await noteService.createNote(noteData);
      if (onNoteAdded) onNoteAdded();
    } catch (error) {
      console.error("Failed to save note:", error);
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        if (isExpanded) handleSave();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isExpanded, title, content, color]);

  return (
    <div className="flex justify-center py-8 relative z-20 shadow-md">
      <div 
        ref={containerRef}
        style={{ backgroundColor: color === '#202124' ? '#202124' : color }}
        className={`w-full max-w-[600px] border rounded-xl transition-all duration-200 ${
          isExpanded ? 'shadow-2xl border-keep-border' : 'border-[#5f6368] hover:shadow-lg'
        }`}
      >
        {!isExpanded ? (
          // COLLAPSED STATE
          <div 
            className="flex items-center justify-between p-3 px-4 cursor-text"
            onClick={() => setIsExpanded(true)}
          >
            <span className="text-keep-text font-medium tracking-wide">Take a note...</span>
            <div className="flex space-x-4 text-keep-text">
              <button className="hover:bg-white/10 p-2 rounded-full transition-colors">☑️</button>
              <button className="hover:bg-white/10 p-2 rounded-full transition-colors">🖌️</button>
              <button className="hover:bg-white/10 p-2 rounded-full transition-colors">🖼️</button>
            </div>
          </div>
        ) : (
          // EXPANDED STATE
          <div>
            <input
              type="text"
              placeholder="Title"
              className="w-full px-4 pt-4 pb-2 bg-transparent text-lg font-medium outline-none text-keep-text placeholder:text-keep-muted"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Take a note..."
              rows={3}
              className="w-full px-4 py-2 bg-transparent outline-none resize-none text-keep-text placeholder:text-keep-muted text-base font-medium"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              autoFocus
            />
            
            {/* Expanded Action Bar */}
            <div className="flex justify-between items-center p-1 px-3 mt-2">
              <div className="flex space-x-1 text-keep-muted">
                <button 
                  onClick={() => setShowPalette(!showPalette)}
                  className="hover:text-keep-text p-2 hover:bg-white/10 rounded-full transition-colors relative"
                >
                  🎨
                </button>
                <button className="hover:text-keep-text p-2 hover:bg-white/10 rounded-full transition-colors">🖼️</button>
              </div>
              
              <button onClick={handleSave} className="px-6 py-2 text-sm font-medium hover:bg-white/10 rounded-md transition-colors text-keep-text">
                Close
              </button>

              {showPalette && (
                <div className="absolute top-full left-0 mt-2 flex space-x-2 p-2 bg-[#202124] border border-[#5f6368] rounded-lg shadow-2xl z-50">
                  {COLORS.map(c => (
                    <button 
                      key={c}
                      onClick={() => setColor(c)}
                      className="w-8 h-8 rounded-full border-2 border-transparent hover:border-gray-400 transition-all"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default NoteInput;