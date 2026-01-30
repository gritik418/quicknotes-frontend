"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/hooks/use-auth";
import { api } from "@/lib/api";
import { Note } from "@/types";
import { Navbar } from "@/components/navbar";
import { NoteCard } from "@/components/note-card";
import { NoteModal } from "@/components/note-modal";
import { CreateNoteInput } from "@/schemas/note.schema";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Filter, Loader2, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";

export default function HomePage() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isNoteSubmitting, setIsNoteSubmitting] = useState(false);

  const fetchNotes = async () => {
    try {
      const response = await api.get("/note");
      if (response.data.success) {
        setNotes(response.data.notes);
      }
    } catch (error: any) {
      toast.error("Failed to fetch notes");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  const filteredNotes = useMemo(() => {
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

  const handleCreateNote = async (data: CreateNoteInput) => {
    setIsNoteSubmitting(true);
    try {
      const response = await api.post("/note", data);
      if (response.data.success) {
        toast.success("Note created!");
        fetchNotes();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create note");
    } finally {
      setIsNoteSubmitting(false);
    }
  };

  const handleUpdateNote = async (data: CreateNoteInput) => {
    if (!editingNote) return;
    setIsNoteSubmitting(true);
    try {
      const response = await api.patch(`/note/${editingNote._id}`, data);
      if (response.data.success) {
        toast.success("Note updated!");
        fetchNotes();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update note");
    } finally {
      setIsNoteSubmitting(false);
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      const response = await api.delete(`/note/${id}`);
      if (response.data.success) {
        toast.success("Note deleted");
        setNotes(notes.filter((n) => n._id !== id));
      }
    } catch (error: any) {
      toast.error("Failed to delete note");
    }
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  if (isAuthLoading) return null;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FDFDFF] dark:bg-[#020617] transition-colors duration-500 pb-24">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
              My <span className="text-indigo-600 dark:text-indigo-400">Library</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              You have {notes.length} notes in your collection
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3"
          >
            <div className="relative group flex-1 md:flex-none">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 h-14 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm w-full md:w-64 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all shadow-sm"
              />
            </div>
            
            <Button 
              onClick={openCreateModal}
              className="h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-xl shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-5 h-5 mr-2" />
              New Note
            </Button>
          </motion.div>
        </div>

        {/* Content Section */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
            <p className="text-slate-500 font-medium animate-pulse">Organizing your thoughts...</p>
          </div>
        ) : filteredNotes.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onEdit={openEditModal}
                  onDelete={handleDeleteNote}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-[2.5rem] flex items-center justify-center mb-8">
              <StickyNote className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {searchQuery ? "No matches found" : "Empty Library"}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-8 font-medium">
              {searchQuery 
                ? `We couldn't find any notes matching "${searchQuery}"`
                : "Your creative space is waiting. Start by creating your first note."
              }
            </p>
            {!searchQuery && (
              <Button 
                onClick={openCreateModal}
                variant="outline"
                className="h-12 px-6 rounded-xl border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-bold"
              >
                Create Your First Note
              </Button>
            )}
          </motion.div>
        )}
      </main>

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSubmit={editingNote ? handleUpdateNote : handleCreateNote}
        initialData={editingNote}
        isLoading={isNoteSubmitting}
      />

      {/* Background Decorative Blobs */}
      <div className="fixed top-0 right-0 -z-10 w-96 h-96 bg-indigo-100/30 dark:bg-indigo-900/10 blur-[100px] rounded-full" />
      <div className="fixed bottom-0 left-0 -z-10 w-96 h-96 bg-violet-100/30 dark:bg-violet-900/10 blur-[100px] rounded-full" />
    </div>
  );
}
