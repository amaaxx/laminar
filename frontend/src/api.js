import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
});

export const noteService = {
  // Fetch all notes for the main grid
  getNotes: async () => {
    const response = await api.get('/notes/');
    return response.data;
  },
  
  // Create a new note
  createNote: async (noteData) => {
    const response = await api.post('/notes/', noteData);
    return response.data;
  },

  // We'll add update and delete here later
};

export default api;