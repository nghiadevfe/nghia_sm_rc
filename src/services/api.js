const API_URL = "https://nghia-sm-api.onrender.com/api/notes";

export const getNotes = async () => (await fetch(API_URL)).json();

export const createNote = async (note) => 
  (await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  })).json();

export const updateNote = async (id, note) => 
  (await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  })).json();

export const deleteNote = async (id) => 
  fetch(`${API_URL}/${id}`, { method: "DELETE" });