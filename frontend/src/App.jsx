import React, { useState, useEffect } from 'react';
import NoteInput from './components/NoteInput';
import NoteGrid from './components/NoteGrid';
import { noteService } from './api';

function App() {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch notes from the backend
  const fetchNotes = async () => {
    try {
      const data = await noteService.getNotes();
      // Sort so newest notes appear at the top
      setNotes(data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Run once when the app loads
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-keep-bg text-keep-text font-sans selection:bg-white/20">
      {/* Header */}
      <header className="flex items-center justify-between p-2 px-6 border-b border-keep-border sticky top-0 bg-keep-bg z-30">
        <div className="flex items-center space-x-2 w-64">
          <button className="p-3 hover:bg-white/10 rounded-full transition-colors">
            <svg focusable="false" viewBox="0 0 24 24" className="fill-current text-keep-text w-6 h-6"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path></svg>
          </button>
          <div className="w-10 h-10 bg-yellow-400 rounded-md flex items-center justify-center mr-2">
            <span className="text-white font-bold text-xl">💡</span>
          </div>
          <h1 className="text-[22px] text-keep-text font-medium tracking-tight">Laminar</h1>
        </div>
        
        {/* The Keep-style Search Bar */}
        <div className="flex-1 max-w-[720px]">
          <div className="flex items-center bg-[#525355] rounded-lg p-2 px-4 focus-within:bg-white focus-within:text-black transition-colors shadow-sm">
            <svg focusable="false" viewBox="0 0 24 24" className="fill-current w-6 h-6 mr-3 opacity-70"><path d="M20.49,19l-5.73-5.73C15.53,12.2,16,10.91,16,9.5C16,5.91,13.09,3,9.5,3S3,5.91,3,9.5C3,13.09,5.91,16,9.5,16 c1.41,0,2.7-0.47,3.77-1.24L19,20.49L20.49,19z M5,9.5C5,7.01,7.01,5,9.5,5S14,7.01,14,9.5S11.99,14,9.5,14S5,11.99,5,9.5z"></path></svg>
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-transparent outline-none placeholder:text-gray-300 focus:placeholder:text-gray-500 text-base"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2 w-64 justify-end">
          <button className="p-3 hover:bg-white/10 rounded-full text-keep-text">⚙️</button>
          <div className="w-8 h-8 rounded-full bg-blue-500 ml-2"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto px-4 pb-12">
        <NoteInput onNoteAdded={fetchNotes} />
        
        {isLoading ? (
          <div className="text-center mt-10 text-keep-muted">Loading notes...</div>
        ) : (
          <NoteGrid notes={notes} />
        )}
      </main>
    </div>
  );
}

export default App;