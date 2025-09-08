import React, { useEffect, useState } from "react";
import { Plus, Search, Edit3, Trash2, Save, X, FileText } from "lucide-react";
import axios from "axios";

function Home() {
  // Mock data for demonstration - replace with your axios calls
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newNote, setNewNote] = useState({ title: "", content: "" });
  const [editNote, setEditNote] = useState({ title: "", content: "" });

  const API_URL = "http://localhost:5000/api/notes"; // your backend API

  // 🔹 Fetch notes from backend
  const fetchNotes = async () => {
    try {
      const res = await axios.get(API_URL);
      // latest first
      setNotes(
        res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      );
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  useEffect(() => {
    fetchNotes(); // fetch notes on mount
  }, []);

  // 🔹 Add note
  const addNote = async () => {
    if (!newNote.title.trim() || !newNote.content.trim()) return;
    try {
      const res = await axios.post(API_URL, newNote);
      setNotes((prev) => [res.data, ...prev]); // add new note on top
      setNewNote({ title: "", content: "" });
      setIsCreating(false);
    } catch (err) {
      console.error("Error adding note:", err);
    }
  };

  // 🔹 Update note
  const updateNote = async (id) => {
    if (!editNote.title.trim() || !editNote.content.trim()) return;
    try {
      const res = await axios.put(`${API_URL}/${id}`, editNote);
      setNotes((prev) =>
        prev.map((note) => (note._id === id ? res.data : note))
      );
      setEditingId(null);
      setEditNote({ title: "", content: "" });
    } catch (err) {
      console.error("Error updating note:", err);
    }
  };

  // 🔹 Delete note
  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  // Filter notes
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(); // default locale
    // Or custom formatting:
    // return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  // Start editing a note
  const startEdit = (note) => {
    setEditingId(note._id);
    setEditNote({ title: note.title, content: note.content });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditNote({ title: "", content: "" });
  };

  return (
    <div className="flex-1 min-h-full bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <FileText className="text-indigo-400" size={36} />
            My Notes
          </h1>
          <p className="text-gray-400">Organize your thoughts and ideas</p>
        </div>

        {/* Search and Add Button */}
        <div className="flex gap-4 mb-8">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-100 placeholder-gray-400"
            />
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Plus size={20} />
            Add Note
          </button>
        </div>

        {/* Create Note Form */}
        {isCreating && (
          <div className="mb-6 p-6 bg-gray-800 rounded-2xl shadow-xl border border-gray-700 animate-in slide-in-from-top duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">
                Create New Note
              </h3>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setNewNote({ title: "", content: "" });
                }}
                className="p-1 hover:bg-gray-700 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Note title..."
                value={newNote.title}
                onChange={(e) =>
                  setNewNote((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg font-medium text-gray-100 placeholder-gray-400"
                autoFocus
              />
              <textarea
                placeholder="Write your note here..."
                value={newNote.content}
                onChange={(e) =>
                  setNewNote((prev) => ({ ...prev, content: e.target.value }))
                }
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-32 text-gray-100 placeholder-gray-400"
              />
              <div className="flex justify-end">
                <button
                  onClick={addNote}
                  disabled={!newNote.title.trim() || !newNote.content.trim()}
                  className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 flex items-center gap-2 disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  <Save size={18} />
                  Save Note
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notes Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <FileText size={64} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-400 text-lg">
                {searchTerm
                  ? "No notes found matching your search"
                  : "No notes yet. Create your first note!"}
              </p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                key={note._id}
                className="bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 border border-gray-700 overflow-hidden group hover:scale-[1.02]"
              >
                {editingId === note._id ? (
                  // Edit Mode
                  <div className="p-6">
                    <input
                      type="text"
                      value={editNote.title}
                      onChange={(e) =>
                        setEditNote((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold text-lg mb-3 text-gray-100"
                      autoFocus
                    />
                    <textarea
                      value={editNote.content}
                      onChange={(e) =>
                        setEditNote((prev) => ({
                          ...prev,
                          content: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-24 mb-4 text-gray-100"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={cancelEdit}
                        className="px-3 py-2 text-gray-400 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-1"
                      >
                        <X size={16} />
                        Cancel
                      </button>
                      <button
                        onClick={() => updateNote(note._id)}
                        disabled={
                          !editNote.title.trim() || !editNote.content.trim()
                        }
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1 disabled:bg-gray-600"
                      >
                        <Save size={16} />
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-lg text-white line-clamp-2 flex-1">
                        {note.title}
                      </h3>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                        <button
                          onClick={() => startEdit(note)}
                          className="p-2 text-gray-400 hover:text-indigo-400 hover:bg-gray-700 rounded-lg transition-all"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => deleteNote(note._id)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-700 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3 whitespace-pre-wrap">
                      {note.content}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(note.createdAt)}
                    </p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
